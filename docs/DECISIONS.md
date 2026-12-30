# Decision log

Older entries stay here when a decision changes.

## D01: Count an application only after 21 days

- Date and owner: 30 December 2026, geetxnshgoyal
- Status: accepted for version 1
- Context: a reply rate must be fair to the company and to the student (BR-01).
- Alternatives: count everything at once, or count replies at once and silence after 21 days.
- Choice and reason: wait 21 days for every application, answered or not. If quick replies counted at once and silence had to wait, every company would look better than it is. GhostedBy also treats 21 days without an answer as silence.
- Consequences: the numbers are fair, but a new company shows nothing for three weeks. Students can add old applications to fill the gap.
- Revisit when: we have real data on how long replies take.

## D02: Hide a company's numbers until 3 students count

- Date and owner: 30 December 2026, geetxnshgoyal
- Status: accepted for version 1
- Context: with one or two students, a total can reveal what happened to one person (BR-02, BR-05).
- Alternatives: show everything, or ask for 5 students.
- Choice and reason: 3 different students. Five would leave most pages empty in a single class.
- Consequences: better privacy than showing everything, but three friends can still guess a little about each other.
- Revisit when: more than one class uses the site.

## D03: SQLite instead of PostgreSQL

- Date and owner: 30 December 2026, geetxnshgoyal
- Status: accepted for version 1
- Context: the data is linked and needs unique rules and transactions. The site starts with one class.
- Alternatives: PostgreSQL, or MongoDB.
- Choice and reason: SQLite has keys, unique rules and transactions, and Node.js already includes it. PostgreSQL adds a second program to run and host. MongoDB would leave more of the linking rules to our own code.
- Consequences: setup is one command. The site can run on one server only.
- Revisit when: two servers are needed, or the chosen host does not keep files.

## D04: Plain HTML and JavaScript instead of React

- Date and owner: 30 December 2026, geetxnshgoyal
- Status: accepted for version 1
- Context: three small screens and one developer who must explain every line.
- Alternatives: React with Vite, or Next.js.
- Choice and reason: see the score table in [Technology choices](TECH_STACK.md).
- Consequences: no build step. The page is updated by hand in one file.
- Revisit when: that file passes about 400 lines, or screens start sharing complex state.

## D05: A username instead of an email address

- Date and owner: 30 December 2026, geetxnshgoyal
- Status: accepted for version 1
- Context: where someone applied is private. Data we never collect cannot leak.
- Alternatives: email and password, or Google sign-in.
- Choice and reason: a username is enough to keep a private list.
- Consequences: a student who forgets the password cannot get back in. One person can make several accounts.
- Revisit when: students lose accounts, or fake entries appear.
