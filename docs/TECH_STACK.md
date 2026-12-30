# Technology choices

| Layer | Requirement | Options | Choice | Trade-off |
|---|---|---|---|---|
| Frontend | Three small screens on a phone (FR-01 to FR-07, NFR-03) | HTML and JavaScript, or React with Vite | HTML and JavaScript | No build step. If the screens grow, updating the page by hand becomes harder. |
| Backend | Check logins, input and ownership on the server (NFR-01) | Express, or Django | Express on Node.js | The same language as the frontend. There is no ready-made admin page. |
| Database | Linked tables, unique rules and totals (BR-01 to BR-03) | SQLite, or PostgreSQL | SQLite, built into Node.js | Nothing to install. It works on one server only. |
| Login | Private lists (FR-01) | Own username and password, or Google sign-in | Own username and password | No email is collected. There is no password reset. |
| Tests | Rules must not break quietly | Node.js test runner, or Jest | Node.js test runner | Nothing to install. |

The only package to install will be Express. The code so far needs none.

## Comparing the two frontends

Scores go from 1 (poor fit) to 5 (strong fit). They are estimates, not measurements.

| Criterion | Weight | HTML and JavaScript | React with Vite |
|---|---|---|---|
| I can explain every line | 35% | 5 | 3 |
| Fits three small screens | 30% | 4 | 5 |
| Simple to run and host | 20% | 5 | 3 |
| Easy to grow later | 15% | 2 | 5 |
| **Weighted score out of 5** | 100% | **4.25** | **3.90** |

If "easy to grow later" becomes 35% and "explain every line" drops to 15%, React wins with 4.30 against 3.65. So this choice is right only while the site stays small. See [D04](DECISIONS.md).

## Tools we left out

| Tool | Simpler choice now | What would change our mind |
|---|---|---|
| Redis | Read from the database each time | Company searches slower than the NFR-02 target |
| WebSockets | Reload to see new data | Students need updates within seconds |
| Docker | Write down the Node.js version and commands | Setup keeps failing on other computers |
| AI features | Plain counting | A question that counting cannot answer |

## Evidence

- Done: 6 automated tests for BR-01 and BR-02 pass. Run `npm test` to repeat them.
- Planned: tests for BR-03 to BR-05, once the server exists.
- Planned: measure NFR-02 with 20,000 made-up applications.
- Not tested: hosting. SQLite needs a host that keeps files after a restart.
