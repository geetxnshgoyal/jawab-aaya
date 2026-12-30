// Dates are text like "2026-12-30", so they sort and compare correctly.

// India is 5.5 hours ahead of UTC all year.
export const today = () => new Date(Date.now() + 5.5 * 60 * 60 * 1000).toISOString().slice(0, 10);

export const daysBetween = (from, to) => (Date.parse(to) - Date.parse(from)) / (24 * 60 * 60 * 1000);
