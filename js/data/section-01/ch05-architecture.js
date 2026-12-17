(function () {
  window.EXAM_GUIDE_DATA.chapters["01"].push({
    id: "ch05",
    number: 5,
    title: "The Architecture",
    sourceRange: "Files 040–054",
    hook: "The technical proof behind Claude and ChatGPT 2.0, security boundaries, and the business layer needed for production AI Workers.",
    phase1: {
      coreLesson:
        "The AI works inside a disposable cloud sandbox that gets cleared. Anything a business truly cares about (durable records, worker identity, enforced payment authority, and audit logs) must live outside that sandbox in systems you control.",
      plainSummary: [
        "Chapter 5 backs up Chapter 3's metaphors with direct system evidence from November 2026 inspections and vendor documentation. In a cloud session, requests flow through four layers in strict order: the UI, the backend, the harness, and finally the stateless model on inference servers.",
        "Both Anthropic and OpenAI converged on the exact same architecture because models forget everything between calls, browser tabs close, and running arbitrary code requires an isolated disposable sandbox (Firecracker microVMs for Claude, containers or VMs for Codex and ChatGPT Work).",
        "Calling these apps \"AI Worker platforms\" needs two corrections: first, the platform is a cloud service (the desktop app is just a window and local bridge); second, out of the box they are personal worker platforms. To run real business work like payments, you add an external business layer: an MCP server, a sign-in system (like Better Auth), and a real database (like Postgres)."
      ],
      realWorldAnchor:
        "In Brightline's production payment worker, the rule is: \"the sandbox does the work, the database keeps the record, and the connector decides what is allowed.\" If the VM vanishes on invoice 8, invoices 1–7 are already committed to Postgres; if the agent tries to pay without Dave's hash-bound approval in the database, the MCP connector rejects the call.",
      takeaways: [
        "Request order: UI -> Backend -> Harness -> Model (on inference servers, never inside the VM).",
        "Containment (VM sandbox + egress proxy) limits where code can reach; Authority (scopes, connector checks, DB approvals) decides what is allowed.",
        "Know the 6 Evidence Labels (`Observed`, `Reported by ChatGPT`, `Tool-documented`, `Vendor-documented`, `Inferred`, `Unknown`) and the 2 Prediction Labels (`Signaled` vs. `Assembling`).",
        "Three invariants never change: sandbox limits reach (grants no permission), lasting state lives outside the sandbox, and a person or system you control decides what happens."
      ]
    },
    phase2: {
      quickFacts: [
        { value: "4 Layers", label: "UI -> Backend -> Harness -> Model (strict request flow)" },
        { value: "Firecracker", label: "MicroVM technology used per Claude cloud session" },
        { value: "~5 min / 30d", label: "Cowork idle VM snapshot trigger / snapshot expiry" },
        { value: "500 / day", label: "Enforced cap on new Claude project threads per day" },
        { value: "100 / hr", label: "Cloud scheduled task run limit per account" },
        { value: "4 Runtimes", label: "Claude App, Claude Tag, Managed Agents, Agent SDK" }
      ],
      definitions: [
        {
          term: "Model (stateless inference service)",
          meaning:
            "Reads a context and returns text or a tool call. Stateless means it retains nothing between calls; inference means running the model to generate output."
        },
        {
          term: "Container vs. Virtual Machine (VM)",
          meaning:
            "A VM simulates a complete computer with its own OS (e.g., Firecracker microVM). A container is lighter and shares the host computer's operating system."
        },
        {
          term: "Snapshot",
          meaning:
            "A saved disk image of a VM at one moment. Setup scripts finish within ~5 minutes to cache a snapshot (rebuilt on script/host edits or after ~7 days)."
        },
        {
          term: "Compaction vs. Prompt caching",
          meaning:
            "Compaction summarizes older conversation turns so context stays within limits. Prompt caching only speeds up reprocessing repeated context; it is NOT memory."
        },
        {
          term: "Egress proxy",
          meaning:
            "Gatekeeper filtering all outbound network traffic from a sandbox against an allowlist and injecting network secrets after requests exit the VM."
        },
        {
          term: "Containment vs. Authority boundary",
          meaning:
            "Containment (the VM) limits where an agent runs and what it can reach. Authority (scopes, approvals, connector checks) decides whether an action is permitted."
        },
        {
          term: "Authoritative state, Transaction, Unique constraint, Payment intent",
          meaning:
            "Authoritative state = single source of truth in your DB. Transaction = group of writes succeeding/failing together. Unique constraint = DB lock blocking duplicates (one payment-intent ID per approved invoice)."
        },
        {
          term: "Runtime vs. Business layer",
          meaning:
            "Runtime = harness packaged with its sandbox (Claude App, Claude Tag, Managed Agents, Agent SDK; ChatGPT Work, Codex). Business layer = what you add around it: identity, durable records, enforced authority, and audit."
        }
      ],
      concepts: [
        {
          title: "1. Request Flow, Harness Placement & Observed Evidence",
          bullets: [
            "4-layer order: UI -> Backend (auth, routing, chat storage) -> Harness (agent loop + context building + tool execution) -> Model (inference servers).",
            "Harness placement difference: in Panaversity's Nov 23, 2026 inspection, a `claude.ai` chat ran the harness on Anthropic's servers while the Firecracker microVM held only a tool server (`claude mcp serve`) and NO chat copy (a new VM even swapped in 44s later). In a Claude Code cloud session, Claude Code ran the full loop inside the VM and kept a local transcript.",
            "Unified Claude (`Cowork` + Chat): Anthropic's service decides automatically when a chat turn needs a VM and gives it up when done (the user doesn't trigger it, and the model cannot start it on its own).",
            "7 reasons both vendors chose this design: agents need tools/isolated computers; models are stateless and context-limited; server harnesses outlive closed browser tabs; one shared harness is cheaper; coding agents (Claude Code / Codex) proved the loop+sandbox pattern; cheap VMs isolate leaks; safety controls (tokens, proxies) must sit outside the sandbox."
          ]
        },
        {
          title: "2. Sandbox Lifecycle, Desktop VMs & Cloud Environments",
          bullets: [
            "Idle VM rules: Claude Code cloud sessions pause after a few minutes idle and are later reclaimed. Cloud Cowork / unified chats snapshot & encrypt after ~5 minutes idle, spin up a fresh VM on resume, and expire snapshots 30 days after session creation (cannot be exported).",
            "`hello_vm.py` proof: when a session interrupted and resumed, the file returned only as a read-only conversation copy, proving the workspace had been replaced and installed packages/processes lost.",
            "Desktop workspace VM (`Stage` / `Commit`): runs a signed local Linux VM (Apple Virtualization / Hyper-V) for local sessions on Team/Enterprise. Has no shared disk with the cloud VM; files cross only via `Stage` (desktop -> cloud) and `Commit` (cloud -> desktop). Local sessions share this single desktop VM.",
            "Cloud environment network levels: `None`, `Limited` (default: package registries, GitHub, cloud SDKs), `Full`. Four paths bypass the allowlist at every level: GitHub proxy, enabled MCP connectors, hosts on network secrets, and the Anthropic API.",
            "Environment variables vs. Network secrets: env vars are readable by anyone sharing that environment (NOT private). Network secrets stay outside the VM and are attached by the proxy, though a tricked agent can still trigger requests to those hosts (so use read-only/narrow keys)."
          ]
        },
        {
          title: "3. Self-Hosted Runners, Scheduled Tasks & Projects",
          bullets: [
            "Self-hosted environments (beta, Team & Enterprise, off by default): a runner on your servers pulls sessions outbound (Anthropic never connects inbound). Repos, builds, and secrets stay on your hosts, while prompts/responses/control plane still go to Anthropic. Signed session tokens identify session/environment, not a narrow worker identity.",
            "Scheduled task states: standalone runs get NO prior chat history and NO prior VM files/packages; they only keep external state they read, their task definition, and (for project tasks) project instructions/memory. Triggers are NEVER approvals.",
            "Projects architecture: coordinator (no connectors) + cloud threads on own repo branches. Up to 16,000-character Project instructions, `MEMORY.md` index (skipped by local threads), and an enforced limit of 500 new threads/day. Not available on Amazon Bedrock, Google Cloud Agent Platform, or Microsoft Foundry.",
            "Inter-session messaging: Claude Code sessions can send plain-text messages to one another, but a message \"can't approve anything.\""
          ]
        },
        {
          title: "4. Security Boundaries & Brightline's Business Layer",
          bullets: [
            "5 built-in controls: egress proxy allowlist, short-lived VM tokens (no connector tokens inside VM), desktop folder permissions (read-only / read-write no delete / with delete), desktop network modes (Anthropic warns these \"aren't a security boundary\"), and approvals (auto-mode uses a classifier model and blocks if it fails).",
            "4 residual risks isolation alone can't fix: prompt injection, secrets left in workspace, broad local folders, and VM escape bugs (design for compromise).",
            "Reference business stack: MCP server (business rules) + Better Auth (OAuth sign-in) + Postgres on Neon (durable records).",
            "Brightline's 4-party identity model: (1) Worker identity (can `record_status` and `propose_payment`, NEVER approve or execute its own proposals), (2) Human approver (signs in via Better Auth; approval bound by hash to payee, bank account, amount, currency, version, and expiry), (3) Human sponsor (owns scopes/monitoring, separated from approving payments), (4) Organization/tenant (isolates all data).",
            "Why Claude Sheets isn't a system of record: it lacks atomic transactions, concurrency control, and crash recovery. Keep it strictly as a display layer."
          ]
        },
        {
          title: "5. ChatGPT/Codex, Platform Corrections & What Comes Next",
          bullets: [
            "Codex & Work Cloud: `Codex core` runs inside `App Server`. `Codex Web` runs inside a container; `ChatGPT Work` cloud uses the Codex task-execution harness in VM-backed sandboxes (may reuse across tasks). Locally, Codex uses Seatbelt (macOS), bubblewrap (Linux/WSL2), or Windows native sandbox.",
            "2 corrections to calling them \"AI Worker platforms\": (1) they are cloud platforms with the desktop app as a window, and (2) as shipped they are personal worker platforms (Claude Tag and ChatGPT Team Tasks begin bridging to org service accounts).",
            "4 Claude runtimes by control level: Claude App (personal/prototypes) -> Claude Tag (Slack channel service accounts; caution: connector credential is shared across channel users) -> Managed Agents API (hosted harness + event history) -> Agent SDK (you run harness, logging, and compliance).",
            "Predictions: `Signaled` (vendor docs point there: team projects, business event triggers, worker identities) vs. `Assembling` (pieces exist: platform approval queues, worker templates, replay testing, legacy UI cloud desks, message-coordinating workers where messages carry information, never authority)."
          ]
        }
      ],
      tables: [
        {
          title: "The 6 Evidence Labels (Chapter 5 Method)",
          headers: ["Label", "Exact Meaning"],
          rows: [
            ["Observed", "Seen directly in the examined Claude sessions (commands, running processes, behavior)"],
            ["Reported by ChatGPT", "Returned by ChatGPT running commands in its own tools at Panaversity's request (raw output unreviewed)"],
            ["Tool-documented", "Described inside in-session tool specs, not directly observed running"],
            ["Vendor-documented", "Stated in Anthropic's or OpenAI's public documentation"],
            ["Inferred", "Panaversity's engineering conclusion from observations/docs; not stated by vendor"],
            ["Unknown", "Neither visible inside a session nor documented publicly"]
          ]
        },
        {
          title: "Scheduled Tasks: Cloud vs. Desktop vs. `/loop`",
          headers: ["Feature", "Cloud Task", "Desktop (Local) Task", "`/loop`"],
          rows: [
            ["Where it runs", "Vendor cloud or self-hosted runner (PC can be off)", "Your computer (awake + desktop app open)", "Inside an already-open local Claude Code session"],
            ["Session continuity", "New session per run + cached setup script", "Fresh local session each run", "Reuses the SAME open session and workspace"],
            ["Min interval", "1 hour (max 100 runs/hr/account)", "1 hour in UI form (1 min if Claude sets it)", "1 minute"],
            ["Permissions", "Auto mode by default (classifier model)", "Per-task mode (`requiresUserInteraction` asks every call)", "Inherits open session's permissions"]
          ]
        },
        {
          title: "Choosing Where to Run Work (Quick Exam Picker)",
          headers: ["Need", "Use This"],
          rows: [
            ["24/7 bot, service, or database", "Your own server or managed service (NOT `/loop` or cloud chat)"],
            ["Recurring job while laptop is off", "Cloud scheduled task (put software installs in cached setup script)"],
            ["Stream of related tasks outlasting one session", "Claude Project (coordinator + cloud threads; commit/push WIP)"],
            ["Keep repos, builds & secrets inside company network", "Self-hosted environment (Team/Enterprise beta)"],
            ["Shared team worker inside Slack", "Claude Tag (service accounts; still add external DB/approval checks)"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: Where to Put Software Installs for Cloud Scheduled Tasks",
          body: "Don't install packages manually in the creating chat or hope the VM remembers them. Put installs in the cloud environment's cached setup script so every fresh VM starts from the snapshot."
        },
        {
          title: "Trap: `Inferred` vs. `Vendor-documented`",
          body: "`Inferred` means Panaversity concluded it from tests and docs, NOT that the vendor stated it. Similarly, `Signaled` means vendor docs already point toward a future feature, whereas `Assembling` means the parts exist without a vendor commitment."
        },
        {
          title: "Trap: Environment Variables vs. Network Secrets",
          body: "Environment variables in a cloud environment are readable by anyone sharing that environment. Network secrets stay outside the VM and are injected by the proxy."
        },
        {
          title: "Trap: Inter-Session Messages & Scheduled Triggers as Approval",
          body: "Neither a scheduled trigger nor a message from another Claude Code session can grant approval. Messages carry information, never authority."
        },
        {
          title: "Trap: Payment Key as a Network Secret",
          body: "Never store Brightline's payment-execution API key as a network secret in the reconciliation environment, because a tricked session could hit the payment API directly. Keep the payment key inside the MCP connector, which checks the Postgres approval hash first."
        }
      ]
    },
    mcqs: [
      {
        question: "In Chapter 5, what does the evidence label `Inferred` mean?",
        options: [
          "Seen directly in command output inside a live Claude session",
          "Stated verbatim in Anthropic's or OpenAI's official docs",
          "Panaversity's conclusion drawn from observations and docs, not stated by the vendor",
          "Neither visible in a session nor documented anywhere"
        ],
        answer: 2,
        explanation:
          "Observed = seen directly; Vendor-documented = stated by vendor; Inferred = conclusion not explicitly stated by the vendor; Unknown = neither visible nor documented."
      },
      {
        question: "What path does a request follow in a cloud Claude session?",
        options: [
          "UI -> Model -> Sandbox -> Backend",
          "UI -> Backend -> Harness -> Model (on inference servers)",
          "VM -> UI -> Harness -> Backend",
          "Backend -> Desktop App -> Model -> UI"
        ],
        answer: 1,
        explanation:
          "Requests move through four layers in order: UI, backend, harness, and the stateless model running on inference servers."
      },
      {
        question: "In the November 23 `claude.ai` chat inspection, what was Claude Code doing inside the Firecracker microVM?",
        options: [
          "Running the AI model weights locally",
          "Storing the authoritative copy of the user's conversation",
          "Acting as a tool server (`claude mcp serve`) executing tool calls sent by the server-side harness",
          "Rendering the browser UI"
        ],
        answer: 2,
        explanation:
          "In the chat session, the harness lived on Anthropic's servers and sent tool requests to Claude Code running as a tool server inside the VM."
      },
      {
        question: "For a standalone cloud scheduled task, where should software installs go so every future run has them?",
        options: [
          "Inside the chat that originally created the task",
          "Installed once in a random VM before closing the laptop",
          "Inside the model's long-term memory",
          "In the cloud environment's cached setup script"
        ],
        answer: 3,
        explanation:
          "Each standalone scheduled run gets a fresh VM with zero prior VM state, starting from the environment's cached setup script snapshot."
      },
      {
        question: "You need an automated service or bot running continuously 24 hours a day. Which option should you choose?",
        options: [
          "An open cloud chat tab",
          "`/loop` inside a local Claude Code window",
          "Your own server or a managed hosting service",
          "A cloud scheduled task running every minute"
        ],
        answer: 2,
        explanation:
          "Cloud chats reclaim when idle, `/loop` depends on an open local session, and cloud scheduled tasks have a 1-hour minimum interval. Always-on services belong on your own server or managed host."
      },
      {
        question: "What is the exact distinction between a containment boundary and an authority boundary?",
        options: [
          "They are two names for the same VM firewall",
          "Containment limits what a workspace can reach; authority decides whether an action is allowed",
          "Authority runs inside the VM, while containment lives in Postgres",
          "Containment applies only on Windows, while authority applies on macOS"
        ],
        answer: 1,
        explanation:
          "Containment (sandbox + egress allowlist) restricts reach. Authority (scopes, approvals, connector checks) enforces permission to act."
      },
      {
        question: "In Brightline's business worker architecture, the VM disappears while invoice 8 of 15 is in progress. What is lost?",
        options: [
          "All 7 previously completed invoice decisions",
          "Only the unfinished work on invoice 8",
          "All human approval records in Postgres",
          "The entire payment-intent table"
        ],
        answer: 1,
        explanation:
          "Invoices 1–7 were persisted to the database via the MCP connector as each finished, so only the uncommitted in-flight work on invoice 8 is lost."
      },
      {
        question: "What does OpenAI document about ChatGPT Work's cloud tasks?",
        options: [
          "They run directly on the user's browser DOM with no harness",
          "Work Cloud uses the Codex task-execution harness",
          "Every Work task runs inside a single shared user container",
          "Work tasks only run locally on macOS"
        ],
        answer: 1,
        explanation:
          "OpenAI's security documentation explicitly states that Work Cloud uses the Codex task-execution harness in VM-backed sandboxes."
      },
      {
        question: "In the four-party business identity model, what rule does the MCP server enforce on the worker identity?",
        options: [
          "The worker can approve its own payment proposals if its confidence is 9.5/10",
          "The worker can propose actions, but can never approve or execute its own proposals",
          "The worker uses the human approver's Better Auth cookie",
          "The worker can read across all tenant databases by default"
        ],
        answer: 1,
        explanation:
          "Separation of duties: the worker identity proposes (`propose_payment`), a named human approver signs off on a separate page, and the connector checks that approval before `execute_payment`."
      },
      {
        question: "In \"What comes next,\" what does the label `Signaled` tell you about a prediction?",
        options: [
          "It is pure speculation with no platform clues",
          "The vendor announced an exact public launch date",
          "The vendor's own documentation or beta products already point in that direction",
          "Panaversity built and tested it in a live November session"
        ],
        answer: 2,
        explanation:
          "`Signaled` means vendor docs or betas already point that way; `Assembling` means the technical pieces exist without vendor statements."
      }
    ]
  });
})();
