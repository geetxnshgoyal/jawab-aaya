# Jawab Aaya?

"Jawab aaya?" is Hindi for "Did a reply come?"

Students in India apply for many internships and often hear nothing back. In Indeed's 2026 fresher survey, about 61% of people got little or no reply to their internship applications ([Outlook Money, 5 June 2026](https://www.outlookmoney.com/news/7-in-10-young-indian-professionals-find-first-jobs-harder-to-get-indeed-report-shows)). Before applying, a student cannot see whether a company usually answers, or how long to wait.

Jawab Aaya? is planned as a small website with two parts:

1. **My applications.** A private list of where you applied, when, and whether they replied.
2. **Company reply rates.** Totals from everyone's lists, such as "42% replied, usually in 6 days". It never shows who applied.

## Project status

The plan is written, and the first piece of code works: the rule that turns applications into a reply rate, with 6 tests. The server, the login and the page are not in this repository yet. No student has used it.

## Run the tests

You need [Node.js](https://nodejs.org) 24 or newer. There is nothing to install.

```sh
npm test
```

## Where the code is

| File | Its one job |
|---|---|
| `server/reply-rate.js` | Works out a company's reply rate, only after 21 days (BR-01) and only with 3 students (BR-02). |
| `server/dates.js` | Today in India, and days between two dates. |
| `test/reply-rate.test.js` | 6 tests, most of them named after the rule they check. |

## Documents

| File | Question it answers |
|---|---|
| [Requirements](docs/REQUIREMENTS.md) | What must it do, and how well? |
| [Architecture](docs/ARCHITECTURE.md) | How do the parts work together? |
| [Technology choices](docs/TECH_STACK.md) | Why these tools? |
| [Decisions](docs/DECISIONS.md) | Which choices were hard, and why did we make them? |
| [Practices](docs/BEST_PRACTICES.md) | Which rules does the code follow? |
| [Roadmap](docs/ROADMAP.md) | What comes first, and what waits? |
| [Progress](docs/PROGRESS.md) | What is actually finished? |
| [AI context](AI_CONTEXT.md) and [agent rules](AGENTS.md) | What must a coding assistant know? |
