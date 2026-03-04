## Agent run controller

- **Script**: `agent_runner.sh`
- **Purpose**: Hard-limit agent iterations and write reviewable markdown logs under `runs/`.

### Usage

- **From PowerShell** (your environment):

```powershell
# Make the script executable (Git Bash / WSL)
bash -c "chmod +x ./agent_runner.sh"

# Run an agent named 'fixer' for max 3 iterations
bash ./agent_runner.sh fixer 3 -- npm test
```

- **General form**:

```bash
./agent_runner.sh <agent-name> <max-iterations> -- <agent command...>
```

### What the script enforces

- **Iteration cap**
  - The outer loop never exceeds `<max-iterations>`.
  - Each iteration receives:
    - `AGENT_NAME`
    - `AGENT_ITERATION`
    - `AGENT_MAX_ITERATIONS`
  - Agents that manage their own inner loops should stop when `AGENT_ITERATION >= AGENT_MAX_ITERATIONS`.

- **Per-iteration outputs**
  - Directory: `runs/<agent-name>/`
  - Files per iteration:
    - `iteration-XXX.log`: raw stdout/stderr from the agent command.
    - `iteration-XXX.md`: markdown summary with:
      - Iteration number.
      - Start/end timestamps.
      - Exit code.
      - Command line.
      - Raw output block for review.

- **Final summary**
  - File: `runs/<agent-name>/Finish.md`
  - Contains:
    - Start and end timestamps.
    - Max iterations allowed.
    - Final iteration index.
    - Final exit code.
    - Embedded content of the last iteration markdown.

### Canonical agents and examples

- **orchestrator**
  - **Role**: Coordinates multi-agent workflows.
  - **Example (PowerShell)**:

```powershell
$env:AGENT_TRIGGER_WORD = "ORCHESTRATE"
$env:AGENT_TRIGGER_MESSAGE = "please orchestrate the checkout fixes"
bash ./agent_runner.sh orchestrator 5 -- <your-orchestrator-command>
```

- **planner**
  - **Role**: Produces detailed implementation plans from requirements.
  - **Example (PowerShell)**:

```powershell
bash ./agent_runner.sh planner 3 -- <your-planner-command>
```

- **frontend-nextjs-expert**
  - **Role**: Next.js / React UI work.
  - **Example (PowerShell)**:

```powershell
bash ./agent_runner.sh frontend-nextjs-expert 4 -- <your-frontend-command>
```

- **backend-scalability-expert**
  - **Role**: Backend, database, and scalability tasks.
  - **Example (PowerShell)**:

```powershell
bash ./agent_runner.sh backend-scalability-expert 4 -- <your-backend-command>
```

- **debugger**
  - **Role**: Diagnose failing tests, errors, and regressions.
  - **Example (PowerShell)**:

```powershell
bash ./agent_runner.sh debugger 6 -- <your-debug-command>
```

- **explore**
  - **Role**: Quick codebase exploration and search.
  - **Example (PowerShell)**:

```powershell
bash ./agent_runner.sh explore 3 -- <your-explore-command>
```

- **shell**
  - **Role**: Direct shell / build / tooling tasks.
  - **Example (PowerShell)**:

```powershell
bash ./agent_runner.sh shell 2 -- <your-shell-command>
```

- **browser-use**
  - **Role**: Browser automation and UI flows.
  - **Example (PowerShell)**:

```powershell
bash ./agent_runner.sh browser-use 5 -- <your-browser-command>
```

- **general-purpose**
  - **Role**: Generic, all-around agent for arbitrary tasks.
  - **Example (PowerShell)**:

```powershell
bash ./agent_runner.sh general-purpose 5 -- <your-general-command>
```

- **fixer**
  - **Role**: Catch-all “fix something” agent.
  - **Example (PowerShell)**:

```powershell
bash ./agent_runner.sh fixer 3 -- <your-fixer-command>
```

