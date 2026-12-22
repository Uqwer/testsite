// node --test worker/test.mjs (Node 22+)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const load = async name => JSON.parse(await readFile(new URL('../learn/content/'+name+'.json',import.meta.url)));
const files = {};
let source = await readFile(new URL('./index.mjs', import.meta.url),'utf8');
for (const [line,name,file] of source.matchAll(/^import (\w+) from '\.\.\/learn\/content\/(.+)\.json';$/gm)) {
  files[name] = await load(file);
  source = source.replace(line, () => 'const '+name+' = '+JSON.stringify(files[name])+';');
}
const {cards, exam, syllabus, basics, vectors, maps} = files;
const selected = new Set(syllabus.exams.flatMap(group => group.itemIds));
const algebra = [...basics, ...vectors, ...maps].filter(q => selected.has(q.id));
assert.equal(algebra.length, selected.size);
const {default:worker} = await import('data:text/javascript;base64,'+Buffer.from(source).toString('base64'));
const origin = 'https://math.grazer.net';
const env = {GROQ_API_KEY:'fake', TURNSTILE_SECRET:'fake', LIMITER:{limit:async()=>({success:true})}};
function post(id, bindings = env, from = origin) {
  const body = JSON.stringify({id,token:'test',answer:'Antwort'});
  const headers = {origin:from, 'content-type':'application/json','content-length':String(Buffer.byteLength(body))};
  return worker.fetch(new Request('https://math-api.grazer.net/grade',{method:'POST',headers,body}),bindings);
}

test('Reject requests before forwarding', async () => {
  const id = cards[0].id;
  assert.equal((await post(id, {})).status,503);
  assert.equal((await post(id, env, 'https://example.org')).status,403);
  assert.equal((await post('unknown')).status,400);
  assert.equal((await post(id,{...env,LIMITER:{limit:async()=>({success:false})}})).status,429);
});

test('Verify Turnstile and score all questions without returning reference solutions',async t=>{
  let valid = false;
  let units = 1;
  t.mock.method(globalThis,'fetch',async url=>{
    if (url.includes('siteverify')) return Response.json({success:valid,hostname:'math.grazer.net',action:'grade'});
    assert.equal(url,'https://api.groq.com/openai/v1/chat/completions');
    const content = JSON.stringify({units,strength:'Ansatz',gap:'Lücke'});
    return Response.json({choices:[{message:{content}}]});
  });
  assert.equal((await post(cards[0].id)).status,403);
  valid = true;
  for (const q of [...cards,...exam,...algebra]) {
    const response = await post(q.id);
    const {signature,expires,...grade} = await response.json();
    assert.ok(expires > Date.now() && signature.length === 44);
    assert.deepEqual(grade,{points:0.5,strength:'Ansatz',reasons:['Lücke']});
  }
  units = 100;
  assert.equal((await post(cards[0].id)).status,502);
});

test('Exam, deployment and Worker agree on the HTTPS endpoint', async () => {
  const page = await readFile(new URL('../learn/probeklausur.html', import.meta.url), 'utf8');
  const config = await loadConfig();
  const api = 'https://math-api.grazer.net';
  assert.ok(page.includes("const api = '" + api + "'"));
  assert.ok(config.routes.some(route => route.custom_domain && route.pattern === new URL(api).hostname));
  const health = new Request(api + '/health', {headers:{Origin:origin}});
  for (const missing of [null, 'GROQ_API_KEY', 'TURNSTILE_SECRET', 'LIMITER']) {
    const bindings = {...env};
    if (missing) delete bindings[missing];
    const response = await worker.fetch(health, bindings);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('Access-Control-Allow-Origin'), origin);
    assert.equal(response.headers.get('Cache-Control'), 'no-store');
    assert.deepEqual(await response.json(), {ready:!missing});
  }
});

async function loadConfig() {
  return JSON.parse(await readFile(new URL('./wrangler.jsonc', import.meta.url), 'utf8'));
}

test('Browser preflight allows JSON grading only from the learning site', async () => {
  const preflight = from => worker.fetch(new Request('https://math-api.grazer.net/grade', {
    method:'OPTIONS',
    headers:{Origin:from, 'Access-Control-Request-Method':'POST', 'Access-Control-Request-Headers':'content-type'}
  }), env);
  const response = await preflight(origin);
  assert.equal(response.status, 204);
  assert.equal(response.headers.get('Access-Control-Allow-Origin'), origin);
  assert.match(response.headers.get('Access-Control-Allow-Methods'), /\bPOST\b/);
  assert.match(response.headers.get('Access-Control-Allow-Headers'), /content-type/i);
  assert.equal((await preflight('https://example.org')).status, 403);
});

test('Groq uses manual redirect handling and reports failures without exposing upstream data', async t => {
  let response;
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    if (url.includes('siteverify')) return Response.json({success:true,hostname:'math.grazer.net',action:'grade'});
    calls.push(options.redirect);
    if (options.redirect === 'error') throw new TypeError('Unsupported redirect mode');
    return response;
  });
  const grade = () => post(exam[0].id);
  response = Response.redirect('https://example.org/');
  assert.deepEqual(await (await grade()).json(), {error:'Groq-Weiterleitung abgelehnt.'});
  response = Response.json({choices:[{message:{content:'unreadable'}}]});
  assert.match((await (await grade()).json()).error, /keine lesbare Bewertung/);
  response = Response.json({choices:[{message:{content:JSON.stringify({units:2,strength:'Gut',gap:'Lücke'})}}]});
  assert.equal((await (await grade()).json()).points, 1);
  assert.deepEqual(calls, ['manual','manual','manual']);
});

test('Follow-ups require a matching grade and challenge, and omit reference material', async t => {
  let action = 'grade';
  let calls = 0;
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    if (url.includes('siteverify')) return Response.json({success:true,hostname:'math.grazer.net',action});
    const body = JSON.parse(options.body);
    const follow = body.response_format.json_schema.name === 'followup';
    if (follow) {
      calls++;
      assert.equal(options.redirect,'manual');
      assert.doesNotMatch(body.messages[0].content, /"solution"|"checks"|"correctIndex"/);
      assert.equal(JSON.parse(body.messages[1].content).verlauf[0].reply,'Hinweis');
    }
    const content = JSON.stringify(follow ? {reply:'Welche Bedingung fehlt?',points:999} :
      {units:2,strength:'Idee',gap:'Begründung fehlt'});
    return Response.json({choices:[{message:{content}}]});
  });
  for (const {id} of [exam[0],algebra[0]]) {
    action = 'grade';
    const {signature,expires,...grade} = await (await post(id)).json();
    const ask = (changes={}) => {
      const body = JSON.stringify({id,answer:'Antwort',token:'test',grade,expires,signature,
        message:'Was fehlt?',history:[{question:'Warum?',reply:'Hinweis'}],...changes});
      const headers = {origin,'content-type':'application/json','content-length':String(Buffer.byteLength(body))};
      return worker.fetch(new Request('https://math-api.grazer.net/followup',{method:'POST',headers,body}),env);
    };
    assert.equal((await ask()).status,403);
    action = 'followup';
    for (const change of [{signature:null},{answer:'Andere Antwort'},{id:cards[0].id},{expires:1},{grade:{...grade,points:3}}])
      assert.equal((await ask(change)).status,403);
    assert.equal((await ask({message:'x'.repeat(1001)})).status,400);
    assert.equal((await ask({history:[{}]})).status,400);
    assert.deepEqual(await (await ask()).json(),{reply:'Welche Bedingung fehlt?'});
  }
  assert.equal(calls,2);
});
