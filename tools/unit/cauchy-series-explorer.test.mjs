import test from 'node:test';
import assert from 'node:assert/strict';
import { SERIES, blockSum, infiniteTail, requiredN, violatingBlock } from '../../learn/models/cauchy-series-explorer.mjs';

test('geometric block sums match closed form', () => {
  assert.ok(Math.abs(blockSum('geometric', 0, 0) - 1) < 1e-12);
  assert.ok(Math.abs(blockSum('geometric', 3, 2) - (1 / 8 + 1 / 16 + 1 / 32)) < 1e-12);
  assert.ok(Math.abs(blockSum('geometric', 2, 40) - infiniteTail('geometric', 2)) < 1e-9);
});

test('harmonic and p2 block sums use prefix sums', () => {
  assert.ok(Math.abs(blockSum('harmonic', 1, 2) - (1 + 1 / 2 + 1 / 3)) < 1e-12);
  assert.ok(Math.abs(blockSum('harmonic', 4, 0) - 0.25) < 1e-12);
  assert.ok(Math.abs(blockSum('p2', 2, 1) - (1 / 4 + 1 / 9)) < 1e-12);
});

test('requiredN is finite for convergent series and gets larger for smaller eps', () => {
  const n1 = requiredN('geometric', 0.1);
  const n2 = requiredN('geometric', 0.01);
  assert.ok(Number.isInteger(n1) && n1 >= 0);
  assert.ok(n2 > n1);
  assert.equal(requiredN('geometric', 0.5), 2);
  const p = requiredN('p2', 0.05);
  assert.ok(p > 0 && infiniteTail('p2', p) <= 0.05 + 1e-12);
  assert.ok(infiniteTail('p2', p - 1) > 0.05 - 1e-12);
});

test('every finite block from N is below eps for convergent series', () => {
  for (const id of ['geometric', 'p2']) {
    const eps = 0.05;
    const N = requiredN(id, eps);
    for (const n of [N, N + 1, N + 5]) {
      for (const m of [0, 1, 2, 5, 20, 100]) {
        assert.ok(blockSum(id, n, m) < eps, `${id} n=${n} m=${m}`);
      }
    }
  }
});

test('harmonic series has a violating block for any N and eps <= 1/2', () => {
  assert.equal(requiredN('harmonic', 0.5), null);
  for (const N of [1, 2, 5, 40]) {
    const block = violatingBlock('harmonic', N, 0.5);
    assert.ok(block, 'violating block exists');
    assert.ok(block.n >= N);
    assert.ok(block.m >= 0);
    assert.ok(block.value >= 0.5);
    assert.ok(Math.abs(block.value - blockSum('harmonic', block.n, block.m)) < 1e-9);
  }
});

test('convergent series allow block search only below the required N', () => {
  const eps = 0.1;
  const N = requiredN('geometric', eps);
  assert.equal(violatingBlock('geometric', N, eps), null);
  const early = violatingBlock('geometric', 0, eps);
  assert.ok(early && early.n < N && early.value >= eps);
});
