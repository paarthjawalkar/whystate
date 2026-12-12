The PR for this branch failed CI. Here are the last lines of the failed jobs' logs:

```text
{{LOG}}
```

Find the cause, fix it, run the relevant checks locally until they pass, and commit. Don't push or call `gh`; the orchestrator pushes your commits. If you are truly blocked, print `<blocked>the question a human needs to answer</blocked>` as the last thing you output.
