Skill: Close GitHub Issue after implementation

When user provides a GitHub issue number:

1. Verify the implementation exists in code
2. Ensure tests pass
3. Ensure changes are committed
4. Close the GitHub issue using GitHub CLI

Use command:
gh issue close <issue-number> -c "Completed by Cursor"

Do not ask for confirmation unless something is missing.