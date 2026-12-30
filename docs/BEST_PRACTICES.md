# Engineering practices

- **One job per file.** Database setup, login, the reply-rate rule and the routes live in separate files.
- **Rules in one place.** The 21 days and the 3 students are set only in the reply-rate file.
- **Never trust the browser.** The server checks the login, every field and who owns the record, even if the page already checked.
- **No text glued into SQL.** Every value goes in as a parameter.
- **No text glued into HTML.** The page writes user text with `textContent`, so a company name cannot run as code.
- **Say what went wrong.** Every error message tells the student what to fix. The form keeps what they typed.
- **Every screen has four states:** loading, empty, filled and failed.
- **Every rule has a test.** Test the success, the bad input and the refused access.
- **Explain AI-generated code before committing it.** If the developer cannot explain a line, it does not go in.
- **No secrets in Git.** The database file and `.env` are ignored.

## Verification

Run these before every commit:

```sh
npm test   # all tests must pass
git diff   # read every changed line
```

There is no linter yet.
