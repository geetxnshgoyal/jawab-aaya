# Requirements

Status: first version, 30 December 2026. Only the reply-rate rules BR-01 and BR-02 are in the code so far. No student has been interviewed yet, so every requirement here is a proposal to test with classmates.

## Problem

A student applies for internships on Internshala, LinkedIn, Unstop, company websites or through a friend. Many companies never answer, not even to say no. The student does not know whether to wait, follow up or move on. They also cannot tell which companies are worth an hour of form filling.

Today a student keeps a spreadsheet or keeps nothing. A spreadsheet shows only their own story. It cannot show that the same company also ignored twenty other students.

### What we know

- About 61% of people in Indeed's 2026 fresher survey got little or no reply to internship applications. Only 20% had access to a paid internship while studying. ([Outlook Money, 5 June 2026](https://www.outlookmoney.com/news/7-in-10-young-indian-professionals-find-first-jobs-harder-to-get-indeed-report-shows). The article does not say how many people were asked.)
- People search for this. Google in India suggests "applied to 100 jobs no response" and "internship tracker google sheets" (checked on 30 December 2026).
- Of 94 bad App Store reviews of Internshala, Naukri and Apna, 13 mention getting no reply. This was a keyword count on 30 December 2026, so it is rough.

### What we assume

| ID | Assumption | How to check it |
|---|---|---|
| A1 | Students will spend a minute adding each application. | Ask 10 classmates to add their last 5 applications. Count how many finish. |
| A2 | Classmates apply to enough of the same companies for totals to appear. | After those 10 lists, count the companies with 3 or more students. |
| A3 | Seeing a reply rate changes what a student does. | Show 5 classmates two companies with different rates. Ask what they would do next. |

If A2 is false, the company page stays empty. The private list must be useful without it.

### Similar products

Checked on 30 December 2026.

