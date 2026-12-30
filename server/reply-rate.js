import { daysBetween, today } from './dates.js';

// BR-01: an application counts only after this many days, answered or not.
// Counting quick replies early would make every company look better than it is.
export const WAIT_DAYS = 21;

// BR-02: a company shows numbers only after this many students count,
// so nobody can tell what happened to one person.
export const MIN_STUDENTS = 3;

export function replyRate(applications, now = today()) {
  const counted = applications.filter((a) => daysBetween(a.applied_on, now) >= WAIT_DAYS);
  const students = new Set(counted.map((a) => a.user_id));
  if (students.size < MIN_STUDENTS) return { enough: false };

  const replyDays = counted.filter((a) => a.replied_on).map((a) => daysBetween(a.applied_on, a.replied_on));
  return {
    enough: true,
    applications: counted.length,
    replied: replyDays.length,
    percent: Math.round((100 * replyDays.length) / counted.length),
    usualDays: median(replyDays),
  };
}

// The middle value. One very slow reply does not change it much, unlike an average.
function median(numbers) {
  if (numbers.length === 0) return null;
  const sorted = [...numbers].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : Math.round((sorted[middle - 1] + sorted[middle]) / 2);
}
