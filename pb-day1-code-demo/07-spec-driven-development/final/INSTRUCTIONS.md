# Lab 07 demo: your instructions

Everything you need to run the spec-driven development demo, step by step. Follow it top to bottom. Every command is ready to copy.

## The demo in one paragraph

You start from a short product requirements document (the PRD) for a **Database Migration Engine & Risk Analyzer**. Using GitHub's **Spec Kit** inside Claude Code, you turn it into rules, a spec, a plan and a task list, then let Claude build the whole tool, **all live**, in an empty folder. Finally, you run the tool you just built on two sample schemas and show its risk report catching every dangerous change.

| | |
|---|---|
| **Length** | 45–50 minutes, including about 9 minutes while Claude builds the code |
| **Your live project** | Any **empty folder outside this repo**, which you set up on stage |
| **The inputs** | `07-spec-driven-development/prd-migration-engine.md` and `starter/` |
| **The learner guide** | `07-spec-driven-development/README.md`: the same steps, with more explanation |

### The two folders, and the example paths

| Folder | What it must be | Example path used in this file |
|---|---|---|
| **Your live folder** | An **empty** folder **outside** this repo. Spec Kit builds the project here on stage | `~/Documents/Github/apl7` |
| **The lab folder** | `pb-day1-code-demo/07-spec-driven-development/` inside your copy of this repo. It holds the PRD and `starter/` | `~/Documents/Github/acceler-policybazaar-labs/pb-day1-code-demo/07-spec-driven-development` |

Commands and prompts that contain one of these paths are marked **Example**. Replace the path with your own; everything else stays the same.

---

## Preparation: any time before the session (10 minutes)

Do these once, tonight, tomorrow morning or 30 minutes before you teach. They download software or check your setup, so they're risky and slow to do live, and they teach nothing.

Each task shows the terminal commands, and **a prompt you can give Claude instead**: start `claude` in any folder, paste the prompt, and Claude runs the same commands for you.

**Official links**, worth having open in a browser tab to show on stage:

