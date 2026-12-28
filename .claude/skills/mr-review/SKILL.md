---
name: mr-review
description: Review the current changes before opening a pull request - bugs, linters, types, tests and dangerous code.
argument-hint: "[base-branch]"
disable-model-invocation: true
context: fork
agent: mr-reviewer
---

Review the current changes before a pull request and return the full report.

Base branch (detect it if empty): $ARGUMENTS
