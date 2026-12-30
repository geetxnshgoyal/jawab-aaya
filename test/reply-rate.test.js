import assert from 'node:assert/strict';
import { test } from 'node:test';
import { replyRate } from '../server/reply-rate.js';

const NOW = '2026-12-30';
const OLD = '2026-12-01'; // 29 days before NOW, so it counts
const NEW = '2026-12-20'; // 10 days before NOW, so it does not count yet
const application = (user_id, applied_on, replied_on = null) => ({ user_id, applied_on, replied_on });

test('BR-02: two students are not enough', () => {
  assert.deepEqual(replyRate([application(1, OLD), application(2, OLD)], NOW), { enough: false });
});

test('BR-02: one student with three applications still counts as one student', () => {
  assert.deepEqual(replyRate([application(1, OLD), application(1, OLD), application(1, OLD)], NOW), { enough: false });
});

test('BR-01: day 20 does not count and day 21 does', () => {
  const list = (day) => [application(1, OLD), application(2, OLD), application(3, day)];
  assert.equal(replyRate(list('2026-12-10'), NOW).enough, false); // 20 days
  assert.equal(replyRate(list('2026-12-09'), NOW).enough, true); // 21 days
});

test('BR-01: a quick reply to a new application does not lift the rate', () => {
  const old = [application(1, OLD), application(2, OLD), application(3, OLD, '2026-12-05')];
  const before = replyRate(old, NOW);
  const after = replyRate([...old, application(4, NEW, '2026-12-21')], NOW);
  assert.equal(before.percent, 33);
  assert.deepEqual(after, before);
});

test('the usual number of days is the middle value', () => {
  const list = [
    application(1, OLD, '2026-12-03'), // 2 days
    application(2, OLD, '2026-12-05'), // 4 days
    application(3, OLD, '2026-12-29'), // 28 days
    application(4, OLD),
  ];
  assert.deepEqual(replyRate(list, NOW), { enough: true, applications: 4, replied: 3, percent: 75, usualDays: 4 });
});

test('a company that never replied has no usual number of days', () => {
  const result = replyRate([application(1, OLD), application(2, OLD), application(3, OLD)], NOW);
  assert.equal(result.percent, 0);
  assert.equal(result.usualDays, null);
});
