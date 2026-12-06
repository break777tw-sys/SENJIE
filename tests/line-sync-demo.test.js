import test from 'node:test';
import assert from 'node:assert/strict';
import { createDemoFixture } from '../experiments/github-readonly/demo-fixture.js';
import { parseReadonlyRecord } from '../readonly-client.js';

test('虛構對話同 ID 更新，重送不增加資料，未登入回 401', async () => {
  const fixture = createDemoFixture(undefined, { syncMode: true });
  const read = Authorization => fixture.fetch('https://example.invalid/v1/me/record', {
    method: 'GET', headers: { Authorization },
  });
  const owner = 'Bearer DEMO_A_NOT_A_CREDENTIAL';
  assert.equal((await read(owner)).status, 404);
  assert.deepEqual(fixture.syncExample(1), { changed: true, count: 1 });
  assert.equal((await read()).status, 401);
  const initial = parseReadonlyRecord(await (await read(owner)).text());
  assert.match(initial.question, /出門前整理物品/);
  assert.deepEqual(fixture.syncExample(2), { changed: true, count: 1 });
  const updated = parseReadonlyRecord(await (await read(owner)).text());
  assert.equal(updated.record_id, initial.record_id);
  assert.ok(updated.updated_at > initial.updated_at);
  assert.deepEqual(fixture.syncExample(2), { changed: false, count: 1 });
  assert.deepEqual(fixture.syncExample(1), { changed: false, count: 1 });
  assert.deepEqual(parseReadonlyRecord(await (await read(owner)).text()), updated);
});
