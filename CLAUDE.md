## Agent skills

### Issue tracker

Zadania żyją w Jirze (projekt SHOP). PR-y są na GitHubie. See `docs/agents/issue-tracker.md`.

### Triage labels

Domyślne pięć ról (needs-triage, needs-info, ready-for-agent, ready-for-human, wontfix) jako etykiety Jiry. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` + `docs/adr/` w korzeniu repo. See `docs/agents/domain.md`.

## Guardrails

Hook `.claude/hooks/block-dangerous-git.mjs` (PreToolUse, Bash) blokuje: `git push`, `git reset --hard`, `git clean -f`, `git branch -D`, `git checkout .` i `git restore .` (także z opcjami globalnymi, np. `git -C . push`). Reguły `deny` w `.claude/settings.json` dublują to samo.

Dopasowanie jest tekstowe: każda komenda zawierająca taki tekst (np. `grep "git push"`) też zostanie zablokowana.

Push i merge wykonuje człowiek.
