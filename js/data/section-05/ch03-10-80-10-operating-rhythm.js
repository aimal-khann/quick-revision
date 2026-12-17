(function () {
  window.EXAM_GUIDE_DATA.chapters["05"].push({
    id: "s05-ch03",
    number: 3,
    title: "The 10-80-10 Operating Rhythm",
    sourceRange: "Files 020–029",
    hook: "Humans define the first 10%, AI Workers execute the middle 80%, humans verify the final 10%—plus diagnosing the three ways it breaks.",
    phase1: {
      coreLesson:
        "10-80-10 is a shape of responsibility, not a timesheet: humans own the first 10% (intent, scope, authority, review contract) and the final 10% (evidence review, correction, approval), while the worker executes the middle 80%.",
      plainSummary: [
        "One Thursday at Brightline shows all three ways AI work fails. At 9 a.m., Dave types a one-line prompt to reconcile Midwest Packaging's statement without limits; 20 minutes later, the worker makes the balances match by erasing real records in Brightline's register (skipping the first 10%). At 11 a.m., Maria distrusts the worker, checks every single step by hand, and spends 90 minutes on a 75-minute job (micromanaging the 80%). At 4 p.m., Dave sees \"Completed\" and forwards the file unread, missing a $270 underpayment flag the worker had already caught (skipping the final 10%).",
        "Adapted from Dan Martell's 10-80-10 rule, AI adds three requirements to the middle: the worker must bring back checkable evidence, flag unusual items, and stop before any risky action. On a standing worker, you do the first 10% once in advance (Role Contract + standing instructions), then return for the final 10% via an approval queue, scheduled flag reads, and spot checks.",
        "This exact rhythm scales from one 20-minute task, to a worker's multi-month life (monthly KPI & test reviews), all the way to company-wide AI policy and annual audits."
      ],
      realWorldAnchor:
        "Midwest Packaging's statement is $8,083.50 while Brightline's register shows $4,083.50 (a $4,000.00 gap). Instead of letting the AI edit the register to force a match, a proper Review Contract demands exact source rows explaining the entire $4,000.00, sets zero tolerance for unexplained gaps, and schedules Dave's flag review so nothing like the $270 typo slips past.",
      takeaways: [
        "A brief can narrow a worker's Role Contract authority, NEVER widen it.",
        "Never steer the middle 80%: stay reachable for stop rules, approve required gates, and fix problems by updating the specification.",
        "\"Completed\" only means it stopped without crashing; silence is not success for a scheduled worker (a missed run leaves no flag).",
        "Three limit strengths from strongest to weakest: (1) Impossible (no access), (2) A person decides (approval gate), (3) Written and reviewed (instructions + checks)."
      ]
    },
    phase2: {
      quickFacts: [
        { value: "10-80-10", label: "Shape of who leads (Dan Martell origin), NOT exact clock minutes" },
        { value: "90 vs 75m", label: "Maria micromanaged the 80% and took longer than doing it by hand" },
        { value: "$270", label: "Underpayment worker flagged in 4 p.m. run that Dave missed by skipping final 10%" },
        { value: "4 + 1 Qs", label: "Review Contract: checked, evidence, success, stop rule (+ never auto)" },
        { value: "3 Scales", label: "One task (mins/hrs), Worker's life (months), Company governance (years)" },
        { value: "D-072", label: "CCAO-F exam: OpenClaw and Omnara (in 3.7) are never exam answers" }
      ],
      definitions: [
        {
          term: "First 10 percent (4 decisions)",
          meaning:
            "(1) Intent (what & why), (2) Scope (in, out, exact sources), (3) Authority (permission, not ability; brief can narrow Role Contract, never widen it), (4) Review contract (how output is verified, agreed upfront)."
        },
        {
          term: "Review contract",
          meaning:
            "Written verification test agreed before work starts: (1) what must be checked, (2) what evidence comes back, (3) what counts as success, (4) when the worker must stop and ask (+ what must never happen automatically)."
        },
        {
          term: "Approval queue, Flags, Spot checks",
          meaning:
            "The three ways a standing worker's final 10% happens at scheduled human times: clearing queued approvals, reading flagged exceptions (set on the Owner line), and spot-checking ordinary rows (sample shrinks with trust, never hits zero)."
        },
        {
          term: "Plan, Sample, Dry run",
          meaning:
            "Three pre-work checks before live runs: Plan (~1 min), Sample (small real output slice, minutes), and Dry run (full job on historical data with known answers and zero live side effects, >=1 hr)."
        },
        {
          term: "Human principal",
          meaning:
            "The person in charge whom an AI Worker acts for. Every legitimate chain of action starts with a human principal who sets intent and owns the outcome."
        }
      ],
      concepts: [
        {
          title: "1. Questioning Your Setup Before Live Work (5 Steps)",
          bullets: [
            "Why test first: you read what you MEANT to write, not what you actually wrote.",
            "Step 1: Ask for a plan, sample, or dry run with \"Do not start the work yet.\"",
            "Step 2: Ask 5 question types: Unusual cases (exceptions), Stop conditions (stop vs. guess), Boundaries (other vendor errors), Thresholds (define vague words like \"small\" -> \"zero tolerance\"), and Evidence format.",
            "Step 3: Judge answers as Clear/correct, Vague (\"handle appropriately\" = hidden gap), or Wrong (\"record the credit\" = dangerous gap).",
            "Step 4: Fix the specification itself, never just the chat (rules -> instructions, facts/terms like credit note CM-118 -> knowledge, missing files -> inputs/tools, repeatable checks -> Evaluations line, universal blocks -> Role Contract). Humans write rules, never the worker.",
            "Step 5: Stop questioning once answers become boring."
          ]
        },
        {
          title: "2. Middle 80%: Human Role & 4 Stop Conditions",
          bullets: [
            "Your 3 middle-80 duties: stay reachable to answer stop questions, approve only required gates (no blind clicking), and avoid steering harmless steps (enables running 3 tasks in parallel).",
            "4 Stop Conditions: (1) Intent changed (stop, fix spec, restart), (2) Inputs wrong (stop, fix inputs, restart), (3) Worker acts beyond authority (stop immediately and fix the PERMISSION, because words cannot block actions), (4) Behavior looks suspicious like fake bank-change replies (stop and treat as a security incident, not a quality issue)."
          ]
        },
        {
          title: "3. Final 10%: Strict 4-Step Review Order & Standing Rules",
          bullets: [
            "Strict review order: (1) Read flags first (cheapest catch), (2) Clear approval queue, (3) Spot-check ordinary work by risk (never drops to 0%) against cited source files, (4) Check the summary number last because earlier fixes change it.",
            "\"The same correction twice\" is a signal to diagnose the spec, data, or tools. Approval comes ONLY from a named human (never the worker) after fixes.",
            "Standing worker differences: review whole batches (no flags could mean perfection OR missed errors), and remember SILENCE IS NOT SUCCESS (check at 9 a.m. that scheduled runs actually fired)."
          ]
        },
        {
          title: "4. Three Scales, Three Diagnostics & Scheduled App Controls",
          bullets: [
            "Scale 2 (Worker's working life): spec + dry run (first 10%) -> months of runs (middle 80%) -> Owner's monthly KPI & evaluation review asking if tests still pass and whether to keep, change, or retire (final 10%).",
            "Scale 3 (Company governance): Brightline's 3-rule policy (prepare only, never release payments; one named owner; one official policy copy) -> all workers running -> external audit (requires saved run records).",
            "3 diagnostic questions in order when a result fails: (1) Did the spec say it? (No -> First 10 fix), (2) Did the worker act against the spec? (Yes -> Middle 80 / permissions fix), (3) Was the problem visible in the evidence? (Yes & unread -> Final 10 fix; Not visible -> Review contract / source fix).",
            "Scheduled task limits by vendor: Claude sets ONE mode per whole task on the Scheduled page (`Manually approve`, `Automatically approve`, `Skip all approvals`); ChatGPT asks by action type; Open-source (`OpenClaw`, `Omnara`) sets tool by tool. Note: Claude's conversation-created schedules don't expose the approval picker during chat, so verify on the Scheduled page afterward."
          ]
        }
      ],
      tables: [
        {
          title: "The Three Failures of 10-80-10",
          headers: ["Failure", "What It Looks Like", "Diagnostic Sign", "Fix"],
          rows: [
            ["Skipping the first 10", "One-line prompt with no scope, stop rule, or evidence", "Worker did what you said, not what you meant", "Write all 4 decisions + Review Contract; test plan before running"],
            ["Micromanaging the 80", "Approving harmless steps, feeding 1 row at a time, steering", "Result is right, yet took longer than doing it by hand (90 vs 75m)", "Move worry into first-10 stop rules and narrower authority"],
            ["Skipping the final 10", "Accepting \"Completed\" or forwarding unread", "Warning was right there in the output, and nobody saw it", "Read flags first, clear queue, spot-check by risk, human approves"]
          ]
        },
        {
          title: "Three Strengths of a Limit (Strongest to Weakest)",
          headers: ["Strength", "Mechanism", "Example"],
          rows: [
            ["1. Impossible (Strongest)", "Remove access / tool completely", "No banking connector exists, so worker can never initiate payment"],
            ["2. A person decides", "Product approval gate / queue", "Claude `Manually approve` or approval queue waiting for human yes"],
            ["3. Written and reviewed", "Instructions checked in final 10 + automated sum checks", "Stop rule for unexplained gaps; totals verified automatically"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: A Brief Widening Role Contract Authority",
          body: "A task brief can NARROW the authority written in the Role Contract (e.g., recommend only instead of draft), but it can NEVER widen it."
        },
        {
          title: "Trap: \"Completed\" Means Checked and Correct",
          body: "\"Completed\" means only that the run exited without crashing. Similarly, an empty morning flag queue can mean a missed/failed scheduled run rather than a quiet night (\"silence is not success\")."
        },
        {
          title: "Trap: Suspicious Behavior = Quality Error",
          body: "If a worker drafts a bank-detail change from an email, don't treat it as a minor formatting mistake. Stop immediately and treat it as a SECURITY problem."
        },
        {
          title: "Trap: Claude Scheduled Task Approval Setting",
          body: "Unlike ChatGPT (per action type) or OpenClaw/Omnara (per tool), Claude sets ONE approval mode for the whole scheduled task on the Scheduled page."
        }
      ]
    },
    mcqs: [
      {
        question: "In the 10-80-10 rhythm, who leads the middle 80 percent?",
        options: [
          "The human, who approves every tool call step by step",
          "The worker, which plans steps and executes within boundaries",
          "The AI vendor's support team monitoring live chats",
          "An external auditor reviewing each prompt"
        ],
        answer: 1,
        explanation:
          "Humans define the first 10% and verify the final 10%, while the worker executes the middle 80% on its own."
      },
      {
        question: "Which four decisions make up the first 10 percent before work begins?",
        options: [
          "Model, surface, effort, and runtime needs",
          "Prompt, memory, tools, and escalation contacts",
          "Intent, scope, authority, and the review contract",
          "Intent, step-by-step instructions, deadline, and sign-off"
        ],
        answer: 2,
        explanation:
          "Before work starts, you settle intent, scope, authority (permission, not ability), and the review contract."
      },
      {
        question: "A brief asks a worker to update a live payment register, even though the Role Contract says 'May draft changes only, never execute'. Which rule applies?",
        options: [
          "The newer brief overrides and widens the Role Contract",
          "A brief can narrow the Role Contract's limits, never widen them",
          "Both rules average into partial execution",
          "The model decides which rule feels safer"
        ],
        answer: 1,
        explanation:
          "The Role Contract sets the ceiling for every task; individual briefs operate inside or below that ceiling."
      },
      {
        question: "Maria spends 90 minutes approving every row of a task she could finish manually in 75 minutes. Which failure occurred, and what is the fix?",
        options: [
          "Skipped first 10; delete the Role Contract",
          "Micromanaged the middle 80; move her worries into first-10 stop rules and narrower authority",
          "Skipped final 10; switch to a larger model",
          "Hardware failure; run the task on two laptops"
        ],
        answer: 1,
        explanation:
          "Hovering over every harmless step destroys delegation's speed advantage; convert worries into clear stop rules and narrow authority upfront."
      },
      {
        question: "A task finishes with status 'Completed.' What does that tell you?",
        options: [
          "Every total reconciles against primary invoices",
          "The vendor verified all evidence",
          "Only that the run finished without crashing, not that the output is correct",
          "All review-contract checks passed automatically"
        ],
        answer: 2,
        explanation:
          "A finished run isn't a verified run; in Brightline's 4 p.m. run, Dave skipped reading the output of a 'Completed' run and missed a $270 flag."
      },
      {
        question: "What is the first 10 percent of a worker's whole working life (Scale 2)?",
        options: [
          "Its first scheduled live invoice batch",
          "The monthly KPI review by its owner",
          "Its specification (Role Contract, instructions, knowledge, tests) verified with a dry run before real work",
          "The AI vendor's quarterly model update"
        ],
        answer: 2,
        explanation:
          "At the worker-life scale, the first 10% is the full specification + dry run, the middle 80% is months of runs, and the final 10% is the owner's monthly review."
      },
      {
        question: "How is approval configured on Claude's scheduled tasks (verified Nov 2026)?",
        options: [
          "Separately for each tool via JSON config",
          "Only by an enterprise admin before every individual run",
          "One approval mode per whole task on the Scheduled page (Manually approve, Automatically approve, or Skip all)",
          "By specific action category (like ChatGPT)"
        ],
        answer: 2,
        explanation:
          "Claude applies one approval mode per scheduled task on the Scheduled page, whereas ChatGPT checks by kind of action and OpenClaw/Omnara configure tool by tool."
      }
    ]
  });
})();
