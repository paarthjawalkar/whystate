`origin/main` has moved, and this branch now conflicts with it. The orchestrator has already fetched it.

Rebase onto it with `git rebase origin/main`, resolve the conflicts so both sides' intent survives, and make sure the rebase finished. Then run typecheck and the full test suite until they pass, committing any fixes. Don't push or call `gh`; the orchestrator pushes with `--force-with-lease`. If you are truly blocked, run `git rebase --abort` and print `<blocked>the question a human needs to answer</blocked>` as the last thing you output.
