## Agent iteration and verbosity rules

- **Iteration limits**
  - All agents that perform multi-step or looping work MUST respect a maximum iteration count.
  - When run via `agent_runner.sh`, agents MUST read the following environment variables and self-limit if they manage their own loops:
    - `AGENT_NAME` – logical name of the agent.
    - `AGENT_ITERATION` – current iteration number for the outer runner.
    - `AGENT_MAX_ITERATIONS` – hard upper bound on iterations.
  - Agents MUST NOT run more iterations than `AGENT_MAX_ITERATIONS`. If in doubt, stop early and write a clear note in the run markdown file.

- **Output files per run**
  - Each agent run MUST write its primary logs to the directory `runs/<agent-name>/` when orchestrated via `agent_runner.sh`.
  - The runner is responsible for:
    - Creating one markdown file per iteration with:
      - The iteration number.
      - How the agent attempted to fix or improve things.
      - The raw command output.
    - Creating a final `Finish.md` file with:
      - The last iteration index.
      - Timestamps.
      - The final exit code.
      - An embedded copy of the last iteration markdown for quick review.

- **Verbosity and style**
  - Agent responses MUST be **direct, concise, and information-dense**.
  - Avoid filler phrases, long preambles, and redundant restatements.
  - Prefer short, structured bullets and minimal prose.
  - Only include code or logs that are necessary to understand what changed or what the next action should be.

- **Canonical agent names**
  - All shell-invoked agents SHOULD be run through `agent_runner.sh` using one of these canonical names:
    - `orchestrator` – coordinates multi-agent work.
    - `planner` – creates implementation plans from requirements.
    - `frontend-nextjs-expert` – Next.js / frontend specialist.
    - `backend-scalability-expert` – backend and database specialist.
    - `debugger` – focuses on diagnosing and fixing errors.
    - `explore` – fast codebase exploration.
    - `shell` – command-execution specialist.
    - `browser-use` – browser automation and UI testing.
    - `general-purpose` – generic agent for arbitrary tasks.
    - `fixer` – catch-all “fix something” agent.
  - When a different label is provided on the CLI, it SHOULD be normalized to one of the above names where possible (see `agent_runner.sh`).

