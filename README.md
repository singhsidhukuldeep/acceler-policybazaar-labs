# Acceler × Policybazaar Labs

Hands-on labs for the Policybazaar Agentic AI Engineering Program.

## Day 1: [pb-day1-code-demo/](pb-day1-code-demo/)

| # | Lab | Folder | Solution |
|---|---|---|---|
| 1 | Prompt engineering interactive tutorial | [prompt-eng-interactive-tutorial/](pb-day1-code-demo/prompt-eng-interactive-tutorial/) | `notebooks_solved/` in the same folder |
| 2 | Claude Code context management | [claude-code-context-management/](pb-day1-code-demo/claude-code-context-management/) | Walkthrough only, no solution files |
| 3 | The CLAUDE.md file | [claude-md-demo/](pb-day1-code-demo/claude-md-demo/) | [`solutions` branch](https://github.com/voldemortuk/acceler-policybazaar-labs/tree/solutions/pb-day1-code-demo/claude-md-demo) |
| 4 | Subagents | [claude-code-subagents-demo/](pb-day1-code-demo/claude-code-subagents-demo/) | [`solutions` branch](https://github.com/voldemortuk/acceler-policybazaar-labs/tree/solutions/pb-day1-code-demo/claude-code-subagents-demo) |
| 5 | Skills | [claude-code-skill-demo/](pb-day1-code-demo/claude-code-skill-demo/) | [`solutions` branch](https://github.com/voldemortuk/acceler-policybazaar-labs/tree/solutions/pb-day1-code-demo/claude-code-skill-demo) |
| 6 | MCP | [MCP/](pb-day1-code-demo/MCP/) and [MCP.docx](pb-day1-code-demo/MCP.docx) | The project in the folder is the completed build |
| 7 | Hooks | [Hooks/](pb-day1-code-demo/Hooks/) and [Hooks.docx](pb-day1-code-demo/Hooks.docx) | Walkthrough in `Hooks.docx`; `task.md` is the demo prompt |
| 8 | Spec-driven development: Database Migration Engine & Risk Analyzer | [spec-driven-dev/](pb-day1-code-demo/spec-driven-dev/) | Open-ended build, no reference solution |

## Starter and solutions

`main` holds the starter state of every lab. The `solutions` branch holds the same tree with the finished work for labs 3, 4 and 5 added in place:

```bash
git clone https://github.com/voldemortuk/acceler-policybazaar-labs.git
cd acceler-policybazaar-labs

# see a solution without leaving main
git diff main origin/solutions --stat

# or switch to the solved tree
git switch solutions
```

Each lab is self-contained. Open the lab's own folder in Claude Code (`cd pb-day1-code-demo/<lab> && claude`) so its `CLAUDE.md` and `.claude/` settings apply.

## Where the labs came from

| Lab | Source |
|---|---|
| 1 | [ANI-IN/prompt-eng-interactive-tutorial](https://github.com/ANI-IN/prompt-eng-interactive-tutorial) |
| 2 | [ANI-IN/claude-code-context-management](https://github.com/ANI-IN/claude-code-context-management) |
| 3 | [ANI-IN/claude-md-demo](https://github.com/ANI-IN/claude-md-demo), solution from branch `solution/axis-camera` |
| 4 | [ANI-IN/claude-code-subagents-demo](https://github.com/ANI-IN/claude-code-subagents-demo), solution from branch `solution/subagents` |
| 5 | [ANI-IN/claude-code-skill-demo](https://github.com/ANI-IN/claude-code-skill-demo), solution from branch `solution/surveillance-security-review` |
| 6, 7, 8 | [nsr-19/acceler-lvt-labs](https://github.com/nsr-19/acceler-lvt-labs/tree/main/lvt-day2-code-demo), folder `lvt-day2-code-demo` |

Lab 8 keeps the spec template, checklist, worked example and Spec Kit demo from the source. Its PRD, worksheet, starter schemas and hints are new for the database migration use case.
