import test from 'node:test';
import assert from 'node:assert/strict';
import { loadBenchmark, validateBenchmark } from '../scripts/validate-dataset.mjs';

test('dataset passes schema and completeness validation', () => {
  const res = validateBenchmark();
  assert.equal(res.ok, true);
  assert.equal(res.caseCount, 24);
  assert.equal(res.rubricAxes, 6);
  assert.deepEqual(res.errors, []);
});

test('every test case includes ambient audio and stability constraints', () => {
  const { rows } = loadBenchmark();
  for (const r of rows) {
    assert.ok(r.ambient_audio_cue.length > 5, `missing audio cue in ${r.case_id}`);
    assert.ok(r.stability_constraints.length > 5, `missing stability constraint in ${r.case_id}`);
  }
});
