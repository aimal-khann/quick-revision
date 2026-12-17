(function () {
  window.EXAM_GUIDE_DATA.chapters["05"].push({
    id: "s05-ch01",
    number: 1,
    title: "From Chatbots to AI Workers",
    sourceRange: "Files 002–010",
    hook: "The ladder of interaction, separating continuity from execution and persistence, and reading product announcements cleanly.",
    phase1: {
      coreLesson:
        "The text box looks the same as 2023, yet what sits behind it now routes between answering and executing real jobs. Just remember that remembering is not keeping: worker continuity, where the code runs, and where files persist are three separate things.",
      plainSummary: [
        "Picture Maria at Brightline asking a chat for an overdue-bills spreadsheet on Wednesday. The AI builds the sheet, shows a short summary in chat, and Maria closes the tab. On Monday she asks to update last week's spreadsheet: the chat still remembers the summary, yet the spreadsheet file is gone because it lived in a temporary workspace.",
        "To understand modern AI products, split them along two ideas. First is the 4-rung ladder of interaction: Search engines are queried, Chatbots are prompted, Agents are delegated tasks, and AI Workers are managed. Moving up each rung hands over bigger work and demands stricter controls.",
        "Second, keep three questions separate: Continuity (does it stay the same worker tomorrow?), Execution environment (where does one job run?), and Artifact persistence (where are outputs saved so you can open them next week?). Also keep the Paradigm (a lasting shift in how work runs) separate from Products (which plan or market gets a feature today)."
      ],
      realWorldAnchor:
        "In Lab 1, asking Claude or ChatGPT to run a 15-invoice Friday payment check without delivering or saving the spreadsheet leaves the file trapped in a temporary sandbox. Even asking \"Which files did you create that you did not deliver to me?\" exposes hidden working files before the sandbox clears. Meanwhile, editing inside Google Sheets via Claude for Google Workspace or the ChatGPT Sheets add-on removes the lost-file gap altogether.",
      takeaways: [
        "Four rungs: Query (search) -> Message (chatbot) -> Task (agent) -> Role (AI Worker).",
        "Agent = technical loop with tools; AI Worker = business definition with a role, owner, limits, and recurring work.",
        "Remembering is NOT keeping, and durable account state is NOT the company's authoritative ledger.",
        "Ask 4 questions of any product announcement: Which rung? Where does it run & persist? Who does it act as? What status/plan (GA, beta, preview)?"
      ]
    },
    phase2: {
      quickFacts: [
        { value: "4 Rungs", label: "Search engine (query) -> Chatbot (message) -> Agent (task) -> AI Worker (role)" },
        { value: "3 Questions", label: "Continuity, Execution environment, Artifact persistence (independent)" },
        { value: "$20 vs $100", label: "Claude Pro ($20/mo) cloud tasks vs ChatGPT Pro ($100/mo) with a dot" },
        { value: "D-072 / D-077", label: "CCAO-F exam: never pick open-source tools; 'persist' = keep key facts in Project" },
        { value: "30 Days", label: "Claude Enterprise sandbox disk retention after creation (still temporary)" }
      ],
      definitions: [
        {
          term: "Agent vs. AI Worker",
          meaning:
            "An agent is the technical mechanism (a model in a loop with tools executing one task). An AI Worker is a business role with identity, responsibilities, procedures, knowledge, tools, bounded authority, channels, evaluation criteria, and continuity."
        },
        {
          term: "Execution environment (borrowed desk)",
          meaning:
            "Where one task runs, containing a file system, tools, a shell, and reach limits. Placed on a vendor cloud VM, a local VM on your PC, or a standing worker's computer."
        },
        {
          term: "Continuity vs. Persistence",
          meaning:
            "Continuity = what makes a worker the same worker over time (identity, responsibilities, kept context). Persistence = where finished artifacts are saved so you can reopen them later."
        },
        {
          term: "Digital FTE",
          meaning:
            "An AI Worker running a business process with its own identity, limits, and named human owner, doing the scope of one full-time equivalent role."
        },
        {
          term: "Paradigm vs. Products",
          meaning:
            "Paradigm asks \"Is this a real shift in how work is done?\" Product asks \"Can I use it on my plan in my market today?\" Mixing them causes two errors: dismissing a shift over a rough beta, or promising a client an unreleased feature."
        },
        {
          term: "Claude Duet / OpenAI dot / OpenClaw",
          meaning:
            "Always-on standing agents (keep a persistent machine/thread between chats): Claude Duet (Anthropic research preview; checks accounts every few hours; blocks securities trading even with approval), OpenAI dot (uses read-only tools in proactive research; Custom Rules + Activity View), and open-source OpenClaw (runs on your hardware)."
        }
      ],
      concepts: [
        {
          title: "1. What Changed Behind the Same Text Box (2023 vs. 2026)",
          bullets: [
            "Automatic routing: in 2026, one conversation decides whether to answer in text or start working with code, files, and tools mostly based on how you write your prompt (vague line -> chat answer; clear Outcome, Context, Format, Constraints -> multi-step work).",
            "Three things an execution environment changes: (1) multi-step self-checking before showing you output, (2) editing existing files without re-uploading every turn, and (3) isolating code execution (note: isolation bounds CODE, not what the agent reads/does via connected apps and folders).",
            "Persistence rule: save anything needed later to a known durable place and verify you can retrieve it. Still, durable account storage (memory, project files) is NOT authoritative company policy or ledger state."
          ]
        },
        {
          title: "2. Four Questions for Any Product Announcement",
          bullets: [
            "1. Which rung is it? Search, answer, single task, or holding an ongoing role?",
            "2. Where does work run, and where are results kept? Is the machine temporary (Claude/ChatGPT/OpenCode tasks) or standing (Duet, dot, OpenClaw)?",
            "3. Who is it acting as? Your personal login or its own worker identity?",
            "4. What is its status? Generally available (GA), beta, or research preview, and on which plans/markets?"
          ]
        },
        {
          title: "3. Moving the Text Box Into the File + CCAO-F Exam Notes",
          bullets: [
            "In-place file tools: Claude for Google Workspace (beta sidebar in Docs, Sheets, Slides) and ChatGPT's Excel/Google Sheets add-in edit the live stored file directly, eliminating the lost-file persistence trap.",
            "Claude Desktop & Auto mode update (Nov 18, 2026): Claude chat + Cowork merged into one box; Auto is rolling out as default on Pro/Max/Ultra/Team, while Manual remains default on Enterprise. Local folder scheduled tasks turn on \"Require this computer\" (awake + Desktop open).",
            "CCAO-F Exam Notes (Dec 7, 2026 v1.1): (D-072) open-source tools like OpenCode and OpenClaw are NEVER correct exam answers; (D-076) pick named Claude capabilities rather than \"write a clearer brief\"; (D-077) \"persist\" on the exam means saving key facts to a Project when chats degrade."
          ]
        }
      ],
      tables: [
        {
          title: "The Four-Rung Ladder of Interaction",
          headers: ["Rung", "You Hand Over", "You Get Back", "Who Does What"],
          rows: [
            ["1. Search engine", "A query", "List of links", "You read, judge, and act"],
            ["2. Chatbot", "A message", "A text reply", "You copy, check, and finish the job"],
            ["3. Agent", "A task", "A finished output", "The agent works; you review"],
            ["4. AI Worker", "A role", "Recurring results with evidence", "The worker works; you manage (AI Workforce = composed workers)"]
          ]
        },
        {
          title: "Where State Lives & How Long It Lasts",
          headers: ["Place", "What Lives There", "Durability"],
          rows: [
            ["Account / Workspace", "Transcripts, delivered outputs, Docs/Artifacts, Projects, Schedules, Memory", "Durable (personal or org-shared; still not authoritative ledger)"],
            ["Execution environment", "Working files, installed packages, intermediate drafts", "Often temporary (lost when sandbox reclaims)"],
            ["Your own computer", "Local folders, browser sessions, local apps", "Stays as long as you keep it (cloud reaches only when Desktop is open)"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: Remembering = Keeping",
          body: "An AI chat can remember summarizing a spreadsheet last week while the actual `.xlsx` file is completely gone because it was built in a temporary sandbox and never delivered or saved."
        },
        {
          title: "Trap: Durable = Authoritative",
          body: "Project files and account memory are durable across sessions, yet they are NOT the company's official policy record or live ledger."
        },
        {
          title: "Trap: CCAO-F Exam Meaning of \"Persist\" & Open-Source Tools",
          body: "In real life, persistence means saving files off the sandbox; on the CCAO-F exam (D-077), \"persist\" means saving key conversation facts to a Project (alongside restart, summarize, or memory). Also (D-072), never pick OpenCode or OpenClaw on CCAO-F."
        },
        {
          title: "Trap: Sandbox Isolation Blocks Connected Apps",
          body: "A sandbox isolates where code executes, NOT what an agent can read or change through connected apps or shared folders."
        }
      ]
    },
    mcqs: [
      {
        question: "On the ladder of interaction, what do you hand over to an AI Worker?",
        options: [
          "A search query returning ranked links",
          "A one-off chat message for a text reply",
          "A single task with a one-time finish",
          "A role with recurring responsibilities"
        ],
        answer: 3,
        explanation:
          "Search engines take queries, chatbots take messages, agents take tasks, and AI Workers take an ongoing role."
      },
      {
        question: "In 2026, what usually decides whether a unified chat text box gives a quick answer or starts multi-step work?",
        options: [
          "Which billing tier you pay for",
          "Mostly what you write (whether your message gives a brief with Outcome, Context, Format, and Constraints)",
          "Which browser tab you opened",
          "Clicking a mandatory coding-only toggle every time"
        ],
        answer: 1,
        explanation:
          "A vague prompt produces a chat reply; a structured brief with clear outcome and constraints triggers step-by-step execution."
      },
      {
        question: "Which of these is durable account state rather than temporary execution-environment state?",
        options: [
          "A scratch file created mid-run and never delivered",
          "A Python library installed inside the cloud sandbox",
          "A spreadsheet delivered to you in chat / Artifacts or saved in your workspace",
          "Half-finished code sitting in `/tmp` during an idle break"
        ],
        answer: 2,
        explanation:
          "Transcripts, delivered outputs, Projects, and schedules persist in your account; scratch files and installed packages vanish when the sandbox clears."
      },
      {
        question: "Why is a cloud sandbox NOT a reliable place to keep your finished files in Anthropic's sessions?",
        options: [
          "Other customers can read and delete your files",
          "Its disk fills up after two messages",
          "How long the sandbox lasts is up to the product, and reclaiming it wipes undelivered files",
          "You must run a manual wipe command after every chat"
        ],
        answer: 2,
        explanation:
          "Sandboxes are temporary execution spaces; only delivered outputs, artifacts, or files saved externally survive reclamation."
      },
      {
        question: "Which question belongs to the Paradigm rather than dated Product details?",
        options: [
          "Which subscription plan receives the beta rollout first?",
          "Is this feature live in my country today?",
          "Is this a real shift in how work is done?",
          "Does the settings menu call it Work or Cowork?"
        ],
        answer: 2,
        explanation:
          "Paradigm evaluates the lasting shift (message -> task -> role); Product checks current availability, plans, and naming."
      },
      {
        question: "On Anthropic's CCAO-F exam (D-077), when a conversation gets long and answers degrade, what does 'persist' refer to?",
        options: [
          "Keeping a cloud VM running indefinitely without idle timeout",
          "Keeping key facts from the conversation (such as in a Project) so a new conversation starts from them",
          "Installing OpenClaw on a local server",
          "Exporting raw Markdown via the Copy button"
        ],
        answer: 1,
        explanation:
          "Exam objective D-077 groups restart, summarize, persist key facts to a Project, and rely on memory as the four moves for long/degrading chats."
      }
    ]
  });
})();
