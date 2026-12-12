Write the pull request for branch `{{BRANCH}}`, for ticket #{{NUMBER}}. Use the `pr` skill for the body. Add a final section `## Assumptions` listing the assumptions you made while implementing, or "None". Don't add `Closes` lines or links to the retro; the orchestrator adds them. Don't push or call `gh`.

Print the result as the last thing you output, as JSON inside `<pr>` tags:

<pr>{"title": "the PR title", "body": "the PR body in Markdown"}</pr>
