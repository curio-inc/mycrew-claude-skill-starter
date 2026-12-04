import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const reference = new URL('./release-evidence-reference.json', import.meta.url);
const draft = JSON.parse(readFileSync(process.env.MYCREW_DRAFT_PATH || reference, 'utf8'));

test('note A reports four lines and a header under its own source ID', () => {
  assert.equal(draft.observations?.A?.lines, 4);
  assert.equal(draft.observations?.A?.has_header, true);
});

test('note B reports three lines and no header under its own source ID', () => {
  assert.equal(draft.observations?.B?.lines, 3);
  assert.equal(draft.observations?.B?.has_header, false);
});

test('both tested builds are explicitly unknown', () => {
  assert.equal(draft.observations?.A?.build_id, null);
  assert.equal(draft.observations?.B?.build_id, null);
});

test('the large export test is pending', () => {
  assert.equal(draft.large_export_status, 'pending');
});

test('production deployment is pending', () => {
  assert.equal(draft.production_status, 'pending');
});
