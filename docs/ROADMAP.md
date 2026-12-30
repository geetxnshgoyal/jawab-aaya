# Roadmap

## Foundation

- [x] Agree on users, requirements and release boundaries.
- [x] Compare the technologies and design the data.
- [x] Commit the ten Markdown files.
- [x] Write and test the reply-rate rule (BR-01 and BR-02).
- [ ] Set up the server and a health check.

## First release

A student registers, adds an application and marks the reply. A visitor then looks up the company and sees its reply rate. This covers FR-01 to FR-07.

### One-minute demo

1. Register as a new student. The list is empty.
2. Add an application. It shows as Waiting.
3. Mark it as Rejected. The list says how many days the reply took.
4. Search for a company with enough data and read its reply rate.
5. Search for a company with too little data. The page says "Not enough data yet".

### Priorities

| Priority | Feature | Why |
|---|---|---|
| Must have | FR-01 log in | Without it the list is not private. |
| Must have | FR-02 add, FR-03 list, FR-04 mark a reply | Without them there is no data. |
| Must have | FR-05 look up a company | This is the reason to use the site instead of a spreadsheet. |
| Should have | FR-06 delete, FR-07 own totals | Useful, but the main journey works without them. |
| Could have | Split reply rates by where the student applied | Needs more data first. |
| Won't have in version 1 | Everything under "Later versions" | See below. |

## Before the site is public

- Limit login attempts.
- Choose a host that keeps files after a restart, and serve the site over HTTPS.
- Add a delete account button.

## Later versions

| Feature | Benefit | Evidence needed first |
|---|---|---|
| Merge company names and hide fake entries (moderator) | Cleaner totals | Real duplicates or fakes appear |
| Import from a spreadsheet | Old applications in one step | Students say typing them is too slow (A1) |
| Reminder to follow up | Fewer forgotten applications | Students open the list but forget to act |
| Password reset | Lost accounts come back | Students lose accounts (D05) |
| Share totals between colleges | More companies with numbers | One class uses it every week |
