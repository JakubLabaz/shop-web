# Issue tracker: Jira

Zadania i specyfikacje żyją w Jirze: projekt **SHOP**, site `jakublabaziewicz.atlassian.net`
(cloudId `289bcd2e-e836-4cd3-b427-c430f95e7809`). Używaj narzędzi Atlassian MCP
(`getJiraIssue`, `searchJiraIssuesUsingJql`, `createJiraIssue`, `editJiraIssue`,
`addOrEditJiraIssueComment`, `transitionJiraIssue`).

## Conventions

- **Read**: `getJiraIssue` po kluczu (np. SHOP-9). Komentarze: `listJiraIssueComments`.
- **List**: `searchJiraIssuesUsingJql`, np. `project = SHOP AND status = "To Do"`.
- **Create**: `createJiraIssue` w projekcie SHOP (typ Task).
- **Comment**: `addOrEditJiraIssueComment`.
- **Labels**: `editJiraIssue` (pole labels). Role triage to zwykłe Jira labels.
- **Close**: komentarz z wyjaśnieniem, potem `transitionJiraIssue` do Done. Zadania z PR zamyka reguła Jira "Done on merge", agent ich ręcznie nie zamyka.
- **Blocking**: linki typu "Blocks" między zadaniami. Zadanie jest startowalne,
  gdy wszystkie blokujące są Done.
- **Parent/child**: pole parent (Epic → Task) albo subtaski.

## Git

- Branch: `SHOP-<n>-krotki-opis`. Commity zaczynają się od `SHOP-<n> `.
- PR-y na GitHubie (`gh`), tytuł i opis z kluczem SHOP-<n>. Opis pisz skillem `pr`.
- Agent nie wykonuje `git push` ani merge, robi to człowiek.

## Pull requests as a triage surface

**PRs as a request surface: no.**

## When a skill says "publish to the issue tracker"

Utwórz zadanie w Jirze (projekt SHOP).

## When a skill says "fetch the relevant ticket"

`getJiraIssue` po kluczu.
