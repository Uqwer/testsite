// node --test worker/test.mjs (Node 22+)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const load = async name => JSON.parse(await readFile(new URL('../learn/content/'+name+'.json',import.meta.url)));
const cards = await load('altfragen-anki');
const exam = await load('altklausur-2021-01-27');
// Inline the two JSON imports, as in the direct Cloudflare upload.
const source = (await readFile(new URL('./index.mjs',import.meta.url),'utf8'))
  .replace(/^import (cards|exam) from .*;$/gm, (_, name) =>
    'const '+name+' = '+JSON.stringify(name === 'cards' ? cards : exam)+';');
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
  for (const q of [...cards,...exam]) {
    const response = await post(q.id);
    assert.deepEqual(await response.json(),{points:0.5,strength:'Ansatz',reasons:['Lücke']});
  }
  units = 100;
  assert.equal((await post(cards[0].id)).status,502);
});
