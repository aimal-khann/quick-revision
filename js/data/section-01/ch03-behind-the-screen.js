(function () {
  window.EXAM_GUIDE_DATA.chapters["01"].push({
    id: "ch03",
    number: 3,
    title: "Behind the Screen",
    sourceRange: "Files 018–029",
    hook: "The five-part team running behind your chat window, why the borrowed desk clears, and what keeps real actions safe.",
    phase1: {
      coreLesson:
        "The AI model is a smart consultant with zero memory between phone calls. A separate program called the harness keeps the notes and runs tools on a temporary borrowed desk, so anything important (records, approvals, and saved files) must live outside that desk.",
      plainSummary: [
        "When you send a job to Claude or ChatGPT, you aren't talking to one giant brain that remembers everything and edits your computer directly. Five distinct pieces cooperate behind the window: the model (consultant with no memory), the harness (the organizer keeping notes), the sandbox (a borrowed desk), the backend (your account's filing cabinet), and connectors (keys held at reception).",
        "Because the borrowed desk is rented for one job at a time, the AI company clears it when a session sits idle for too long. Your chat history, memory, and connectors survive in your account, while any unsaved file sitting only on that desk disappears.",
        "This setup also explains security. A prompt injection is a fake note slipped into an email or web page to trick the organizer. Locking the desk inside a private office helps, yet true safety requires a second signature checked by the real system (like the bank or payment tool) before money moves."
      ],
      realWorldAnchor:
        "If Brightline's borrowed desk crashes while checking invoice 8 of 15, the worker shouldn't start over at invoice 1 or trust the model's memory. Saving each decision to an off-desk progress list lets a fresh desk resume at invoice 8, while single-use payment tickets stop double payments.",
      takeaways: [
        "Memorize the 5-part Team Picture: Model = consultant, Harness = organizer, Sandbox = borrowed desk, Backend = filing cabinet, Connectors = keys at reception.",
        "Scheduled tasks act like a stranger sitting down at a fresh desk: they remember nothing unless saved in lasting storage.",
        "Safe AI Workers need both a locked office (sandbox + allowlist + reception keys) AND a second signature (external approval).",
        "To move from personal helper to business AI Worker, a company must add 4 things: own identity, lasting record, enforced approvals, and monitoring."
      ]
    },
    phase2: {
      quickFacts: [
        { value: "5 Roles", label: "Model, Harness, Sandbox, Backend, Connectors" },
        { value: "6 Steps", label: "Message lifecycle from UI send to final reply" },
        { value: "4 Additions", label: "Own identity, lasting record, enforced approvals, monitoring" },
        { value: "Claude Code", label: "Anthropic's harness for long hands-on work" },
        { value: "Codex", label: "OpenAI's harness for Work Cloud & coding" },
        { value: "1 Owner", label: "Claude Projects belong to one person (cannot share)" }
      ],
      definitions: [
        {
          term: "Model (brilliant consultant)",
          meaning:
            "Runs on the AI company's inference servers (never on the borrowed desk). Gives strong answers, then forgets everything after each call."
        },
        {
          term: "Harness (the organizer)",
          meaning:
            "Program that runs the job step by step: briefs the consultant with notes, executes tool calls on the desk, and repeats until finished. Examples: Claude Code and Codex."
        },
        {
          term: "Sandbox (borrowed desk)",
          meaning:
            "Isolated virtual machine where hands-on work (running Python, reading files) happens. Reclaimed after long idle gaps."
        },
        {
          term: "Backend (filing cabinet)",
          meaning:
            "Company servers holding your account's conversation copy so you can resume on another device tomorrow."
        },
        {
          term: "Connectors (keys at reception)",
          meaning:
            "Links to external apps like email or calendars. Connector tokens stay at reception (server side) and never enter the sandbox."
        },
        {
          term: "Prompt injection",
          meaning:
            "Hidden instructions planted inside a web page, file, or email (like a fake note slipped to the organizer) trying to hijack the AI."
        },
        {
          term: "Approval (second signature)",
          meaning:
            "A person saying yes before an irreversible action (paying, sending, deleting), enforced by the system that performs the action."
        },
        {
          term: "Network secret",
          meaning:
            "An API key stored once in cloud environment settings. Anthropic's outbound proxy attaches it after a request leaves the VM, keeping the key off the desk."
        }
      ],
      concepts: [
        {
          title: "1. What Happens When You Send a Message (6 Steps)",
          bullets: [
            "1. You type a request; the app sends it to the backend, which saves it in your conversation first.",
            "2. The backend hands the request to the harness (organizer). In a claude.ai chat, the harness runs on Anthropic's servers and sends tools to the desk; in a Claude Code cloud session, the harness sits inside the desk itself.",
            "3. The harness sends the conversation (summarizing older turns if needed) to the model on AI servers, which replies with a plan (such as running Python code).",
            "4. The harness runs the tool on the borrowed desk and collects the output or error.",
            "5. Because the model forgot the previous call, the harness calls the model again with the request, earlier steps, and the new output.",
            "6. Steps 3–5 repeat until the model returns the final answer and file."
          ]
        },
        {
          title: "2. Why the Borrowed Desk Clears & What Survives",
          bullets: [
            "Why clear it: two main reasons are cost (idle VMs waste servers and power) and safety (starting clean prevents leftovers from leaking into later work).",
            "Short vs. long break (Claude Code cloud): short breaks pause the VM with files kept; longer breaks reclaim it so reopening gives a fresh VM (conversation returns, running background tasks are lost).",
            "ChatGPT Work difference: Work may reuse the same desk across tasks or replace it while keeping saved work.",
            "What survives: conversation history (backend), account Memory, and connected apps live in your account, not on the desk. Important outputs must leave via download, zip, Google Drive, or GitHub.",
            "Local desktop VM scratch drawer: on plans with a local VM, edits in your connected folders stay, while its separate scratch drawer outside your folders clears when the session ends."
          ]
        },
        {
          title: "3. Scheduled Tasks: A Stranger at a New Desk",
          bullets: [
            "Cloud task vs. Desktop task: cloud tasks run on vendor servers even with your laptop off; desktop tasks run on your machine and need your computer awake with the desktop app open.",
            "Memory reset: each standalone run opens a fresh session with zero memory of the chat that created it or last week's run (inside a Project, runs become project threads).",
            "Three rules for scheduled tasks: (1) write instructions a stranger could follow, including exact \"Done when\" criteria; (2) save outputs somewhere lasting like Drive; (3) restrict connectors to drafting (never pay or send), because cloud runs usually start in auto mode and connector/GitHub actions appear as you."
          ]
        },
        {
          title: "4. Brightline Payment Safeguards & Staying Safe",
          bullets: [
            "Crash recovery: write each invoice decision to an off-desk progress list immediately so a fresh VM picks up at invoice 8 instead of restarting at 1.",
            "Double-payment guard: issue one unique payment ticket per approved invoice; the payment system pays each ticket once and refuses duplicates even if the internet drops.",
            "Two-layer safety: Locked office (sandbox + outbound website allowlist + reception keys kept out of the VM) PLUS Second signature (human yes verified by the target system itself). Neither alone is enough.",
            "Two safe habits: never paste passwords/keys into chat (use connectors), and connect only the exact local folders a task needs."
          ]
        },
        {
          title: "5. Projects & Company Desk Setups (Keys, Buildings, Badges)",
          bullets: [
            "Projects as desks: coordinator (project conversation, no connectors) spawns one full borrowed desk per thread, backed by a shared binder (Project instructions + MEMORY.md) and shared shelf (Library tab). Local project threads on your PC load instructions, NOT project memory files.",
            "Words are not locks: typing \"never start more than two threads\" or \"never pay without my yes\" in coordinator chat saves preferences, not enforced rules.",
            "Network secrets (keys at reception): stored in cloud environment settings; proxy injects them outside the VM.",
            "Self-hosted environments (desk in your building): public beta on Team & Enterprise (off by default). Repos, builds, and secrets stay on company servers, while conversation prompts/results still pass to api.anthropic.com (Anthropic never connects inbound into your network).",
            "Claude Tag (staff badge in Slack): public beta on Team & Enterprise. In a Slack channel, @Claude acts under its own service account; in a 1-to-1 DM with Claude, it works as you with your own connectors."
          ]
        },
        {
          title: "6. From Personal Helper to Business AI Worker (4 Additions)",
          bullets: [
            "Personal/team work (weekly reports, inbox digests, research summaries) is ready today.",
            "Work touching money, customers, or legal records requires adding 4 things around the AI engine: (1) its own identity (staff badge, not an employee's login), (2) a lasting record (database, not chat history), (3) enforced approvals (checked by payment/email systems), and (4) monitoring (activity, cost, and failure logs)."
          ]
        }
      ],
      tables: [
        {
          title: "The 5-Part Team Picture",
          headers: ["Book Metaphor", "Technical Name", "Where It Lives", "Job"],
          rows: [
            ["Brilliant consultant (no memory)", "Model", "Vendor AI servers", "Reasons on the context sent; forgets after every call"],
            ["The organizer", "Harness (Claude Code / Codex)", "Vendor server or inside VM", "Keeps notes, calls model, runs tools step by step"],
            ["Borrowed desk", "Sandbox (VM)", "Vendor cloud (or local VM)", "Isolated computer where code and file tools execute"],
            ["Filing cabinet", "Backend", "Vendor account servers", "Saves conversation copy across days and devices"],
            ["Keys at reception", "Connectors / Proxy secrets", "Outside sandbox (server side)", "Lets tools call email/DB without exposing passwords to VM"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: Where the Model Runs",
          body: "The model does NOT run inside the borrowed desk (VM) or on your laptop. It runs on the AI company's inference servers; the borrowed desk only runs tools like Python and file edits."
        },
        {
          title: "Trap: Local Project Thread Memory",
          body: "Cloud project threads read both Project instructions and project memory (MEMORY.md). A local project thread running on your computer starts with Project instructions ONLY, not project memory files."
        },
        {
          title: "Trap: Claude Tag in a Channel vs. 1-to-1 Message",
          body: "In a Slack channel, Claude Tag uses its own service accounts (its own badge). In a 1-to-1 direct message, Claude works as YOU using your own connectors."
        },
        {
          title: "Trap: Who Checks the Second Signature",
          body: "Asking the AI to \"always ask me first\" isn't an enforced lock. A real second signature must be verified by the system performing the action (such as the payment portal blocking the AI)."
        }
      ]
    },
    mcqs: [
      {
        question: "In Chapter 3's team picture, what is the model compared to?",
        options: [
          "The organizer who keeps notes across steps",
          "A brilliant consultant with no memory between phone calls",
          "The receptionist holding keys to your apps",
          "The filing cabinet storing your chat history"
        ],
        answer: 1,
        explanation:
          "The model gives high-quality answers when briefed, then forgets everything after each call, so the harness must re-send context every step."
      },
      {
        question: "You send a message in Claude. What happens first?",
        options: [
          "The model executes Python on your laptop",
          "The backend saves the message in your conversation",
          "The harness clears the borrowed desk",
          "Connectors hand your password to the VM"
        ],
        answer: 1,
        explanation:
          "The app sends your request to the backend, which stores it in your conversation before handing it to the harness."
      },
      {
        question: "Brightline's borrowed desk is replaced while checking invoice 8 of 15. How does the resumed run know to start at invoice 8?",
        options: [
          "It asks the model what it remembers from earlier",
          "It reads the saved off-desk progress list",
          "It recovers the old desk's RAM",
          "It must always restart at invoice 1"
        ],
        answer: 1,
        explanation:
          "Writing each completed invoice to an off-desk progress list lets a fresh VM skip invoices 1–7 and resume at invoice 8."
      },
      {
        question: "A local project thread runs on your computer via Work locally. What project context does it start with?",
        options: [
          "Both project instructions and project memory files",
          "Project memory files only",
          "Project instructions only, without project memory files",
          "Nothing from the project"
        ],
        answer: 2,
        explanation:
          "Local threads load Project instructions, whereas cloud threads load both Project instructions and MEMORY.md project memory."
      },
      {
        question: "Where does a network secret's key sit while a cloud session queries Brightline's accounting API?",
        options: [
          "Inside a hidden text file on the borrowed desk",
          "Outside the VM; Anthropic's proxy adds it as requests leave",
          "Inside the chat transcript for easy debugging",
          "Inside the spreadsheet returned to Dave"
        ],
        answer: 1,
        explanation:
          "Network secrets stay at reception (outside the VM). The outbound proxy injects the credential after the request exits the sandbox."
      },
      {
        question: "What is the key difference when using Claude Tag in a team Slack channel versus a 1-to-1 message?",
        options: [
          "In a channel it uses its own service accounts; in a 1-to-1 message it acts as you with your connectors",
          "In a channel it acts as whoever typed `@Claude`; in a 1-to-1 message it has no connectors",
          "Claude Tag works only on Free plans",
          "Claude Tag puts connector passwords directly into the sandbox"
        ],
        answer: 0,
        explanation:
          "In channels, Claude Tag uses shared org service accounts (its own staff badge), whereas 1-to-1 messages run under your personal identity and connectors."
      },
      {
        question: "Which four components must a business add around an AI before trusting it near money or customer records?",
        options: [
          "Longer prompts, dark mode, zip files, and bigger screens",
          "Own identity, lasting record, enforced approvals, and monitoring",
          "Auto mode, Classic projects, Incognito mode, and slides",
          "Faster Wi-Fi, local scratch drawers, network variables, and Fable 5.2"
        ],
        answer: 1,
        explanation:
          "Personal tools lack worker identity, durable transactional records, system-enforced approvals, and operational monitoring/audit."
      }
    ]
  });
})();
