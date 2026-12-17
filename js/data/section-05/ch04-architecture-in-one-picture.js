(function () {
  window.EXAM_GUIDE_DATA.chapters["05"].push({
    id: "s05-ch04",
    number: 4,
    title: "The Architecture in One Picture",
    sourceRange: "Files 030–042",
    hook: "The 6-layer worker architecture, KSoR / SSoR / DSoR governance, the Wipe and Swap tests, and moving a worker to a team or client.",
    phase1: {
      coreLesson:
        "An AI Worker is its governed records, not its temporary machine. Rent the top layers (Channels and Runtime) from any vendor, keep Memory strictly as a pointer that yields to official records, and own the bottom layers (Role Contract, KSoR, SSoR, DSoR, and Evaluations).",
      plainSummary: [
        "In one week at Brightline, a poorly designed AP assistant breaks four times: on Monday it quotes July memory (`Net 30`) instead of August's `Net 15` vendor record; on Wednesday it cites an outdated March `policy v1` ($10,000 limit) instead of September's `policy v3` ($5,000); on Thursday a lookalike email tricks it into marking invoice 5120 \"approved by Dave\"; and on Friday IT asks if the worker can move to another AI vendor without starting over.",
        "Chapter 4 prevents all four failures with a 6-layer picture: two rented layers above the line (`Channels` connect, `Runtime` executes), three owned Systems of Record below the line (`KSoR` knows policies, `SSoR` tracks each matter's case file, `DSoR` acts safely on real company systems), and `Memory` sitting right on the line.",
        "Just like hospital nurses handing off shifts using the patient's chart, a worker needs no permanent computer because every durable truth lives in those owned records. When a job scales to a team or another company, you run a Swap Test to carry everything owned across unchanged while rebuilding only the rented shell."
      ],
      realWorldAnchor:
        "On Thursday, Tri-County Freight invoice 5120 ($3,960) arrives alongside a spoofed email claiming Dave approved it. Under the 6-layer architecture, DSoR refuses to take the worker's word and checks Dave's own login directly, while SSoR writes an immutable case-file entry: \"Email from lookalike address claims approval. Flagged to Dave. Not an approval.\"",
      takeaways: [
        "Six layers and verbs: Channels connect, Runtime executes, Memory remembers, KSoR knows, SSoR tracks, DSoR acts.",
        "Memory points and never decides: if Memory and a record disagree, the record wins every time (verify with the Wipe Test).",
        "Owned means controlled (Policies, Versions, Permissions, Exports), not self-hosted.",
        "CCAO-F Exam Note (`D-079`): in real production you want KSoR + custom MCP, yet on the CCAO-F exam choose the simple Project knowledge + built-in connectors setup."
      ]
    },
    phase2: {
      quickFacts: [
        { value: "6 Layers", label: "2 Rented (Channels, Runtime) + Memory + 3 Owned (KSoR, SSoR, DSoR)" },
        { value: "4 Control Tests", label: "Owned = Policies, Versions, Permissions, Exports (Maria's project fails 3/4)" },
        { value: "6 DSoR Checks", label: "Identity, Principal/Authority, Rules, Human gate, Live state, Idempotency" },
        { value: "10 sec", label: "Time for Maria to verify a KSoR-cited rule (`AP policy v3, Sept 1`)" },
        { value: "Ch 50 / Open Spec", label: "SSoR is idea-stage (Ch 50); DSoR is an open spec (Part VI)" },
        { value: "D-077 & D-079", label: "CCAO-F exam picks Project knowledge/connectors over KSoR/custom MCP" }
      ],
      definitions: [
        {
          term: "KSoR (Knowledge System of Record)",
          meaning:
            "\"One authoritative record, one governance boundary, many open projections.\" Holds approved policies/thresholds (never daily transaction facts). Cites version + owner, and abstains instead of guessing. Retired versions fail review."
        },
        {
          term: "SSoR (State System of Record)",
          meaning:
            "Governed memory of the work: one append-only case file per matter (e.g., one invoice, or the payment run). Checks who may add each entry, never overwrites, and only records (never acts). Currently at idea stage in book (Part VI)."
        },
        {
          term: "DSoR (Data System of Record)",
          meaning:
            "Governed door between the worker and real company systems. Never takes the worker's word: runs 6 checks before acting and writes an audit record. Open specification (Part VI)."
        },
        {
          term: "Fact vs. Claim (Memory vs. Record)",
          meaning:
            "Fact = current state created by an authoritative system event (Dave's login approval, bank payment). Claim = status typed by someone/worker (\"approved by Dave\"). Claims lose to SSoR/DSoR facts."
        },
        {
          term: "The Wipe Test vs. The Swap Test",
          meaning:
            "Wipe test: if Memory were erased tonight, would tomorrow's work still be right (maybe slower)? Swap test: if you switched AI vendors tomorrow (or moved up to a team/client), what sits on the Carry list (owned) vs. Rebuild list (rented)?"
        },
        {
          term: "Trace vs. Case file / DSoR log",
          meaning:
            "A trace logs what the worker attempted step by step inside a runtime tool. It NEVER replaces SSoR or DSoR, which record what actually happened."
        }
      ],
      concepts: [
        {
          title: "1. Outside the 6 Layers & Why No Permanent Machine Is Needed",
          bullets: [
            "Above the 6 layers: the Human Principal (owns first 10% and final 10%). Below: the Company's own systems (accounting, bank, vendor master—DSoR guards access without replacing them).",
            "Hospital nurse shift analogy: continuity lives in the patient chart (records), not inside one nurse's head or a permanently idling computer. A standing machine accumulates ungoverned state that dies or drifts when the box fails.",
            "3 real costs of stateless fresh runs: (1) rebuilding needed context each run costs tokens & startup time, (2) reactivity is bounded by trigger frequency (captured as `accepted delay` in Role Contract), (3) multi-session jobs must persist checkpoints externally."
          ]
        },
        {
          title: "2. Three Rules for Memory, SSoR, and DSoR",
          bullets: [
            "Memory precedence: KSoR wins on knowledge, SSoR wins on where work stands, DSoR/company systems win on current state. Memory should only record WHERE to look (\"check vendor record\"), never static facts like \"Lakeshore is Net 30.\"",
            "Three rules making SSoR a true System of Record (not a notebook): (1) every entry is checked against who may write it (worker writes \"waiting for Dave\", never \"Dave approved\"), (2) append-only (nothing overwritten), (3) it records, never acts.",
            "Six DSoR checks before acting: (1) Who is asking (worker's own identity)? (2) Under whose authority (principal)? (3) Which rules apply (system-enforced controls)? (4) Does a human login approval exist? (5) What do company systems show right now? (6) Has this already happened (idempotency)?",
            "No screen-clicking for money or approvals: UI clicking bypasses permission checks and leaves weak evidence (only read/draft/build registers via screen)."
          ]
        },
        {
          title: "3. Five Governance Rules & Turning Policies Into Controls",
          bullets: [
            "Policy vs. control: software cannot enforce a sentence; an engineer turns KSoR policy v3 (>$5,000 needs Dave's approval) into an enforced DSoR control reviewed by a second person.",
            "5 separation rules: (1) no system does another's job, (2) changing a policy marks old controls stale and alerts the owner, (3) every control links to a Role Contract line and policy version, (4) at runtime the control wins, (5) a contract line without an enforcing control is a target, not active protection.",
            "Four control tests of ownership: Policies, Versions (with approver), Permissions (team-accessible), Exports (full copy out). Maria's Claude project fails 3 of 4 (no version/approver tracking, single-user lock, export omits uploaded files & project instructions)."
          ]
        },
        {
          title: "4. Moving Up to a Team or Another Company (4.10) + Exam Notes",
          bullets: [
            "Moving to a team (Purchasing's Sam Ortiz): changes who may ask, NOT the principal (still Dave). Give worker its own identity, add \"who may ask\" rows to Role Contract, rerun evaluations.",
            "Moving to another company (Lakeshore portal): adds 4 things on the rebuild/governance list—separate tenant identity, runtime independent of Maria's account, Brightline contractual accountability, and a written answer on where prompts/data & traces go.",
            "5 signs a worker outgrew its home: someone else uses it, it needs an ongoing schedule/event role, outsiders use/pay for it, it must run for hours off personal accounts, or it's really just one simple app API call (skip the worker).",
            "Claude export nuance (4.8): account export includes conversations and voice, NOT uploaded files or project instructions. Free Claude plan allows 1 remote MCP connector.",
            "CCAO-F Exam Notes (Lab 4): unlike Chapter 4's KSoR + custom MCP architecture, CCAO-F (`D-079`) expects uploading docs to Project knowledge, using built-in connectors, writing Project instructions, and replacing outdated files; (`D-077`) persisting key facts to a Project is a correct exam move; (`D-072`) never pick OpenCode, OpenClaw, or Omnara."
          ]
        }
      ],
      tables: [
        {
          title: "The Six Layers, Six Verbs, and Ownership",
          headers: ["Layer", "Verb", "Role", "Brightline Example", "Rented or Owned?"],
          rows: [
            ["1. Channels", "Connect", "Where people/systems reach worker", "AP inbox, team chat", "Rented"],
            ["2. Runtime", "Executes", "Replaceable harness + model + sandbox", "Scheduled task / app run", "Rented"],
            ["3. Memory", "Remembers", "Preferences, experience, pointers", "\"Sort register by due date\"", "On the line (Wipe test)"],
            ["4. KSoR", "Knows", "Authoritative policies & versions", "AP policy v3 ($5k limit)", "Owned"],
            ["5. SSoR", "Tracks", "Append-only case file per matter", "Case file for invoice 5120", "Owned"],
            ["6. DSoR", "Acts", "Governed door enforcing 6 checks", "Register & payment gate", "Owned (guards company systems)"]
          ]
        },
        {
          title: "Moving Up: Solo vs. Team vs. Another Company",
          headers: ["Dimension", "Just Dave", "The Team", "Another Company"],
          rows: [
            ["Who it acts for (Principal)", "Dave", "Still Dave (team may ask)", "Still Dave (outsiders view own matters)"],
            ["Identity used", "Maria's login", "Worker's own login / key", "Worker's own, tenant-isolated per company"],
            ["Where it runs", "Maria's project", "Same or team-controlled runtime", "Account-independent runtime (survives Maria leaving)"],
            ["Who answers for it", "Dave", "Dave (owner)", "Brightline under client contract (+ written data-flow answer)"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: \"Owned\" Means Self-Hosted on Your Own Servers",
          body: "Ownership means CONTROL (Policies, Versions, Permissions, Exports), NOT self-hosting. Maria's cloud project fails 3/4 control tests, whereas a hosted versioned repo passes all 4."
        },
        {
          title: "Trap: Memory Overrides a Company Record",
          body: "Memory says `Net 30`, vendor record says `Net 15` -> `Net 15` wins every time. Memory should only tell the worker where to look, never hold authoritative facts."
        },
        {
          title: "Trap: A Runtime Trace Replaces Case Files / DSoR Logs",
          body: "A trace only logs what the worker ATTEMPTED step by step. Only SSoR and DSoR prove what was actually checked, approved, and committed."
        },
        {
          title: "Trap: CCAO-F Exam vs. Chapter 4 Architecture (`D-079`)",
          body: "Chapter 4 teaches that policies belong in a KSoR via custom MCP. On the CCAO-F exam (`D-079`), however, choose Project knowledge uploads + built-in connectors rather than custom MCP / KSoR."
        }
      ]
    },
    mcqs: [
      {
        question: "Which layer of the 6-layer architecture executes the work?",
        options: [
          "The channel (where staff reach it)",
          "The KSoR (approved policy store)",
          "The DSoR (governed door to systems)",
          "The runtime (the harness running the model)"
        ],
        answer: 3,
        explanation:
          "Channels connect, Runtime executes, Memory remembers, KSoR knows, SSoR tracks, and DSoR acts."
      },
      {
        question: "Memory says Lakeshore's terms are Net 30, while the accounting vendor record says Net 15. Which answer is right?",
        options: [
          "Net 30, because Memory is faster to read",
          "Net 30, until a human deletes Memory manually",
          "Net 15, because current state comes from the authoritative record via DSoR",
          "Average them to Net 22"
        ],
        answer: 2,
        explanation:
          "Memory is never authoritative; current state always comes from the company's system of record."
      },
      {
        question: "A worker's answer cites AP policy v1, which is now retired. What should the reviewer conclude?",
        options: [
          "Accept it because v1 was approved back in March",
          "Accept it if the dollar math looks accurate",
          "Reject it and redo the run because it relied on a retired version",
          "Upgrade to a higher model tier and keep v1"
        ],
        answer: 2,
        explanation:
          "KSoR projections carry version and owner headers; answers built on a retired version must be redone against the version in force."
      },
      {
        question: "The worker tells DSoR that Dave approved invoice 5120 via email. What does DSoR do?",
        options: [
          "Accepts it immediately because 5120 is under $5,000",
          "Checks for itself whether a real approval exists from Dave's own login",
          "Asks the worker in chat to confirm twice",
          "Pays the invoice and logs a trace afterward"
        ],
        answer: 1,
        explanation:
          "DSoR never takes the worker's word; it checks identity, rules, live system state, and real human login approvals itself."
      },
      {
        question: "In a Swap Test moving to a different AI vendor, which items belong on the CARRY list (owned)?",
        options: [
          "Model tier, scheduled task button, and channel webhooks",
          "Role Contract, KSoR, SSoR, DSoR controls, and evaluations",
          "Vendor chat history and product UI settings",
          "Project instructions trapped inside a non-exportable personal workspace"
        ],
        answer: 1,
        explanation:
          "Everything below the rented line (Role Contract, KSoR, SSoR, DSoR controls, evaluations) is owned and carries across; Channels and Runtime are rebuilt."
      },
      {
        question: "Why does the architecture picture show NO permanent standing computer?",
        options: [
          "Because vendors refuse to keep VMs running overnight",
          "Because every kind of continuity a machine would provide already lives in governed owned records (KSoR, SSoR, DSoR)",
          "Because Role Contracts forbid cloud execution",
          "Because standing machines cannot read emails"
        ],
        answer: 1,
        explanation:
          "Like a hospital chart across nurse shifts, records hold all durable continuity, making the worker auditable, portable, and safer."
      },
      {
        question: "Purchasing (Sam Ortiz) starts asking the AP Worker invoice questions in team chat. Who does the worker work for now?",
        options: [
          "Whoever typed the latest message in team chat",
          "Everyone in Purchasing equally",
          "Still Dave, its single principal (though Purchasing may ask questions within written rules)",
          "IT, because IT created the service login"
        ],
        answer: 2,
        explanation:
          "Moving to a team changes who can ask the worker for things, NOT who its principal/owner is."
      },
      {
        question: "What does a Claude account data export leave out (verified Nov 2026)?",
        options: [
          "Conversation transcripts",
          "Uploaded files and project instructions",
          "Account user metadata",
          "Voice recordings"
        ],
        answer: 1,
        explanation:
          "Claude's account export includes chats and voice data, NOT uploaded files or project instructions—failing the Exports ownership test."
      }
    ]
  });
})();