- Spec Kit: [github.com/github/spec-kit](https://github.com/github/spec-kit), and its documentation at [github.github.io/spec-kit](https://github.github.io/spec-kit/)
- uv, the tool used to install Spec Kit: [docs.astral.sh/uv](https://docs.astral.sh/uv/), and its [installation page](https://docs.astral.sh/uv/getting-started/installation/)

> **On Windows:** these instructions are written for macOS and Linux.
> - **WSL** (Linux inside Windows): everything works exactly as written.
> - **Native Windows:**
>   - Install **Git for Windows** first. Claude Code then runs `!` commands in **Git Bash**; without it, it uses PowerShell and the bash commands here fail.
>   - Type the plain-terminal commands in this file in **Git Bash** too.
>   - Install uv in PowerShell with: `powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"`
>   - In step 1a, use **`--script ps`** instead of `--script sh`.
>   - If `specify` isn't found after installing, run `uv tool update-shell` and open a new terminal.
>
> None of this has been tested on Windows yet; it follows the official Claude Code, Spec Kit and uv documentation. Rehearse once on the Windows machine if you'll present from one.

**1. Install Spec Kit** (once):

```bash
uv tool install specify-cli==1.4.8
specify version
```

You should see `specify 1.4.8`. If `uv` is missing, install it first: `curl -LsSf https://astral.sh/uv/install.sh | sh`, then open a new terminal.

**Or ask Claude:**

> *Install the Spec Kit command-line tool, version 1.4.8, with `uv tool install specify-cli==1.4.8`. If uv isn't installed, install it first from https://docs.astral.sh/uv/getting-started/installation/. Then run `specify version` and tell me the version.*

**2. Make sure your live folder exists and is empty,** so nothing is left from a rehearsal. If it has files in it, delete them.

**Example commands** (replace the path with your live folder):

```bash
rm -rf ~/Documents/Github/apl7 && mkdir ~/Documents/Github/apl7
```

**Or ask Claude. Example prompt** (replace the path):

> *Make ~/Documents/Github/apl7 an empty folder: delete it and everything in it, then create it again. Then list its contents to confirm it's empty.*

**3. Check Claude Code** starts and you're signed in: run `claude`, then `/exit`.

---

## Before you start (on the day, 2 minutes)

Open **one terminal** and **one editor**, both on your **empty live folder**.

**In the editor,** open your empty live folder. Example: `~/Documents/Github/apl7`.

**In the terminal,** go to the same folder and start Claude Code. This is the only time you type outside Claude.

**Example commands** (replace the path with your live folder):

```bash
cd ~/Documents/Github/apl7
claude
```

From here on, **everything happens inside Claude**: the Spec Kit prompts, and any terminal command. To run a terminal command inside Claude, start it with **`!`**, for example `! npm test`. Claude Code runs it exactly as a terminal would and shows the output. Each `!` line runs on its own, so keep a command on one line.

---

## How the steps fit together

Each step reads what the previous steps wrote, and adds one thing:

```
PRD  →  constitution  →  spec   →  clarify  →  plan  →  tasks      →  analyze  →  implement  →  run
        (the rules)      (what)    (your       (how)    (the to-do    (check      (the code)     (proof)
                                   decisions)            list)         it all)
```

| Step | In one line | Like, in a normal team… |
|---|---|---|
| 2. Constitution | Write down the rules that must never be broken | The team's engineering standards |
| 3. Specify | Turn the PRD into an exact description of **what** to build and **why** | A product manager writing a detailed requirements doc |
| 4. Clarify | Answer the questions the spec still leaves open | The review meeting where open questions get decided |
| 5. Plan | Decide **how** to build it: technology and design | An architect's design document |
| 6. Tasks | Break the plan into a numbered, ordered to-do list | Splitting the work into tickets |
| 7. Analyze | Check the rules, spec, plan and tasks against each other | A reviewer reading all the documents before work starts |
| 8. Implement | Do the tasks, one by one: tests, then code | The developers doing the tickets |
| 9. Run | Run what was built, and check it does what the PRD asked | Acceptance testing |

Steps 2 to 7 produce **only documents**. No code exists until step 8.

---

## Run of show

| Time | Step | Where |
|---|---|---|
| 0:00 | 1. Set up Spec Kit, bring in the PRD and the schemas, introduce the problem | Claude, then the editor |
| 0:07 | 2. Constitution | Claude |
| 0:10 | 3. Specify, from the PRD | Claude |
| 0:15 | 4. Clarify | Claude |
| 0:18 | 5. Plan | Claude |
| 0:22 | 6. Tasks | Claude |
| 0:26 | 7. Analyze | Claude |
| 0:31 | 8. Implement: Claude builds the tool (about 9 minutes) | Claude |
| 0:41 | 9. Run the tool you just built | Claude |
| 0:47 | 10. Wrap up | — |

---

## Step 1: set up the project, and bring in the PRD (7 minutes)

You're inside Claude, in your empty live folder.

**Say:** "We're going to build a real tool, starting from nothing but a requirements document, using **Spec Kit**: GitHub's open-source toolkit for spec-driven development. Spec first, then plan, then tasks, then code."

**Show:** the Spec Kit page, [github.com/github/spec-kit](https://github.com/github/spec-kit), for a moment: "It's free, open source, and works with Claude Code and other coding agents."

### 1a. Set up Spec Kit in the empty folder

**Do:** type, inside Claude:

```
! specify init --here --integration claude --script sh --extension git --non-interactive
```

On Windows, use `--script ps` instead of `--script sh`.

**Expect:** "Project ready", and the message "You're already in the project directory!"

**Explain the command,** part by part, while it runs:

| Part | What it means | What to say |
|---|---|---|
| `!` | Run what follows as an ordinary terminal command, inside Claude | "The `!` lets me run a terminal command without leaving Claude." |
| `specify` | Spec Kit's command-line tool, installed during preparation | "`specify` is Spec Kit's setup tool." |
| `init` | Short for *initialise*: set up a new Spec Kit project | "`init` sets up a project to work the spec-driven way." |
| `--here` | Set it up **in this folder**, rather than creating a new subfolder | "Right here, in our empty folder." |
| `--integration claude` | Which coding agent you use. For Claude Code, Spec Kit installs its commands as **skills** in `.claude/skills/`. Other agents are available, such as `copilot` or `gemini` | "Spec Kit works with many AI coding agents. We tell it we use Claude Code, so it installs its commands as Claude Code skills." |
| `--script sh` | Spec Kit's commands run small helper scripts. `sh` means bash scripts, for macOS and Linux. On Windows, use `--script ps` (PowerShell) | "The helper scripts it runs behind the scenes are bash, because we're on a Mac." |
| `--extension git` | Adds Spec Kit's optional git extension: each new spec gets its own git branch, and Spec Kit offers to commit after each step. It adds 5 extra skills (`speckit-git-…`) to the 9 core ones, 14 in total | "Every feature we spec gets its own branch automatically." |
| `--non-interactive` | Never stop to ask a question. If something is wrong, such as the folder not being empty, stop with a clear error instead of a menu you can't answer from inside Claude | "No questions; it uses what we've told it." |

**Do:** show what Spec Kit added:

```
! ls -a && ls .claude/skills
```

| Part | What it means |
|---|---|
| `ls -a` | List everything in this folder, including hidden folders that start with a dot, such as `.claude` and `.specify` |
| `&&` | Then, if that worked, run the next command |
| `ls .claude/skills` | List the skills Spec Kit installed |

**The 14 skills it lists.** Each one is a folder in `.claude/skills/` with a `SKILL.md` file inside, and you run each one by typing its name after a `/`:

**The core workflow (9 skills)**, in the order you use them:

| Skill | What it does | What it writes | In this demo |
|---|---|---|---|
| `/speckit-constitution` | Records the project's non-negotiable rules, which every later step must obey | `.specify/memory/constitution.md` | Step 2 |
| `/speckit-specify` | Turns a description, here the PRD, into a precise spec: user stories, numbered requirements, success criteria, edge cases | `specs/001-…/spec.md` | Step 3 |
| `/speckit-clarify` | Finds what's still unclear in the spec, asks you up to 5 multiple-choice questions, and writes your answers into the spec | Updates `spec.md` | Step 4 |
| `/speckit-plan` | Decides *how* to build it: technology, design, data model, interfaces, and checks the design against the constitution | `plan.md`, `research.md`, `data-model.md`, `contracts/`, `quickstart.md` | Step 5 |
| `/speckit-checklist` | Generates a quality checklist for the requirements, like a unit test for the spec's wording | `checklists/…` | Not used; optional |
| `/speckit-tasks` | Breaks the plan into small, ordered tasks, marking which can run in parallel | `tasks.md` | Step 6 |
| `/speckit-analyze` | Cross-checks the constitution, spec, plan and tasks for gaps, contradictions and rule violations. It changes nothing until you approve its fixes | A report | Step 7 |
| `/speckit-implement` | Works through `tasks.md`, writing the tests and code, and ticks each task off | The code and tests | Step 8 |
| `/speckit-converge` | After implementing, compares the code with the spec and adds any unbuilt work to `tasks.md` as new tasks | Updates `tasks.md` | Not used; optional, after step 8 |

**The git extension (5 skills)**, added by `--extension git`. You rarely type these; the core skills run them automatically at the right moment:

| Skill | What it does | When it runs in this demo |
|---|---|---|
| `/speckit-git-initialize` | Creates a git repository with a first commit | Offered before the constitution. It skips itself, because step 1b already ran `git init` |
| `/speckit-git-feature` | Creates a new git branch for the feature, numbered `001-…`, `002-…` | Automatically, at the start of `/speckit-specify` (step 3) |
| `/speckit-git-commit` | Commits the changes after a Spec Kit step | Offered after each step. Optional; Claude asks, or you type it yourself |
| `/speckit-git-validate` | Checks that the current branch follows the `001-…` naming pattern | Not needed in this demo |
| `/speckit-git-remote` | Finds the GitHub address of the repository, for linking to GitHub | Not needed in this demo (there's no GitHub remote) |

**Say:** "Nine skills are the workflow; five just handle git for us. Each is a plain Markdown file of instructions, exactly like the skills we wrote in lab 04."

**The `.specify/` folder** is Spec Kit's own working area. The skills read from it and write to it; you rarely edit it by hand. Open it in the editor and walk through it:

| Folder or file | What it is | What's inside |
|---|---|---|
| `memory/` | The project's lasting memory | `constitution.md`: an empty template now, filled in by step 2. Every later step reads it |
| `templates/` | Blank forms each step fills in, so every spec, plan and task list has the same structure | `spec-template.md` (step 3), `plan-template.md` (step 5), `tasks-template.md` (step 6), `checklist-template.md`, `constitution-template.md` (step 2) |
| `scripts/bash/` | Small helper scripts the skills run behind the scenes. `bash` because of `--script sh` | `create-new-feature.sh` makes the `specs/001-…` folder; `setup-plan.sh` and `setup-tasks.sh` prepare those steps; `check-prerequisites.sh` checks the earlier steps' files exist before a step runs |
| `extensions/git/` | The git extension added by `--extension git` | `commands/`: the instructions for the five `speckit-git-…` skills. `scripts/`: the scripts that create branches and commits, in bash, PowerShell and Python. `extension.yml` and `git-config.yml`: its settings |
| `extensions.yml` | **Hooks** (lab 06): which extension command runs before or after which step | For example, `before_specify` runs `speckit.git.feature`, which is why step 3 creates a branch automatically. `before_constitution` runs `speckit.git.initialize`. Most steps have an optional `speckit.git.commit` hook, which is why Claude offers to commit after each step |
| `workflows/` | The pipeline itself, written down | `speckit/workflow.yml` lists the steps in order (specify, review the spec, plan, review the plan, tasks, implement) |
| `integrations/` | A record of exactly which files Spec Kit installed, with checksums | `claude.manifest.json` (the 14 skills) and `speckit.manifest.json` (templates and scripts), so Spec Kit can update or remove them cleanly later |
| `init-options.json` | The choices you made in `specify init` | Integration `claude`, script `sh`, Spec Kit version `1.4.8`, and `feature_numbering: sequential`, which is why features are numbered `001`, `002`… |
| `integration.json` | Which coding agent is active | `claude` |
| `.gitignore` | Keeps machine-specific state out of git | For example `feature.json`, which appears in step 3 and points to the feature currently being worked on |

**Say:** "Spec Kit is just folders and text files: templates, rules and small scripts. Nothing hidden, nothing running in the background."

The specs themselves don't go in `.specify/`. From step 3 on, each feature gets its own folder, `specs/001-…/`, at the top of the project.

**Say:**

- "No application code. Spec Kit installed a *way of working*."
- Point at `.claude/skills`: "14 skills. Remember lab 04? Every Spec Kit command is a skill. You can open any of these files and read exactly what it does."

**Do:** type `/speckit` (don't press Enter) to show the commands in the suggestions, then clear the line.

### 1b. Now bring in your files

**Say:** "Spec Kit is ready. Now let's bring in what we're building from: the requirements and two sample inputs."

**Do:** copy **three files** from the lab folder in the course repo into this folder:

| File | Goes to |
|---|---|
| `prd-migration-engine.md`, the PRD | this folder |
| `starter/schema_v1.sql`, today's schema | a `starter/` folder here |
| `starter/schema_v2.sql`, next release's schema | a `starter/` folder here |

**Example command**, all on one line (replace the path, which appears three times, with your lab folder):

```
! mkdir -p starter && cp ~/Documents/Github/acceler-policybazaar-labs/pb-day1-code-demo/07-spec-driven-development/prd-migration-engine.md . && cp ~/Documents/Github/acceler-policybazaar-labs/pb-day1-code-demo/07-spec-driven-development/starter/schema_v1.sql ~/Documents/Github/acceler-policybazaar-labs/pb-day1-code-demo/07-spec-driven-development/starter/schema_v2.sql starter/
```

| Part | What it means |
|---|---|
| `mkdir -p starter` | Make a folder called `starter` here. `-p` means: don't complain if it already exists |
| `cp <lab folder>/prd-migration-engine.md .` | Copy the PRD here. The `.` at the end means "this folder" |
| `cp <lab folder>/starter/schema_v1.sql <lab folder>/starter/schema_v2.sql starter/` | Copy both SQL files into the `starter/` folder |
| `&&` | Run the next part only if the previous one worked |

**Do:** make the first commit, so the starting point is saved:

```
! git init && git add -A && git commit -m "Start from the PRD"
```

| Part | What it means |
|---|---|
| `git init` | Turn this folder into a git repository. Spec Kit's git extension needs one to create branches |
| `git add -A` | Include every file in the next commit |
| `git commit -m "Start from the PRD"` | Save this starting point, with that message |

### 1c. Now open the files and introduce the problem

**Show:** open `prd-migration-engine.md` in the editor.

**Say:**

- "When we change a database schema, two things go wrong again and again: there's no rollback script, and a change that looked harmless locks a huge table or destroys data."
- "This PRD asks for a tool that takes two versions of a schema, writes the migration and its rollback, and gives a risk report."
- Scroll to **Open questions**: "The PRD deliberately leaves eight questions unanswered. Is a disappeared column a rename or a drop? How severe is each risk? If we just said 'build this' to an agent, it would answer all eight silently, inside the code. Today we'll make every answer visible before any code exists."

**Show:** open `starter/schema_v1.sql` and `starter/schema_v2.sql` side by side for a moment. "These are our two inputs: today's schema and next release's. There are some nasty changes hidden in here. Let's see if our tool finds them."

### Or do 1a and 1b by asking Claude

Paste this instead of the `!` commands. **Example prompt** (replace the path with your lab folder):

> *Set up this empty folder as a Spec Kit project for Claude Code. Run `specify init --here --integration claude --script sh --extension git --non-interactive`. Then copy three files from ~/Documents/Github/acceler-policybazaar-labs/pb-day1-code-demo/07-spec-driven-development: prd-migration-engine.md into this folder, and starter/schema_v1.sql and starter/schema_v2.sql into a starter folder here. Run git init, and commit everything with the message "Start from the PRD". Finally, list what Spec Kit added, including the skills in .claude/skills.*

**Expect:** Claude runs the commands, commits, and lists the 14 skills and the `.specify/` folder. (Tested: the result is the same as typing the commands.) Then carry on with 1c.

If Spec Kit isn't installed, use `uvx --from specify-cli==1.4.8 specify init` in place of `specify init`, in either version. On Windows, change `--script sh` to `--script ps` in the prompt too.

**If something goes wrong:**

- `specify: command not found` → `! uv tool install specify-cli==1.4.8`, then run the `specify init` line again.
- `Current directory is not empty` → the folder wasn't empty. Exit Claude, empty the folder (see Preparation, task 2), start `claude` again and redo step 1.
- `/speckit` shows no commands → they normally appear straight away. If not, restart Claude once: type `/exit`, then `claude`. This is the only time you might need to leave Claude.

---

## Step 2: the constitution (3 minutes)

> **What this step does.** Writes down the project's ground rules: the things that must always be true, whatever gets built.
> - **Input:** the five principles you type in the prompt.
> - **Output:** `.specify/memory/constitution.md`.
> - **Why it matters:** every later step reads this file and is checked against it. The plan has a "Constitution Check", the tasks put tests first because of rule 4, and analyze reports any rule that's broken. It works like CLAUDE.md, but for the whole spec pipeline.

**Say:** "First, the rules every later step must obey. This is like CLAUDE.md, but for the whole spec pipeline."

**Do:** paste:

```
/speckit-constitution This is a command-line tool for backend engineers. Five principles:
1. Safety over convenience. Never silently lose data. When a change is ambiguous, such as a possible column rename, treat it as the riskier case and say so in the report.
2. Deterministic output. The same two inputs always produce byte-identical up.sql, down.sql and report.
3. Offline first. Parsing, diffing and the risk report never need a live database.
4. Tests before implementation. Every acceptance criterion gets a failing test before the code that satisfies it.
5. Small, single-purpose modules. Parser, differ, SQL generator, risk rules and report are separate, in strict TypeScript.
```

**Expect:** about 25 seconds. Claude writes `.specify/memory/constitution.md` as version 1.0.0.

**Show:** open `.specify/memory/constitution.md` in the editor.

**Say:**

- "Principles 1, 2 and 3 come straight from the PRD."
- "Principle IV is marked **NON-NEGOTIABLE**. Watch it get enforced later."

---

## Step 3: specify, from the PRD (5 minutes)

> **What this step does.** Reads the PRD and writes a precise, testable description of **what** to build and **why**, with no technology choices yet.
> - **Input:** `prd-migration-engine.md` and the two sample schemas.
> - **Output:** `specs/001-…/spec.md`, made of user stories with priorities, numbered requirements (`FR-001`…), measurable success criteria (`SC-001`…), edge cases, assumptions and a safety rule table. Also a quality checklist, and a new git branch.
> - **Why it matters:** a PRD is loose; a spec is exact. Every requirement can be tested, and every decision, including the ones the PRD left open, is written down where people can review it.

**Say:** "Now the key step: turn the PRD into a precise spec."

**Do:** paste:

```
/speckit-specify Build the tool described in prd-migration-engine.md. Its sample inputs are starter/schema_v1.sql and starter/schema_v2.sql.
```

**Expect:** about 50 seconds.

- A new git branch, such as `001-migration-engine`. Claude picks the name from the description, so yours may differ slightly; the same goes for the `specs/001-…` folder below.
- `specs/001-…/spec.md`, about 200 lines: 4 user stories, around 16–23 requirements numbered `FR-…`, around 6–10 success criteria numbered `SC-…`, edge cases and a **safety rule table**. The exact counts differ from run to run.

**Do:** read Claude's summary aloud. It lists the open questions it **answered by itself**.

**Say:** "This is the moment to notice. Claude answered the PRD's open questions on its own. For example, it decided `premium` turning into `annual_premium` is *never* treated as a rename. That's reasonable, but nobody asked us. Without a spec, this decision would be hidden in the code. Here it's written down, where we can disagree."

**Show:** open `specs/001-…/spec.md` and scroll to the **rule table**: each rule, what triggers it, and its severity.

---

## Step 4: clarify (3 minutes)

> **What this step does.** Reads the spec, finds what's still ambiguous, and asks you about it: up to 5 multiple-choice questions, one at a time, each with a recommended answer.
> - **Input:** `spec.md`, and your answers.
> - **Output:** `spec.md` again, with your answers added in a **Clarifications** section and the requirements updated to match.
> - **Why it matters:** you make the important decisions, not the AI. Each answer becomes part of the spec, so it's built and tested like everything else.

**Do:** paste:

```
/speckit-clarify
```

**Expect:** one question at a time, with options and a recommended answer. **The number and the questions differ from run to run:** one rehearsal asked 2, another asked 5. Questions seen in rehearsals:

- Should the new index on `payments`, the biggest table, be built `CONCURRENTLY` (no lock), or with a plain `CREATE INDEX` inside one transaction?
- If results from an earlier run already exist, overwrite them or stop?
- Should a risky verdict make the tool exit with an error code, so a CI pipeline stops?
- Do a dropped and an added column of the same base type but different lengths count as a possible rename?
- How should duplicate table or column definitions be handled?

**Do:** reply `yes` to each, to accept the recommendation.

**Say:**

- On the index question, if it comes up: "A plain `CREATE INDEX` on a table with tens of millions of rows blocks every payment while it builds. That's exactly the kind of decision that should be made on purpose."
- **"Remember these answers. In step 9, each one will show up in how the tool behaves."**
- At the end: "Clarify only asks about what's still ambiguous. If you disagree with something specify decided, just tell Claude in plain words, and it updates the spec."

---

## Step 5: plan (4 minutes)

> **What this step does.** Decides **how** to build what the spec describes: the technology, the structure of the code, the data model and the command's exact interface. Then it checks the design against the constitution.
> - **Input:** `spec.md`, the constitution, and the technology choices in your prompt.
> - **Output:** five design documents in `specs/001-…/`: `plan.md` (the design and the Constitution Check), `research.md` (each decision and why), `data-model.md` (the things the code works with), `contracts/cli.md` (the command's arguments, outputs and exit codes) and `quickstart.md` (how to run and check it).
> - **Why it matters:** design mistakes are caught on paper, not in code. If the design breaks a constitution rule, the plan must justify it or stop.

**Say:** "The spec said *what*. The plan says *how*. This is where we choose the technology."

**Do:** paste:

```
/speckit-plan Use TypeScript on Node.js 20 or newer, in strict mode, with Vitest for tests and tsx to run it. Write our own small parser for the CREATE TABLE and CREATE INDEX statements in the starter files: no SQL-parsing, diffing or migration libraries. The command is: npx tsx src/cli.ts <old.sql> <new.sql> [--out out/] [--force]. Leave the optional sandbox step out of this version.
```

**Expect:** about 55 seconds. Five documents in `specs/001-…/`: `plan.md`, `research.md`, `data-model.md`, `contracts/cli.md`, `quickstart.md`.

**Show:** open `plan.md` and find the **Constitution Check** table.

**Say:** "Every principle has a gate, and all five pass, checked before the design and again after it. If the plan had broken a rule, it couldn't go on without justifying it."

---

## Step 6: tasks (4 minutes)

> **What this step does.** Turns the plan into a **to-do list**: small, numbered tasks in the exact order they should be done. Think of a project manager splitting a project into tickets, or a recipe split into steps.
> - **Input:** `spec.md`, `plan.md` and the other design documents.
> - **Output:** `specs/001-…/tasks.md`, around 46 tasks in 6 phases:
>   1. **Setup:** create the project files.
>   2. **Foundational:** the shared building blocks every feature needs.
>   3. **One phase per user story,** in priority order. User Story 1 first: it's the minimum useful tool on its own.
>   4. **Polish** at the end.
> - **Each task is one small, checkable piece of work,** naming the exact file it touches. For example:
>
>   ```
>   - [ ] T010 [P] [US1] Parser tests: columns, types normalized to lowercase, …
>   ```
>
>   | Part | Meaning |
>   |---|---|
>   | `- [ ]` | A checkbox. It becomes `- [X]` when the task is done in step 8 |
>   | `T010` | The task's number. Tasks run in number order |
>   | `[P]` | "Parallel": it touches different files from its neighbours, so it could run at the same time as them |
>   | `[US1]` | Which user story it belongs to, so every task traces back to a requirement |
>   | The text | Exactly what to do, and in which file |
>
> - **Why it matters:**
>   - In step 8, Claude simply works down this list. Nothing is built that isn't on it.
>   - You can read the whole plan of work **before any code exists**, and spot anything missing or in the wrong order.
>   - Because the constitution says "tests first", each story's **test tasks come before its code tasks**.

**Do:** paste:

```
/speckit-tasks
```

**Expect:** about 75 seconds. `tasks.md` with around **46 tasks in 6 phases**.

**Show:** open `tasks.md`. Point at one line, such as `- [ ] T010 [P] [US1] Parser tests: …`

**Say:**

- "This is the to-do list Claude will follow in the next steps. Every task is small, numbered and names its file."
- Point at the parts of one task, using the table above: number, `[P]`, `[US1]`.
- "Look at the order: in each story the **tests come before the code**. That's the constitution's non-negotiable rule at work."

---

## Step 7: analyze (5 minutes), the highlight

> **What this step does.** Acts as a reviewer. It reads the constitution, spec, plan and tasks **side by side** and looks for problems between them: requirements no task covers, tasks that break a rule, contradictions, vague wording. It changes nothing until you say yes.
> - **Input:** all the documents so far.
> - **Output:** a report of findings, each with a severity (CRITICAL, HIGH, MEDIUM, LOW), plus a coverage figure (how many requirements have a task). Then an offer to fix them.
> - **Why it matters:** this is the cheapest moment to fix anything, before a single line of code exists. Every finding here would otherwise have become a bug.

**Say:** "Before writing a single line of code, let's have Spec Kit check our documents against each other."

**Do:** paste:

```
/speckit-analyze
```

**Expect:** about 60 seconds. A table of findings by severity, a coverage figure (around 95% in rehearsal), and an offer to fix them.

**Say,** pointing at the findings. In rehearsal they were:

- "**CRITICAL**: two tests were scheduled *after* the code they check. That breaks our test-first rule, and analyze caught it."
- "**HIGH**: seven kinds of change had **no safety rule at all**, such as dropping a foreign key. In the finished tool, those dangerous changes would have gone through the report **unflagged**."
- "**MEDIUM**: the narrowing rule would have wrongly flagged a harmless *widening*, `varchar(20)` to `varchar(50)`."
- "Every one of these would have been a bug. We found them by reading documents, before any code existed."

**Do:** reply:

```
yes, apply all the remediation edits
```

**Expect:** about 35 seconds while Claude fixes the spec and tasks.

---

## Step 8: implement (about 10 minutes)

> **What this step does.** Does the work. Claude goes through `tasks.md` from the top. For each piece, it writes the test, watches it fail, writes the code until the test passes, ticks the task off, and runs all the tests between phases.
> - **Input:** `tasks.md` and all the documents behind it.
> - **Output:** the actual tool: `package.json`, the code in `src/` and the tests in `tests/`.
> - **Why it matters:** Claude isn't improvising. It's following a reviewed list, under the constitution's rules, so what gets built is exactly what was agreed.

**Do:** paste:

```
/speckit-implement
```

**Expect:** Claude works through `tasks.md` phase by phase for **about 9 minutes**. For each piece it writes a test, watches it fail, writes the code until the test passes, and runs all the tests between phases. You'll see it create `package.json`, install the tools the plan chose (TypeScript, Vitest), and fill `src/` and `tests/`.

**Use the wait.** A talk track, roughly 2 minutes each:

1. **Tests first.** "Look at the file names appearing: `tests/` fills up before `src/`. Nobody told Claude to do that in this prompt; the constitution did." Open a new test file in the editor as it appears.
2. **Everything traces back.** Open `specs/001-…/tasks.md` next to the code: "Every file being written is a task, every task serves a user story, and every story came from the PRD." Claude may tick tasks off (`[X]`) as it goes, or all at the end.
3. **When a test fails.** "If something fails here, the rule is: don't just patch the code. Ask which line of the spec allowed it, fix the spec, then re-run." The prompt for that is in "If something goes wrong" at the end.
4. **Ask the room:** "Which of the PRD's eight open questions would *you* have answered differently from Claude? Where would you have found out, without a spec?"

**When it finishes,** Claude summarises what it built. In rehearsals: **every task done** (47 in one run, 48 in another), **all tests passing** (126 in one, 178 in another), and a verdict on the samples. Your numbers will differ. Read aloud the part where it lists what it **couldn't check**. In the rehearsal: it had no real PostgreSQL to test against, it refuses primary-key changes because the spec doesn't cover them, and a few lower-priority analyze findings were still open. **Say:** "That's honest, and each of those is a gap to close in the spec, then re-run."

Stay in Claude for step 9.

---

## Step 9: run the tool you just built (6 minutes)

> **What this step does.** Proves the result. You run the tests and the tool itself on the two sample schemas, then check it against what the PRD asked for.
> - **Input:** the code from step 8, and the two schemas in `starter/`.
> - **Output:** `out/up.sql` (the migration), `out/down.sql` (the rollback) and `out/report.md` (the risk report and verdict).
> - **Why it matters:** this is the PRD's original request, delivered, and you can show it catching every dangerous change. You can also show that **its exact behaviour comes from your spec**: every decision traces back to a line in `spec.md`.

Still inside Claude.

**Do:**

```
! npm install && npm test
```

| Part | What it means |
|---|---|
| `npm install` | Install the tools the project's `package.json` lists, such as TypeScript and Vitest. Claude normally did this during implement |
| `npm test` | Run all the tests |

**Expect:** every test passing. The count depends on the tasks your run created: 126 in one rehearsal, 178 in another. (`npm install` makes sure the tools the plan chose are installed. Claude normally did this during implement, so it finishes in a second.)

**Say:** "Everything here was built from the spec, in front of you."

**Do:** run the tool on the two sample schemas:

```
! npx tsx src/cli.ts starter/schema_v1.sql starter/schema_v2.sql --out out/; echo "exit code: $?"
```

| Part | What it means |
|---|---|
| `npx tsx` | Run a TypeScript file directly, without a separate build step |
| `src/cli.ts` | The tool Claude built: its command-line entry point |
| `starter/schema_v1.sql starter/schema_v2.sql` | The two inputs: the old schema, then the new one |
| `--out out/` | Write `up.sql`, `down.sql` and `report.md` into a folder called `out/` |
| `;` | Then run the next command, whether or not the first one succeeded |
| `echo "exit code: $?"` | Print the tool's exit code. `$?` always holds the exit code of the previous command. What each code means was decided in your spec |

**Expect:** a one-line verdict, then the exit code. **The verdict's name and the exit code depend on the decisions in your run's spec**, so check them against it. Two real runs:

| | Rehearsal 1 | Rehearsal 2 |
|---|---|---|
| Verdict printed | `Verdict: BLOCK` | `Verdict: DANGEROUS — Highest severity is high: 8 high, 2 medium, 1 low.` |
| Exit code | `1` | `0`. It's `3` only with `--fail-on dangerous` |
| Why | Specify decided a risky verdict exits with 1 | A clarify answer: "don't fail by default; add an optional `--fail-on` flag" |

**Do:** show where your run decided this, in your spec:

```
! grep -n -i -E "verdict|exit code" specs/*/spec.md
```

**Say:** "Here's the verdict, and here's the exact line in our spec that decided it. Nothing about this tool's behaviour is hidden in the code."

**Or ask Claude** instead of typing the commands:

> *Run `npm test` and tell me how many tests pass. Then run `npx tsx src/cli.ts starter/schema_v1.sql starter/schema_v2.sql --out out/` and tell me the verdict and the exit code. Then show me the findings table from out/report.md.*

**Show:** open `out/report.md` in the editor and walk through the findings. Every run should catch the same dangerous changes, but the **severities and wording follow your spec's rule table**, so they vary. Two real runs:

| Change in the samples | Rehearsal 1 | Rehearsal 2 | Say |
|---|---|---|---|
| Table `quote_cache` dropped | Critical | High | "All its rows destroyed." |
| `annual_premium` and `sales_channel` added as NOT NULL with no default | High | High | "Fails instantly on a table that already has rows." |
| Columns `legacy_crm_id` and `premium` dropped | High | High | "Data destroyed." |
| `premium` → `annual_premium`, same type | High: possible rename | High: possible rename | "Probably a rename, and the tool says so instead of guessing. That's constitution principle 1." |
| `legacy_crm_id` → `preferred_language` | not flagged | High: possible rename | "Rehearsal 2's clarify answer said any length counts. That's a decision, written in the spec." |
| `claims.description` 2,000 → 500 characters | High | High | "Fails if any longer description exists." |
| `customers.email` made UNIQUE | Medium | Medium | "Fails if there are duplicate emails." |
| New index on `payments` | Medium, built `CONCURRENTLY` | Medium, "blocking index build" | "Our clarify answer about the index, in action." |
| Dropped column or table restored by `down.sql` | Medium ×3: rollback restores structure only | Noted in `down.sql` | "The rollback can bring back the structure, but not the data." |
| `policies.status` default `active` → `pending` | Low | Low | "Only affects new rows." |

**Say:** "And what's *not* in the report matters too: the new `policy_documents` table is safe, and the tool doesn't flag it."

**Show:** open `out/up.sql`. What its first lines say depends on the index answer from clarify: with `CONCURRENTLY`, a warning not to run the file inside a transaction; with a plain `CREATE INDEX`, the whole file is one transaction, starting with `BEGIN;`.

**Do:** two quick checks from the PRD:

```
! npx tsx src/cli.ts starter/schema_v1.sql starter/schema_v1.sql --out out-same/
```

**Expect:** `Verdict: SAFE`. **Say:** "Same file twice: nothing to do, clean report."

```
! npx tsx src/cli.ts starter/schema_v1.sql starter/schema_v2.sql --out out/; echo "exit code: $?"
```

**Expect:** it depends on your clarify answer about existing output files. In rehearsal 1 it **refused**: an error that the files already exist, and exit code 2. In rehearsal 2 it **overwrote them silently**, with exit code 0. **Say:** "Whichever happened, it's exactly what we decided in clarify, and it's written in the spec."

**Or ask Claude** for both checks:

> *Run the tool with starter/schema_v1.sql as both inputs, writing to out-same/, and tell me the verdict. Then run the first command again, without --force, and tell me what happens and the exit code.*

**Optional, if there's time:** show `specs/001-…/tasks.md` with the tasks ticked `[X]`, and point out that the spec, plan and tasks belong in the same commit as the code.

---

## Step 10: wrap up (2 minutes)

**Say** the key messages:

1. "**Spec first, then plan, then tasks, then code.** Every decision is written down where people can review it."
2. "The PRD left eight questions open. Without a spec, all eight would have been answered silently in the code."
3. "**Analyze found a critical problem and seven missing safety rules before any code existed.** That's the cheapest moment to fix anything."
4. "The constitution works like CLAUDE.md for the whole pipeline: test-first was enforced at every step."
5. "Every Spec Kit command is a skill. Everything you learned today fits together."
6. "When something comes out wrong, fix the spec first, then re-run. The spec is the source of truth."
7. "Run the same PRD twice and you can get two different tools, because different decisions get made. With a spec, every difference is written down, and you can point at the line that caused it."

Point learners to `07-spec-driven-development/README.md` to repeat the demo, and `post-read-extra-sources.md` for further reading.

---

## Questions you may be asked

**"Can I use Spec Kit on a codebase that already exists?"**

Yes. In the existing project's folder, run the same setup command with `--force`:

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

---

## After the session

Exit Claude (`/exit`), then empty your live folder again, ready for next time.

**Example commands** (replace the path with your live folder):

```bash
rm -rf ~/Documents/Github/apl7 && mkdir ~/Documents/Github/apl7
```

**Or ask Claude. Example prompt** (replace the path): *Make ~/Documents/Github/apl7 an empty folder again.*

---

## If something goes wrong on stage

| Problem | What to do |
|---|---|
| A step is taking much longer than expected | Say "this is where it does the real thinking", and use the time to walk through the files the previous step created |
| Claude's output differs from these notes | Normal: every run words things differently. The shape is what matters: rules, spec, plan, tasks, findings |
| Clarify asks different questions | Accept the recommendations with `yes`. Any sensible questions make the point |
| Analyze finds different problems | Also normal. Pick the most serious one and explain why it would have been a bug |
| Implement stops before finishing | Type `continue`, or run `/speckit-implement` again: it picks up from the first unticked task |
| A test fails during implement, and Claude struggles | Paste: *Which line of the spec or plan does this failure trace back to? If the spec doesn't cover it, propose a change to the spec first, then fix the code.* That's a teaching moment, not a failure |
| Implement runs well past 12 minutes | Keep using the step 8 talk track, and take questions. It's still working |
| `npm test` fails in step 9 | Ask Claude: *npm test is failing. Find out why, trace it to the spec, and fix it.* |
| `out/` already exists in step 9 | `! rm -rf out out-same`, then run the command again |

---

## Every prompt, in order

```
/speckit-constitution This is a command-line tool for backend engineers. Five principles:
1. Safety over convenience. Never silently lose data. When a change is ambiguous, such as a possible column rename, treat it as the riskier case and say so in the report.
2. Deterministic output. The same two inputs always produce byte-identical up.sql, down.sql and report.
3. Offline first. Parsing, diffing and the risk report never need a live database.
4. Tests before implementation. Every acceptance criterion gets a failing test before the code that satisfies it.
5. Small, single-purpose modules. Parser, differ, SQL generator, risk rules and report are separate, in strict TypeScript.
```

```
/speckit-specify Build the tool described in prd-migration-engine.md. Its sample inputs are starter/schema_v1.sql and starter/schema_v2.sql.
```

```
/speckit-clarify
```

Then `yes` to each question.

```
/speckit-plan Use TypeScript on Node.js 20 or newer, in strict mode, with Vitest for tests and tsx to run it. Write our own small parser for the CREATE TABLE and CREATE INDEX statements in the starter files: no SQL-parsing, diffing or migration libraries. The command is: npx tsx src/cli.ts <old.sql> <new.sql> [--out out/] [--force]. Leave the optional sandbox step out of this version.
```

```
/speckit-tasks
```

```
/speckit-analyze
```

```
yes, apply all the remediation edits
```

```
/speckit-implement
```
