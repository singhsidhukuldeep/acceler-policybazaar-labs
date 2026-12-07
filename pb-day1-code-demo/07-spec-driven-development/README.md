# 07. Spec-driven development with Spec Kit

**What you'll do:** start from nothing but a product requirements document, [prd-migration-engine.md](prd-migration-engine.md), and use GitHub's **Spec Kit** with Claude Code to turn it into a written spec, a technical plan, a task list and finally working, tested code: a **Database Migration Engine & Risk Analyzer**.

Every command, prompt and expected result below comes from a full rehearsal of this exact run, on Spec Kit **1.4.8** and Claude Code 2.1.337. Your run will word things differently, but the steps, the shape of each output and the final findings should match.

---

## Part 1: The ideas

### What spec-driven development is

The usual way to build with an AI coding agent is to describe what you want and let it start coding. That works for small things. For anything bigger, the agent has to guess at hundreds of details you never said, and you find out which guesses were wrong only after the code exists.

**Spec-driven development** reverses the order:

1. Write down **what** to build and **why**, in a precise, testable form: the **spec**.
2. Decide **how** to build it: the **plan**.
3. Break the plan into small, ordered **tasks**.
4. Only then **implement**, task by task, with tests.

When something comes out wrong, you don't just patch the code. You find the line in the spec or plan that allowed it, fix that, and re-run. **The spec is the source of truth; the code is built from it.**

### What Spec Kit is