| Product | What it does | How this project differs |
|---|---|---|
| [GhostedBy](https://www.ghostedby.xyz/) | Tracks applications and shows companies and recruiters that go silent. Free. Lists India as a market. | It covers jobs in general and does not mention internships. This is the closest rival. |
| [heardback](https://heardback.app/) | A UK job search project with a waitlist. Not live yet. | Not made for India. |
| [InternNEXT](https://internnext.com/) | Tracks one person's internship applications. | We found no sign that it shares reply rates between students. |

## Users

| Role | Action | Visible result |
|---|---|---|
| Student | Adds an application and later marks the reply. | Their own list and totals change. |
| Visitor | Looks up a company without an account. | A reply rate, or "Not enough data yet". |
| Moderator (not built) | Would merge company names and hide fake entries. | Planned. See the [roadmap](ROADMAP.md). |

## Functional requirements

### Student requirements

#### FR-01: Register and log in (must have)

- As a student, I want an account so that my list stays private.
- Given a free username and a password of 8 or more characters, when I register, then I am logged in and see an empty list.
- Failure case: a taken username or a short password shows a message and creates nothing. A wrong login says "Wrong username or password" and does not say which one is wrong.

#### FR-02: Add an application (must have)

- As a student, I want to save where I applied so that I can follow it up.
- Given I am logged in, when I save the company, role, place I applied and date, then one application appears in my list as "Waiting".
- Failure case: a missing field or a future date shows what is wrong, keeps what I typed and saves nothing. Saving the same company, role and date twice keeps one application and tells me it is already there.

#### FR-03: See my applications (must have)

- As a student, I want to see all my applications so that I know what is still open.
- Given saved applications, when I open my list, then I see each status and the days I have waited. After 21 days without a reply it says "No reply".
- Failure case: if I am logged out, I am asked to log in. I can never open another student's application.

#### FR-04: Mark a reply (must have)

- As a student, I want to record a reply so that my list and the company's reply rate stay true.
- Given a saved application, when I choose Rejected, Interview or Offer and the reply date, then the list shows the status and how many days the reply took.
- Failure case: a reply date in the future or before the application date is refused.

#### FR-06: Delete an application (should have)

- As a student, I want to delete an application I added by mistake.
- Given my own application, when I confirm the deletion, then it leaves my list and the company totals.
- Failure case: an application that is not mine gives "Not found" and stays.

#### FR-07: See my own totals (should have)

- As a student, I want my totals so that the site helps me even before others join.
- Given my applications, when I open my list, then I see how many I sent, how many got a reply, how many are waiting and how many got no reply.
- Failure case: with no applications, the page tells me to add the first one.

### Visitor requirements

#### FR-05: Look up a company (must have)

- As a visitor or student, I want to see how a company treats applicants before I apply.
- Given a company where at least 3 students have applications that are 21 or more days old, when I search for it, then I see the share that got a reply, the usual number of days and how many applications that is based on.
- Failure case: with fewer than 3 students the page says "Not enough data yet" and shows no numbers. If nobody has added the company, the page says so.

## Business rules

| ID | Rule |
|---|---|
| BR-01 | An application counts in a reply rate only when it is 21 or more days old, whether or not it got a reply. |
| BR-02 | A company shows numbers only after 3 different students have an application that counts. |
| BR-03 | One student cannot save the same company, role and date twice. |
| BR-04 | An application date cannot be in the future. A reply date cannot be in the future or before the application date. "Today" means today in India. |
| BR-05 | Company pages never show usernames, roles or single applications. |

The reasons for BR-01 and BR-02 are in [D01 and D02](DECISIONS.md).

## Quality and access

These targets are proposals.

| ID | Requirement | How to check it |
|---|---|---|
| NFR-01 | Privacy: a student cannot read, change or delete another student's application. | Log in as a second student and request the first student's application. Expect "Not found". |
| NFR-02 | Speed: with 2,000 students and 20,000 applications, 95 of 100 company searches finish within 500 ms. | Load that much made-up data, run 100 searches and record the times. |
| NFR-03 | Phones: every page works at 360 pixels wide and with a keyboard. Status uses words, not only colour. | Open every page at 360 pixels. Do the whole journey with the keyboard. |
| NFR-04 | Failed saves: if a save fails, the form keeps what the student typed. | Stop the server, press Save, then start it and press Save again. |
| NFR-05 | Passwords and login tokens are never stored as plain text. | Read the database after registering. |
| NFR-06 | Easy to change: the 21 days and the 3 students are each set in one place. | Change one value and run the tests. |
| NFR-07 | Cost: running it on a laptop costs nothing. Hosting must fit a student budget. | Compare hosting prices before going public. |

### Access

| Record | Visitor | Student | Moderator (not built) |
|---|---|---|---|
| Own applications | No | Read, add, change, delete | No |
| Another student's applications | No | No | Decide later |
| Company totals | Read | Read | Read |

## Acceptance tests

### Normal journey

1. Asha registers with a username and password and sees an empty list.
2. Asha adds "Demo Robotics, Web intern, Internshala, 1 December". It shows as Waiting.
3. Nine days later a rejection comes. Asha marks it Rejected with the date. The list says the reply took 9 days.
4. Two more students have also applied to Demo Robotics and never heard back.
5. When all three applications are 21 days old, a visitor searches "demo". The page says 1 of 3 applications got a reply, usually in 9 days.

### When something goes wrong

| Situation | What the site does | What the student sees |
|---|---|---|
| The login has expired. | Refuses the request. | The login form. |
| The company name is missing. | Saves nothing. | A message, with the other fields still filled in. |
| Save is pressed twice. | Keeps one application (BR-03). | "You already added this application". |
| The network drops during a save. | Saves nothing, or saves once. | "Could not reach the server", with the form still filled in. |
| Another student's application number is opened. | Refuses without giving details. | "Not found". |

## Scope

- **Version 1:** FR-01 to FR-07.
- **Out of scope for version 1:** password reset, moderator pages, reminders, spreadsheet import, reading job sites automatically, and a phone app. Reasons are in the [roadmap](ROADMAP.md).

## Constraints

- One developer, with one month for the first version.
- The developer must be able to explain every line.
- All data comes from students who type it in. Nothing is copied from job sites.

## Open questions

- Will classmates add old applications, so that totals appear in the first week?
- Is 3 students enough to protect privacy in a small class?
- Should totals be split by role or by where the student applied?
