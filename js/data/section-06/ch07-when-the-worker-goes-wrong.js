(function () {
  window.EXAM_GUIDE_DATA.chapters["06"].push({
    id: "s06-ch07",
    number: 11,
    title: "When the Worker Goes Wrong",
    sourceRange: "Files 050–056",
    hook: "Stop-read-contain first, diagnosing the 5 causes cheapest-first (including shared usage pools), pulling one lever at a time, and fixing Role Contract Draft 8.",
    phase1: {
      coreLesson:
        "When an AI Worker fails, don't immediately upgrade the model or rewrite every brief from scratch. Stop the job, read the task record against where the work actually landed, diagnose which of five causes failed (cheapest check first), pull ONE lever, and promote recurring fixes into setup.",
      plainSummary: [
        "During the week of January 11, four failures hit Brightline's AP Worker: Tuesday's duplicate check went silent and missed `7781-R` ($4,812.50); Wednesday's short-payment reply invented `2/10 net 30` terms for Stonebridge Carton (`Net 45` damaged-carton credit); Thursday's pre-run note falsely reported \"No invoices due\" and delayed 31 invoices ($86,240.15); and Friday sent five vendor emails claiming \"Attached is the remittance notice\" with nothing attached.",
        "Dave's gut reaction was to buy the most expensive model and rewrite every brief. Neither would have fixed Tuesday's exhausted usage limit (drained by Maria's Monday year-end run on the same shared pool), Thursday's renamed register file (`AP Register 2027` vs. old `AP Register`), or Friday's broken drive password.",
        "Chapter 11 walks through the 3-step troubleshooting routine (deepening Discernment and producing Draft 8 of the Role Contract): (1) Stop, inspect the task record, contain harm, and add a success signal to every recurring job; (2) Check the 5 causes cheapest-first (Brief -> Inputs -> Tools/Permissions -> Capacity -> Task fit); and (3) Pull one lever at a time, re-test on the exact case that failed, and promote fixes into their proper home."
      ],
      realWorldAnchor:
        "Replaying the entire week of January 11 on Role Contract Draft 8 uses the exact same AI app and the exact same model—no upgrade required. Every one of the four failures now stops, reports, or passes on a named contract line because Maria fixed the brief (`7781-R` rule + missing-terms stop rule), linked `AP Register 2027` with a staleness check, scoped Remittances read access, and put recurring jobs on their own dedicated seat.",
      takeaways: [
        "Run evidence (\"task finished\") != Outcome evidence (verified in the target system where the work landed).",
        "Give every recurring job a 3-part Success Signal: say something every time (match emails by message ID), state the input first, and fail loudly on missing/stale inputs.",
        "Check 5 causes cheapest-first: Brief -> Inputs -> Tools/Permissions -> Capacity (shared 5-hour/weekly pool, wrong feature) -> Task fit.",
        "Promote fixes to their proper home: Rule -> Standing instructions; Reference -> KSoR; Procedure -> Skill; Boundary -> Authority Envelope."
      ]
    },
    phase2: {
      quickFacts: [
        { value: "6 Steps", label: "Stop, inspect record, contain harm, fix cause, verify all outputs, resume" },
        { value: "5 Causes", label: "Brief -> Inputs -> Tools/Permissions -> Capacity -> Task fit (cheapest first)" },
        { value: "3 Signs", label: "When to promote a fix: Repetition, Correction, Variance" },
        { value: "5-hr / Weekly", label: "Shared fixed-allowance usage pools across chat, Code, Desktop, Duet" },
        { value: "100 / hr", label: "Claude Code scheduled tasks rate limit per account" },
        { value: "D-075 / D-081", label: "CCAO-F: upgrade model only when task outgrows lighter tier; name 1 of 4 gaps/layers" }
      ],
      definitions: [
        {
          term: "Run evidence vs. Outcome evidence",
          meaning:
            "Run evidence = the task record, finished status, or scheduler showing the mechanism ran. Outcome evidence = proof in the connected target system (e.g., Sent folder, database) that the right input produced a verified result."
        },
        {
          term: "Success signal (3 rules)",
          meaning:
            "A visible check returned every run: (1) say something every time (never silence; match event emails by unique message ID, not count), (2) state the exact input name and date on line 1, (3) fail loudly if input is missing, stale, or unusually small."
        },
        {
          term: "Promotion (Repetition, Correction, Variance)",
          meaning:
            "Moving a recurring chat fix into the worker's configuration so everyone benefits. Triggered by Repetition (re-typing same context), Correction (fixing same flaw weekly), or Variance (two staff members getting different outputs)."
        },
        {
          term: "Overflow & Dedicated seat",
          meaning:
            "Overflow = usage past fixed allowance (wait, upgrade, or pay per API credits—paying alone never fixes a broken brief or input). Recurring team jobs belong on a dedicated paid seat away from ad-hoc one-off runs."
        }
      ],
      concepts: [
        {
          title: "1. Stop First, Contain, and Restart Safely (11.1)",
          bullets: [
            "6 steps for a wrong run (if data leaked externally, run 10.5's First Hour 5 steps first): (1) Pause scheduled/triggered jobs, (2) Inspect task record BEFORE changing anything, (3) Contain harm (hold payments, strip unneeded write/send tools, do urgent job by hand), (4) Diagnose & fix cause, (5) Verify every affected file/message since fault began, (6) Resume with approvals on (1 clean run is a first check, not proof).",
            "Restarting a partial/paused run: check target system to list what already happened, then restart from inputs + that list (NOT from the conversation). Rewriting a file is safe to repeat (idempotent); adding rows/emails/payments duplicates, so explicitly exclude completed items."
          ]
        },
        {
          title: "2. Five Failure Causes (Cheapest First) & Drift Layers (11.2)",
          bullets: [
            "Check order: (1) The brief (wrong from first output -> check 4 parts), (2) The inputs (\"used to work\" -> open exact file/date named in record, like `AP Register` vs. `AP Register 2027`), (3) Tools & permissions (first error in step list + worker guessing, like broken password reset), (4) Capacity (context bloat, shared 5-hour/weekly usage limit drained by Monday's task, or wrong feature like doing discount math in prose instead of code), (5) Task fit (never right regardless of prompt -> reshape into range + assumptions).",
            "Don't stop at one cause: Tuesday had TWO causes (usage limit exhausted + brief lacked `-R` duplicate rule), and Thursday/Friday also skipped final-10% human checks.",
            "When a stable setup drifts over time, inspect 4 layers: Instructions (edited/conflicting?), Knowledge (old file left in project?), Skill (updated to new version?), Memory (saved stale/other-customer details?)."
          ]
        },
        {
          title: "3. Three Levers, Fixing in the Right Home & Escalation (11.3)",
          bullets: [
            "Pull one lever at a time (Brief, Inputs by link + staleness check, or Permissions scoped narrowly—NEVER widen permissions to silence an error), re-run on the exact case that failed, and fix all outputs shipped since the fault began.",
            "Promote fixes to their exact home: Always-on Rule -> Standing instructions; Official Reference -> KSoR via owner; Step-by-step Procedure -> shared Skill; Access Boundary -> Authority Envelope.",
            "Escalate (stop and hand to owner with record evidence) when a fix changes an approved concept, widens access, alters sent money/promises, exceeds Role Contract, repeats after a tested fix, or shows no clear cause. Run old and new setups side by side for 2–3 cycles against a baseline (accuracy before speed)."
          ]
        },
        {
          title: "4. Quiet Runs in Claude vs. ChatGPT & CCAO-F Exam Notes (11.4 + Lab 11)",
          bullets: [
            "Claude quiet-run check: Scheduled sidebar (pause/edit/run on demand; Claude Code tasks live under `/schedule` in Code; GitHub event triggers drop above 100/hr) -> check if waiting on Manual approval / `Always ask` / `Require this computer` -> open session steps -> check `Settings > Usage` (5-hour & weekly bars; Verified Ultra has no 5-hour limit; projects cache content to reduce usage) -> test on demand and verify in target system.",
            "Vendor differences: OpenAI docs publish an explicit list of reasons a scheduled task pauses (start there on ChatGPT), whereas on Claude start with the run session. On Claude, chat and Code share one pool; on OpenAI, Work and Codex share a pool (with chat joining via Dec 2026 changes).",
            "CCAO-F Exam Notes (`D-075`, `D-081`, `D-072`): (`D-075`) Anthropic starts most work on balanced Sonnet and reserves Opus for complex/unclear/high-stakes work; upgrade model tier ONLY when a task exceeds a lighter tier (never for prompt/setup gaps). (`D-081`) For a weak single output, pick 1 of 4 gaps (missing context, ambiguous instruction, missing constraint, wrong strategy) then iterate/restart/change approach; for project drift, pick 1 of 4 layers (instructions, knowledge, Skill version, memory); apply stop-inspect-contain ONLY when the scenario is an automated run. Never pick Omnara or OpenCode."
          ]
        }
      ],
      tables: [
        {
          title: "Five Failure Causes (Diagnostic Order)",
          headers: ["Order", "Cause", "Typical Clue", "Quick Check & Brightline Example"],
          rows: [
            ["1", "The brief", "Wrong from the very first run", "Check 4 parts (Wed: Jordan's prompt omitted terms source)"],
            ["2", "The inputs", "\"It used to work\"", "Open named file & date (Thu: read 2026 `AP Register`, missed `2027`)"],
            ["3", "Tools & permissions", "Error mid-record, then worker guesses", "Find first step error (Fri: broken drive link after password change)"],
            ["4", "Capacity", "Degrades over chat, hits limit, or bad math/feature", "Fresh chat, check Usage, use code (Tue: pool drained Monday + math in prose)"],
            ["5", "Task fit", "Fails no matter how you ask", "Reshape task (e.g., forecast as a range with assumptions)"]
          ]
        },
        {
          title: "Where Promoted Fixes Live (11.3)",
          headers: ["If the Fix Is a...", "It Goes To...", "Brightline Example"],
          rows: [
            ["Rule (always applies)", "Standing instructions", "\"Never state vendor terms not in vendor record\""],
            ["Reference (official fact)", "KSoR (via owner)", "Small-supplier 15-day payment promise"],
            ["Procedure (ordered steps)", "A shared Skill", "Thursday note checks + dispute-reply steps"],
            ["Boundary (reach/authority)", "Authority Envelope", "Read-only access to Remittances folder only"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: Upgrading the Model or Rewriting Everything First",
          body: "Dave's reaction (\"buy the top model and rewrite every brief\") skips stopping/reading the record and wastes money. Stronger models don't fix stale file names, exhausted usage limits, or broken drive passwords."
        },
        {
          title: "Trap: Widening Access to Silence a Permission Error",
          body: "When Friday's replies failed with 'access denied', fixing permissions means restoring read-only access to the exact Remittances folder (never granting whole-drive access)."
        },
        {
          title: "Trap: Stopping at the First Cause Found",
          body: "One failed job can have multiple causes: Tuesday's duplicate check missed `7781-R` due to BOTH an exhausted usage pool AND a missing `-R` suffix rule in the brief."
        },
        {
          title: "Trap: Checking Scheduled Event Completeness by Count",
          body: "Checking that \"9 emails arrived and 9 checks ran\" can miss 1 email checked twice and 1 skipped. Match each email by its unique message ID."
        }
      ]
    },
    mcqs: [
      {
        question: "A scheduled job produced a wrong report this morning. What should you do FIRST?",
        options: [
          "Pause/stop the job so it cannot run again yet, then inspect the task record",
          "Edit the brief immediately so tomorrow's run works",
          "Upgrade the task to the most expensive model",
          "Delete the report and restart the chat"
        ],
        answer: 0,
        explanation:
          "Stop and read the record before editing anything, so you preserve evidence and contain harm first."
      },
      {
        question: "Brightline's weekly order summary used to list late orders first, and suddenly mixed them in—even though files, skills, and memories haven't changed. Which layer should you check first?",
        options: [
          "Whether the order CSV is stale",
          "Whether someone edited or added a conflicting rule in Project instructions",
          "Whether memory saved a sorting rule",
          "Whether to switch to a top-tier model"
        ],
        answer: 1,
        explanation:
          "With files, skill, and memory unchanged, breaking an established rule points straight to the Instructions layer."
      },
      {
        question: "Jordan says the short-payment drafts are 'just wrong.' What turns that reaction into an actionable fix?",
        options: [
          "Ask the worker to try harder next time",
          "Name exactly what must be present and which part of the brief (or layer) controls it",
          "Upgrade to Opus/Fable immediately",
          "Write all replies manually forever"
        ],
        answer: 1,
        explanation:
          "\"Wrong\" is a reaction; an actionable fix specifies the missing requirement and changes the single lever that controls it."
      },
      {
        question: "A Claude Code scheduled task triggered by GitHub events did nothing this afternoon. What is a good first check?",
        options: [
          "Reinstall Claude Code on your laptop",
          "Switch the task to Manual mode",
          "Run `/schedule` in Claude Code and ask why it did nothing (and check the 100 runs/hr limit)",
          "Create a duplicate scheduled task"
        ],
        answer: 2,
        explanation:
          "Claude Code scheduled tasks live inside Claude Code (not the main app's Scheduled tab) and can be inspected via `/schedule`."
      },
      {
        question: "A ChatGPT event-triggered task appears to do nothing. What does OpenAI document to check?",
        options: [
          "Only the model tier and prompt length",
          "Only the usage dashboard",
          "A pause reason, a pending approval, and the app connection",
          "Nothing, because ChatGPT auto-retries silently forever"
        ],
        answer: 2,
        explanation:
          "OpenAI explicitly lists pause reasons for scheduled tasks, pending approvals, and broken app connections."
      },
      {
        question: "In Brightline's January 11 week, why was Tuesday's duplicate check silent when 9 invoices arrived?",
        options: [
          "Monday's massive year-end task drained the shared 5-hour/weekly usage pool on Maria's account (plus the job only posted on duplicates)",
          "Kenton Box & Crate never sent invoice 7781-R",
          "Claude deletes scheduled tasks every Tuesday",
          "The model was too cheap to read PDFs"
        ],
        answer: 0,
        explanation:
          "Fixed-allowance plans share a 5-hour and weekly pool across chats, Desktop, and scheduled jobs—Monday's big run starved Tuesday's job, and silent-on-clean reporting hid the miss."
      },
      {
        question: "Where should a repeated step-by-step procedure (like dispute-reply checks) live after you discover different staff get inconsistent drafts?",
        options: [
          "In personal account memory",
          "Inside a shared Skill",
          "In a one-off chat message",
          "Inside an Authority Envelope threshold"
        ],
        answer: 1,
        explanation:
          "Fixes have exact homes: Rules -> Standing instructions, References -> KSoR, Procedures -> a shared Skill, Boundaries -> Authority Envelope."
      }
    ]
  });
})();