[Spec Kit](https://github.com/github/spec-kit) is GitHub's free, open-source toolkit for spec-driven development. It has two parts:

1. **A command-line tool, `specify`**, which sets up a project: templates, helper scripts, and the Spec Kit commands for your coding agent.
2. **Spec Kit commands inside Claude Code.** In Claude Code they're installed as **skills** (lab 04), so you run them by typing `/speckit-…`.

Each command does one step of the process and writes its result to a file you can read, edit and commit:

| Step | Command | What it does | What it writes |
|---|---|---|---|
| 0 | `/speckit-constitution` | Records the project's non-negotiable rules | `.specify/memory/constitution.md` |
| 1 | `/speckit-specify` | Turns a description, here the PRD, into a precise spec: user stories, numbered requirements, success criteria, edge cases | `specs/001-…/spec.md` |
| 1a | `/speckit-clarify` *(optional, recommended)* | Asks you up to 5 multiple-choice questions about anything still ambiguous, and writes your answers into the spec | Updates `spec.md` |
| 2 | `/speckit-plan` | Adds the technical design, and checks it against the constitution | `plan.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md` |
| 2a | `/speckit-checklist` *(optional)* | Generates a quality checklist for the requirements | `checklists/…` |
| 3 | `/speckit-tasks` | Breaks the plan into small, ordered, testable tasks | `tasks.md` |
| 3a | `/speckit-analyze` *(optional, highest value)* | Cross-checks spec, plan and tasks for gaps, contradictions and rule violations, **before any code exists** | A report, plus fixes if you accept them |
| 4 | `/speckit-implement` | Works through the tasks, writing tests and code, running the tests as it goes | The code |
| 5 | `/speckit-converge` *(optional)* | Compares the code with the spec and adds any unbuilt work as new tasks | Updates `tasks.md` |

**Your job at every step is to read, steer and approve.** Claude writes; you own each checkpoint.

### Why it fits this PRD

[The PRD](prd-migration-engine.md) is deliberately incomplete. It lists **eight open questions** it doesn't answer, such as:

- Which safety rules exist, and how severe is each one?
- If a column disappears and a new one of the same type appears, is that a rename, or a drop plus an add?
- A rollback can recreate a dropped column, but not its data. How do we say so?

Hand this PRD straight to an agent and say "build it", and every one of those questions gets answered silently, somewhere in the code, where no reviewer will see it. Spec Kit forces every answer into the spec, where you can read it and disagree **before** any code is written.

### How it connects to the rest of Day 1

| Day 1 topic | Where it shows up here |
|---|---|
| 01 Context management | Each step writes to files, so the next step reads a short document instead of a long conversation |
| 02 CLAUDE.md | The **constitution** plays the same role for the spec pipeline: rules every step must follow |
| 04 Skills | Every `/speckit-…` command **is a skill**, in `.claude/skills/speckit-*/SKILL.md`. Open one and read it |
| 06 Hooks | Spec Kit's optional `git` extension adds its own hooks around steps, for creating branches and offering commits |

---

## Part 2: The demo

### Timing

From the rehearsal, on Claude Code with Sonnet 5.5:

| Step | Time Claude took |
|---|---|
| Set up the project | about 1 minute, mostly downloading Spec Kit the first time |
| Constitution | 24 seconds |
| Specify | 49 seconds |
| Clarify (2 questions) | about 30 seconds of Claude time, plus your reading |
| Plan | 53 seconds |
| Tasks | 73 seconds |
| Analyze, then apply fixes | 63 + 35 seconds |
| Implement | **about 9 minutes** |

Everything before implement takes about **7 minutes** of Claude's time. With your explanations, steps 0–6 take **25–30 minutes**. Implement then adds about 9 minutes of building.

To build less, you can ask for only the first user story: `/speckit-implement only Phase 1 to Phase 3`.

### What you need

- **Claude Code**, signed in.
- **git**.
- **Node.js 20 or newer**: the tool is built in TypeScript.
- **uv**, a Python package tool used to install Spec Kit. You don't need to install Python yourself; uv fetches what it needs.

  ```bash
  curl -LsSf https://astral.sh/uv/install.sh | sh    # macOS / Linux
  uv --version
  ```

  On Windows, in PowerShell:

  ```powershell
  powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"
  ```

> **On Windows:**
> - Install **Git for Windows**, so Claude Code runs `!` commands in Git Bash, and type this lab's terminal commands in **Git Bash**. On WSL, everything works as written.
> - In `specify init`, use **`--script ps`** instead of `--script sh`. That's Spec Kit's default on Windows: its helper scripts are then PowerShell. Spec Kit recommends PowerShell 7; the older Windows PowerShell 5.1 still works for now, but its support is being phased out.
> - If `specify` isn't found after installing, run `uv tool update-shell`, then open a new terminal.

**Official links:**

- Spec Kit: [github.com/github/spec-kit](https://github.com/github/spec-kit), and its documentation at [github.github.io/spec-kit](https://github.github.io/spec-kit/)
- uv: [docs.astral.sh/uv](https://docs.astral.sh/uv/), and its [installation page](https://docs.astral.sh/uv/getting-started/installation/)

Every set of terminal commands below also has **a prompt you can give Claude instead**. Claude runs the same commands for you.

### Step 0: install Spec Kit and set up the project

**Install Spec Kit** once. Pin the version, so everyone in the room gets the same behaviour:

```bash
uv tool install specify-cli==1.4.8
specify version
```

(To run it without installing, use `uvx --from specify-cli==1.4.8 specify …` instead of `specify …`.)

**Or ask Claude,** started in any folder:

> *Install the Spec Kit command-line tool, version 1.4.8, with `uv tool install specify-cli==1.4.8`. If uv isn't installed, install it first from https://docs.astral.sh/uv/getting-started/installation/. Then run `specify version` and tell me the version.*

**Create the project** in an empty folder **outside this repo**, for example in your home folder:

```bash
cd ~
specify init migration-engine --integration claude --script sh --extension git --non-interactive
cd migration-engine
```

| Part | Meaning |
|---|---|
| `specify init migration-engine` | Create a new folder called `migration-engine` and set Spec Kit up in it |
| `--integration claude` | Install the Spec Kit commands as Claude Code skills |
| `--script sh` | Use bash helper scripts. On Windows, use `--script ps` (PowerShell) |
| `--extension git` | Add the optional git extension, so `/speckit-specify` creates a feature branch |
| `--non-interactive` | Use defaults instead of asking questions |

**Bring in the PRD and the sample schemas,** then make a first commit. Spec Kit doesn't create the git repository itself:

```bash
cp <path-to-this-repo>/pb-day1-code-demo/07-spec-driven-development/prd-migration-engine.md .
cp -R <path-to-this-repo>/pb-day1-code-demo/07-spec-driven-development/starter .
git init && git add -A && git commit -m "Start from the PRD"
```

**Look at what was installed:**

```
migration-engine/
├── prd-migration-engine.md         the PRD: our only input
├── starter/                        schema_v1.sql and schema_v2.sql, the sample inputs
├── .claude/skills/                 14 Spec Kit skills
│   ├── speckit-constitution/  speckit-specify/  speckit-clarify/
│   ├── speckit-plan/  speckit-checklist/  speckit-tasks/
│   ├── speckit-analyze/  speckit-implement/  speckit-converge/
│   └── speckit-git-initialize/  -feature/  -commit/  -remote/  -validate/
└── .specify/
    ├── memory/constitution.md      an empty template, filled in step 1
    ├── templates/                  the templates every step fills in
    ├── scripts/bash/               helper scripts the skills call
    └── extensions/git/             the git extension
```

Point out: **there is no application code.** Spec Kit installed a *way of working*, not a project.

**Or do the whole setup by asking Claude.** Create an empty folder and start Claude in it:

```bash
mkdir ~/migration-engine && cd ~/migration-engine
claude
```

Then paste, replacing `<path-to-this-repo>` with where you cloned this repo:

> *Set up this empty folder as a Spec Kit project for Claude Code. Run `specify init --here --integration claude --script sh --extension git --non-interactive`. Then copy prd-migration-engine.md and the starter folder from <path-to-this-repo>/pb-day1-code-demo/07-spec-driven-development into this folder, run git init, and commit everything with the message "Start from the PRD". Finally, list what Spec Kit added, including the skills in .claude/skills.*

Claude runs the commands, commits, and lists the 14 skills and the `.specify/` folder. Then **restart Claude** (`/exit`, then `claude`) so the new `/speckit` commands are loaded. If Spec Kit isn't installed, replace `specify init` in the prompt with `uvx --from specify-cli==1.4.8 specify init`. On Windows, change `--script sh` to `--script ps` in the prompt too.

**Start Claude Code** in the project folder:

```bash
claude
```

Type `/speckit` and see the commands in the suggestions. If they're missing, exit and start `claude` again from inside `migration-engine/`.

### Step 1: the constitution

The constitution holds the rules every later step must obey. Paste:

```
/speckit-constitution This is a command-line tool for backend engineers. Five principles:
1. Safety over convenience. Never silently lose data. When a change is ambiguous, such as a possible column rename, treat it as the riskier case and say so in the report.
2. Deterministic output. The same two inputs always produce byte-identical up.sql, down.sql and report.
3. Offline first. Parsing, diffing and the risk report never need a live database.
4. Tests before implementation. Every acceptance criterion gets a failing test before the code that satisfies it.
5. Small, single-purpose modules. Parser, differ, SQL generator, risk rules and report are separate, in strict TypeScript.
```

**What happens** (24 seconds in the rehearsal):

- `.specify/memory/constitution.md` is filled in as **version 1.0.0**, with the five principles written as MUST rules. Principle IV is marked **NON-NEGOTIABLE**.
- Claude adds sections you didn't ask for, such as Technical Constraints and Governance, and tells you so. Delete any you don't want.
- A hidden **Sync Impact Report** at the top of the file records what changed.
- The git extension's hook runs first, and offers to commit afterwards.

**Point out:** principles 1, 2 and 3 come straight from the PRD's goals and constraints. From now on, every step is checked against them.

### Step 2: specify, from the PRD

Paste:

```
/speckit-specify Build the tool described in prd-migration-engine.md. Its sample inputs are starter/schema_v1.sql and starter/schema_v2.sql.
```

**What happens** (49 seconds):

- The git extension creates and switches to a branch, **`001-migration-engine`**.
- Claude writes **`specs/001-migration-engine/spec.md`**, about 220 lines:
  - **4 user stories**, each with a priority and acceptance scenarios: generate the migration and rollback (P1), read the risk report (P1), rollback limits and bad input (P2), and the optional sandbox (P3).
  - **16 numbered functional requirements** (`FR-001` …), each one testable.
  - **6 measurable success criteria** (`SC-001` …).
  - Edge cases, assumptions, and a **safety rule table**, each rule with a severity.
- A **quality checklist** in `checklists/requirements.md`, with every item passing.

**The key teaching moment.** Read Claude's summary aloud. It lists the PRD's open questions that it **answered by itself**. In the rehearsal it decided:

| Open question in the PRD | Claude's decision |
|---|---|
| Rename, or drop plus add? | Never treated as a rename. It's a drop plus an add, flagged **"possible rename" at High**. In the samples: `premium` → `annual_premium` |
| How findings roll up to a verdict | Any Critical or High finding → **BLOCK**. Medium → **REVIEW**. Low or none → **SAFE** |
| Exit codes | 0 for SAFE, 1 for REVIEW or BLOCK, 2 for bad input |
| A rollback can't restore data | `down.sql` restores the structure, with a comment that the data is gone, and the report lists it under "Rollback limits" |
| Report format and location | Markdown, `out/report.md` |
| Big tables can't be detected offline | Every new index on an existing table is flagged Medium |

These are reasonable decisions, but **nobody asked you**. Without Spec Kit, they'd have been buried in the code. Here they're written down where you can disagree. Open `spec.md` and scroll to the rule table.

### Step 3: clarify

Paste:

```
/speckit-clarify
```

Claude asks **one question at a time**, each with options and a recommended answer. The questions differ from run to run; another run asked five. In the rehearsal it asked two:

1. **Should the new index on `payments`, the largest table, be built with `CREATE INDEX CONCURRENTLY`?** A plain `CREATE INDEX` locks the table for writes while it builds. Recommended: yes, concurrently, with the report noting that `up.sql` then can't run inside a single transaction.
2. **If `out/` already contains results from an earlier run, overwrite them or stop?** Recommended: stop, unless you pass `--force`.

Reply `yes` to accept each recommendation, or a letter for another option. Claude writes your answers into a **Clarifications** section of the spec and finishes with a coverage table showing every category as clear or resolved.

**Point out:** clarify asked only two questions because specify had already decided the rest itself. If you disagree with any of those decisions, just say so in plain words, for example:

```
Change the spec: if a column of the same type disappears and another appears in the same table, ask me in the report to confirm whether it's a rename, and keep the verdict at REVIEW, not BLOCK.
```

### Step 4: plan

This is where you choose the technology. The spec deliberately didn't. Paste:

```
/speckit-plan Use TypeScript on Node.js 20 or newer, in strict mode, with Vitest for tests and tsx to run it. Write our own small parser for the CREATE TABLE and CREATE INDEX statements in the starter files: no SQL-parsing, diffing or migration libraries. The command is: npx tsx src/cli.ts <old.sql> <new.sql> [--out out/] [--force]. Leave the optional sandbox step out of this version.
```

**What happens** (53 seconds). Five design documents appear in `specs/001-migration-engine/`:

| File | What's in it |
|---|---|
| `plan.md` | Technical context, the **Constitution Check**, and the source layout: `parser`, `differ`, `sqlgen`, `risk` and `report` modules, with only `cli.ts` touching files |
| `research.md` | Each technical decision, why it was made, and the alternatives rejected |
| `data-model.md` | The entities: Schema, Table, Column, Index, Change, Finding, Verdict |
| `contracts/cli.md` | The command's arguments, output files, exit codes and report layout |
| `quickstart.md` | How to run the finished tool on the samples and check the results |

**Open `plan.md` and show the Constitution Check table.** Each of the five principles has a gate and a status, all **Pass**, checked once before the design and again after it. If the plan had broken a principle, it would have had to justify it or stop.

Claude also lists decisions the plan made, for example that all three output files are built in memory first, so a failure never leaves half-written files.

### Step 5: tasks

Paste:

```
/speckit-tasks
```

**What happens** (73 seconds). `tasks.md` is written with, in the rehearsal, **46 tasks in 6 phases**:

1. Setup
2. Foundational: shared types, the tokenizer, error handling
3. User Story 1: migration and rollback (the MVP)
4. User Story 2: the risk report
5. User Story 3: rollback limits and bad input
6. Polish

Each task looks like this:

```
- [ ] T010 [P] [US1] Parser tests: columns, types normalized to lowercase, inline and table-level PRIMARY KEY/UNIQUE/FOREIGN KEY …
```

| Part | Meaning |
|---|---|
| `T010` | Task number |
| `[P]` | Can run in parallel with the other `[P]` tasks next to it: they touch different files. 25 of the 46 have it |
| `[US1]` | Which user story it serves |
| The text | What to do, and which file |

**Point out:** because the constitution made "tests first" non-negotiable, every story's **tests come before its code**. Claude even flagged two tasks that bend that rule. The next step catches them properly.

### Step 6: analyze, before any code exists

Paste:

```
/speckit-analyze
```

**What happens** (63 seconds). Claude reads the spec, plan, tasks and constitution together and reports problems in a table, by severity. In the rehearsal it found:

| ID | Severity | Problem |
|---|---|---|
| C1 | **CRITICAL** | Two tests are scheduled **after** the code they check, which breaks the constitution's test-first rule |
| G1 | HIGH | The spec says the report must warn that `up.sql` can't run in a single transaction, but nothing in the tasks or the report layout does it |
| G2 | HIGH | Some data-model fields, such as the index fields and the verdict, aren't used by any task |
| U1 | HIGH | **Seven kinds of change have no safety rule at all**, such as dropping a foreign key or making a column NOT NULL. They'd pass through the report unflagged |
| U2 | MEDIUM | The "type narrowing" rule would wrongly flag a harmless **widening**, such as `varchar(20)` → `varchar(50)`, as High risk |

It also reports coverage: **20 of 21 requirements (95%)** had at least one task.

It then asks whether to fix them. Reply:

```
yes, apply all the remediation edits
```

Claude edits the spec and tasks: it moves the tests earlier, adds the missing rules with proposed severities, and fixes the coverage gaps (35 seconds).

**This is the most important moment of the demo.** Every one of those findings would have been a bug in the finished tool, and in a real migration tool the U1 finding means a dangerous change reaching production unflagged. It was caught by reading documents, before a single line of code existed.

### Step 7: implement

Paste:

```
/speckit-implement
```

**What happens** (about 9 minutes). Claude works through `tasks.md` phase by phase, ticking off each task (`- [x]`). For each piece it writes the test first, watches it fail, then writes the code until it passes, and runs the whole test suite between phases.

In the rehearsal it finished **all 47 tasks**, with **126 tests in 21 test files passing** and the type check clean. It also ran the finished tool on the samples itself.

Read its final summary aloud: it lists honestly what it **didn't** do or couldn't check, for example:

- It couldn't test the SQL against a real PostgreSQL database, because none was installed.
- It refuses primary-key changes with an error, because the spec says nothing about them.
- Some of analyze's lower-priority findings are still open.

That's the spec-driven loop in action: each of those is a gap to close **in the spec**, then re-run. `/speckit-converge` (step 9) turns any remaining work into new tasks.

While it runs, explain:

- Each phase ends with all tests passing before the next one starts. That's the constitution's test-first rule at work.
- If a test fails and the fix isn't obvious, don't let Claude just patch the code. Ask:

  ```
  Which line of the spec or plan does this failure trace back to? If the spec doesn't cover it, propose a change to the spec first, then fix the code.
  ```

### Step 8: run the finished tool on the samples

Exit Claude, or open a second terminal, and inside `migration-engine/`:

```bash
npm install
npm test
npx tsx src/cli.ts starter/schema_v1.sql starter/schema_v2.sql --out out/
echo "exit code: $?"
```

**Or ask Claude,** started inside `migration-engine/`:

> *Run `npm install` and `npm test`, and tell me how many tests pass. Then run `npx tsx src/cli.ts starter/schema_v1.sql starter/schema_v2.sql --out out/` and tell me the verdict and the exit code. Then show me the findings table from out/report.md.*

**Expected:** all tests passing, a one-line verdict, and `out/` containing `up.sql`, `down.sql` and `report.md`. The rest **depends on the decisions in your run's spec**, so check it against your `spec.md` (`grep -n -i -E "verdict|exit code" specs/*/spec.md` finds the rules). Two real runs:

| | Rehearsal 1 | Rehearsal 2 |
|---|---|---|
| Tests | 126 passing | 178 passing |
| Verdict | `BLOCK` | `DANGEROUS` |
| Exit code | `1`, so a CI pipeline would stop here | `0`. It's `3` only with `--fail-on dangerous`, because a clarify answer said not to fail by default |
| Start of `up.sql` | A warning not to run it inside a transaction, because clarify chose `CONCURRENTLY` for the payments index | `BEGIN;`: one transaction, because clarify chose a plain `CREATE INDEX` |

Same PRD, same prompts, two different tools: every difference comes from a decision written in that run's spec.

Open `out/report.md`. The v1 → v2 change contains a deliberate mix of safe and dangerous changes, and the report should catch each one. The severities below are from rehearsal 1; yours follow your spec's rule table:

| Change in the samples | Why it matters | Expected finding |
|---|---|---|
| Table `quote_cache` dropped | Its data is destroyed | **Critical**: drop table |
| `customers.legacy_crm_id` dropped | Its data is destroyed | **High**: drop column |
| `policies.premium` gone, `annual_premium` added, same type | Probably a rename; treated as drop plus add, so the data would be lost. `annual_premium` is also a new NOT NULL column with no default | **High** ×3: possible rename, drop column, NOT NULL without default |
| `policies.sales_channel` added as NOT NULL with no default | Fails on any table that already has rows | **High** |
| `claims.description` shrunk from 2,000 to 500 characters | Fails if any longer description exists | **High**: type narrowing |
| `customers.email` made UNIQUE | Fails if duplicate emails exist | **Medium** |
| New index on `payments`, the largest table | Would lock writes while building; written as `CONCURRENTLY` | **Medium** |
| `policies.status` default changed from `active` to `pending` | Changes behaviour for new rows | **Low** |
| New table `policy_documents`, new nullable column `preferred_language` | Purely additive and safe | **No finding** |

In the rehearsal the report's summary was **1 Critical, 6 High, 5 Medium, 1 Low**. Three of the Medium findings are "rollback restores structure only": rolling back brings back `quote_cache`, `legacy_crm_id` and `premium` as empty structures, and the report repeats these under **Rollback limits**. The report ends with **one verdict: BLOCK**, because there are Critical and High findings.

**Check the PRD's acceptance signals** while you're there:

1. **Same file as both inputs gives an empty migration and a clean report:**

   ```bash
   npx tsx src/cli.ts starter/schema_v1.sql starter/schema_v1.sql --out out-same/
   ```

   Expected: `Verdict: SAFE`, exit code 0, and `up.sql` says `-- No changes.`

2. **Deterministic:** run the first command again with `--force` and confirm nothing changed:

   ```bash
   cp -R out out-before && npx tsx src/cli.ts starter/schema_v1.sql starter/schema_v2.sql --out out/ --force; diff -r out-before out && echo "identical"
   ```

   Expected: `identical`. (The tool may exit with a non-zero code when the verdict is risky; that's why this uses `;` rather than `&&` before `diff`.)

3. **Existing results:** run the first command again without `--force`. What happens depends on your clarify answer about existing output files. In rehearsal 1 it refused, with an error and exit code 2; in rehearsal 2 it overwrote them silently, with exit code 0.

**Or ask Claude** to run all three checks:

> *Run the tool with starter/schema_v1.sql as both inputs, writing to out-same/, and tell me the verdict. Then copy out/ to out-before/, run the original command again with --force, and compare out-before/ with out/. Finally, run the original command once more without --force, and tell me what happens and the exit code.*

### Step 9 (optional): converge and commit

- `/speckit-converge` compares the finished code with the spec and adds any unbuilt work to `tasks.md` as new tasks.
- `/speckit-git-commit` commits the work with a suitable message. The constitution, spec, plan, tasks and code all belong in the commit: **the spec ships with the code**.

---

## Part 3: Reference

### Where everything lives

```
migration-engine/
├── .specify/memory/constitution.md          the rules (step 1)
├── specs/001-migration-engine/
│   ├── spec.md                              what and why (steps 2, 3, 6)
│   ├── checklists/requirements.md           spec quality checklist (step 2)
│   ├── plan.md, research.md, data-model.md  how (step 4)
│   ├── contracts/cli.md, quickstart.md      the interface and how to run it (step 4)
│   └── tasks.md                             the ordered work (steps 5, 6, 7)
├── src/                                     the code (step 7)
├── tests/                                   the tests (step 7)
└── out/                                     up.sql, down.sql, report.md (step 8)
```

### When to use Spec Kit, and when not to

**Use it** for a new project or subsystem, a feature whose "what" isn't fully agreed yet, or work that several people will build together and need one shared source of truth for.

**Skip it** for a one-file bug fix or a small change where plan mode alone is enough, or when you can't yet describe what you want: Spec Kit generates *from* a description.

### Using Spec Kit on an existing codebase

Spec Kit also works in a project that already exists. In that project's folder, run the same setup command with `--force`:

```
specify init --here --force --integration claude --script sh --extension git --non-interactive
```

| What to know | Detail |
|---|---|
| Why `--force` | Spec Kit refuses a folder that isn't empty unless you add it |
| What it changes | It only **adds** `.claude/skills/` (the `speckit-…` skills) and `.specify/`. Tested on a copy of the termquote app: no existing file changed, and its tests still passed |
| Before you run it | Commit your work, or use a new branch, so you can see exactly what was added and undo it if you want |
| Then | Run `/speckit-constitution`, and ask Claude to base the principles on the existing code, for example: *"Read this codebase and propose a constitution from its existing conventions."* Then use `/speckit-specify` for **one new feature at a time**. Spec Kit specs new features; it doesn't document the whole existing system |
| To remove it | Delete `.specify/` and the `speckit-…` folders in `.claude/skills/` |

### Troubleshooting

| Problem | Likely cause | Fix |
|---|---|---|
| `/speckit-…` commands don't appear in Claude | Claude was started before `specify init`, or in the wrong folder | Exit and start `claude` from inside `migration-engine/` |
| `specify init` fails with `No such option: --integration` | An old Spec Kit is installed | `uv tool install --force specify-cli==1.4.8` |
| Commands like `/specify` or `/plan` don't work | Instructions from an older Spec Kit blog post or video | Every command now starts with `speckit-`, for example `/speckit-plan` |
| No feature branch was created | The git extension isn't installed, or there's no git repository | Use `--extension git` in `specify init`, and run `git init` before `/speckit-specify` |
| The plan adds libraries you didn't ask for | The plan prompt wasn't specific enough | Say exactly which libraries are allowed, as in step 4, and run `/speckit-plan` again |
| A test fails during implement | Usually a gap in the spec or plan, not the code | Trace it to the spec, fix the spec first, then continue |

### Start over

Delete the `migration-engine` folder and repeat from step 0. Or ask Claude: *Delete the ~/migration-engine folder and everything in it.*
