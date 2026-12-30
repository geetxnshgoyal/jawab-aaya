# Architecture and data

This is the plan. So far this repository has only the reply-rate rule, in `server/reply-rate.js`. The server, the login and the page come next.

## Overview

One Node.js program does everything on the server. It sends the pages to the browser, answers the API requests and stores the data in one SQLite file.

```text
Browser (HTML, CSS, JavaScript)
   |  JSON over HTTP, login cookie
   v
Express server  ->  checks login, input and ownership
   |  SQL
   v
SQLite file     ->  users, sessions, companies, applications
```

## User journey

A student wants to know if a company will answer. They add an application, see it as Waiting, and mark the reply when it comes. Later, any visitor can look up that company's reply rate.

## Request path: adding an application (FR-02)

1. **Browser.** The form sends company, role, source and date to `POST /api/applications`. The button is disabled while it waits.
2. **Server.** It reads the login cookie. If there is no valid login it answers 401. Then it checks every field and answers 400 with a message if one is wrong.
3. **Storage.** In one transaction it finds or creates the company and saves the application. If the application cannot be saved, the new company is not kept either.
4. **Response.** It answers 201 with the saved application. If the same application exists, it answers 409. The form is cleared only after a 201.

If the reply from the server gets lost, the student presses Save again. The database rule BR-03 stops a second copy, and the student sees "You already added this application".

## Request path: looking up a company (FR-05)

1. **Browser.** The search box sends the text to `GET /api/companies?q=demo`. No login is needed.
2. **Server.** It reads the matching applications and passes them to one function that applies BR-01 and BR-02.
3. **Response.** It sends only totals. Usernames, roles and single applications never leave the server (BR-05).

## API

| Method and path | Login | What it does |
|---|---|---|
| `GET /api/health` | No | Says the server is running. |
| `POST /api/register` | No | Creates an account and logs in. |
| `POST /api/login` | No | Logs in. |
| `POST /api/logout` | Yes | Ends this login. |
| `GET /api/me` | No | Says who is logged in, or nobody. |
| `GET /api/applications` | Yes | Lists my applications. |
| `POST /api/applications` | Yes | Adds one. |
| `PATCH /api/applications/:id` | Yes | Changes the status and reply date. |
| `DELETE /api/applications/:id` | Yes | Deletes one. |
| `GET /api/companies?q=` | No | Company totals. |

## Data model

| Entity | Primary key | Foreign keys | Constraints |
|---|---|---|---|
| `users` | `id` | none | `username` is unique, ignoring capital letters. The password is stored as a salted hash. |
| `sessions` | `token_hash` | `user_id` | Has an expiry time. Only a hash of the token is stored. |
| `companies` | `id` | none | `name_key` is unique, so "Demo Robotics" and "demo  robotics" are one company. |
| `applications` | `id` | `user_id`, `company_id` | Student, company, role and date together are unique (BR-03). `replied_on` is empty while waiting. |

- One student has many applications. One company has many applications.
- Deleting a user deletes their sessions and applications. There is no delete account button yet.
- A company row stays when its last application is deleted, but searches no longer show it.

## What can go wrong

| Failure | What happens |
|---|---|
| Two students add the same new company at the same moment. | The unique `name_key` keeps one company and both applications use it. |
| The program stops during a save. | SQLite undoes the unfinished transaction. |
| Someone adds fake applications. | One account counts as one student, so it takes 3 accounts to show a number. Three fake accounts can still cheat. This is a known gap until moderation exists. |
| Three students know each other's results. | They can work out a little about each other. The limit of 3 may have to go up. |
| The data grows large. | The company search reads all matching rows. NFR-02 measures when this becomes too slow. |

## Known limits

- One SQLite file means one server. It cannot run on several machines at once.
- There is no limit on login attempts yet. Add one before the site is public.
