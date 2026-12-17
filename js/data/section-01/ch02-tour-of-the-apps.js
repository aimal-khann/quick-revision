(function () {
  window.EXAM_GUIDE_DATA.chapters["01"].push({
    id: "ch02",
    number: 2,
    title: "Tour of the Apps",
    sourceRange: "Files 012–017",
    hook: "Every mode, feature, model tier, and naming difference across Claude 2.0, ChatGPT 2.0, and OpenCode.",
    phase1: {
      coreLesson:
        "Claude 2.0 and ChatGPT 2.0 share the same core ideas (models, connectors via MCP, skills, sandboxes, and effort settings), so a strong brief works in both. Your job is picking the right workspace mode, permission setting, and model tier for the task.",
      plainSummary: [
        "Chapter 2 is a guided map of both desktop apps so you aren't guessing what buttons do. In Claude, regular chat and step-by-step tasks (formerly called Cowork) now live in one conversation, alongside a separate Code tab for deeper technical control and Projects.",
        "ChatGPT groups three modes into one app: Chat for everyday questions, Work for long step-by-step jobs, and Codex for coding and multi-file projects. Both apps connect to external tools through MCP, though ChatGPT calls its app connections \"plugins\" while Claude uses \"plugin\" for a bundle of skills and connectors.",
        "On models, the book's rule is simple: your brief and effort level matter more than picking the biggest model. Start with the vendor's recommended model at medium effort, and only move up or down when speed, volume, or failure tells you to."
      ],
      realWorldAnchor:
        "If you need to sort 500 routine support tags cheaply, Haiku 5.5 (or Luna in ChatGPT) fits best. If you need a multi-source quarterly report or browser automation, start with Opus 5.5 at medium effort (or Astra in ChatGPT Work) and attach a clear \"Done when\" test.",
      takeaways: [
        "Know the tour vocabulary: Model vs. Task vs. Context vs. Connector (MCP) vs. Skill vs. Plugin vs. Effort vs. Sandbox.",
        "Claude's 7 artifact types include Motion (Team/Enterprise beta) alongside Docs, Slides, Design, Sheets, Data, and Whiteboards.",
        "`/goal` uses a separate small model (Haiku 5.5) that reads ONLY the conversation, not your files.",
        "A good four-part brief transfers cleanly between Claude and ChatGPT Work."
      ]
    },
    phase2: {
      quickFacts: [
        { value: "7 Artifacts", label: "Docs, Slides, Design, Sheets, Data, Whiteboards, Motion" },
        { value: "16,000 chars", label: "Max length for Claude Project instructions" },
        { value: "Opus 5.5", label: "Anthropic's recommended default model (medium effort)" },
        { value: "Haiku 5.5", label: "Fast/cheap model; judges `/goal` turns by default" },
        { value: "75+ Providers", label: "Model providers supported by open-source OpenCode" },
        { value: "4-Digit PIN", label: "ChatGPT Locked chats lock (hides chats, NOT encryption)" }
      ],
      definitions: [
        {
          term: "(reported) label",
          meaning:
            "Means a detail came from walkthroughs or news coverage rather than the vendor's official documentation. (A dagger † in footnotes means a link wouldn't open when verified, so facts came from the other listed sources.)"
        },
        {
          term: "Connector vs. Skill vs. Plugin",
          meaning:
            "Connector = link to an external app (usually via MCP). Skill = saved instructions teaching your method. Plugin in Claude = package of skills + connectors. Plugin in ChatGPT = ChatGPT's name for connectors (`@name`), while skills use `$name`."
        },
        {
          term: "Effort",
          meaning:
            "How hard the model thinks before answering. Higher effort runs slower and burns plan limits faster. Start at medium."
        },
        {
          term: "Context & /compact",
          meaning:
            "Context is everything the AI holds in mind at once. When it fills up, Claude compacts it automatically or on `/compact`."
        },
        {
          term: "Side chat (/btw) & /rewind",
          meaning:
            "Side chat (`Cmd+;` / `Ctrl+;`) asks a quick side question without adding to main context or saving to disk. `/rewind` undoes a session back to an earlier point."
        },
        {
          term: "Site tools (WebMCP)",
          meaning:
            "Tools exposed by specific websites inside ChatGPT's built-in browser so the AI can act on that site with your permission."
        },
        {
          term: "Mods (Claude Code)",
          meaning:
            "Small programs that customize Claude Code's UI or tool handling. They are NOT sandboxed and get full computer access, so install only trusted ones."
        }
      ],
      concepts: [
        {
          title: "1. Claude 2.0: Conversations & 4 Special Artifact Properties",
          bullets: [
            "Unified conversations: regular chat and Cowork tasks merged (Sept–Nov 2026 rollout). Claude decides automatically when a request needs a multi-step task.",
            "8 conversation abilities: local folders (desktop app open), built-in browser / Claude in Chrome, computer use (screen clicking/typing), connectors/skills/plugins, Research (`+ > Research`), inline drawings/charts, scheduled cloud tasks, and mobile follow-up.",
            "7 artifact types: Docs, Slides, Design (all plans); Sheets (beta), Data (formerly Dashboards), Whiteboards (beta) on paid plans; Motion (Team & Enterprise beta, exports MP4).",
            "4 artifact properties: (1) start private, (2) can be live (read/write connected apps using each viewer's own permissions), (3) can think (call Claude inside the artifact; usage bills each viewer's own plan), (4) can install as desktop apps (not Docs/Slides/Sheets; unreviewed by Anthropic, so grant full access carefully)."
          ]
        },
        {
          title: "2. Claude Code Tab: Layout, `/goal`, and Pre-Project Checks",
          bullets: [
            "3-column layout: sessions list (left), conversation (middle), session rail (right) with 4 cards: Environment (including Remote Control toggle), Context (`%` full), Changes, and Background tasks.",
            "3 conversation views (`Ctrl+O`): Normal (folded summary, best for non-developers), Thinking, Verbose.",
            "`/goal` command: keeps Claude working across turns until your finish line is met. After each turn, a separate small model (Haiku 5.5 by default) reads ONLY the conversation (never opens files or runs tests) to judge done/impossible/error. It is a second opinion, not an independent check or permission grant.",
            "3 ways to run parallel work: nested sessions (from Start cards), coordinating session (reads/messages up to 20 recent local sessions), and Projects (cloud by default).",
            "4 Pre-Project Checks: (1) project threads default to Opus at high effort (burns limits fast); (2) cloud threads use claude.ai connectors, while the project conversation itself has NO connectors; (3) cloud threads don't load local skills/plugins (enable them on claude.ai / Project settings); (4) projects are private to one person."
          ]
        },
        {
          title: "3. Briefing Claude 2.0 & ChatGPT 2.0",
          bullets: [
            "Anthropic's 3 rules for Opus 5.5: start at medium effort, state the \"Done when\" condition upfront, and delete vague \"think carefully\" phrasing.",
            "Panaversity's 3 habits: hand over the whole job in one message if it fits, split huge deliverables into checked stages, and replace \"double-check everything\" with concrete checks plus \"Show what you checked, what checks found, and anything you could not verify.\"",
            "When unsure what you want: have Claude interview you to draft the brief, then paste that brief into a fresh session.",
            "OpenAI briefing matches Anthropic: state goal, context, constraints, evidence, success criteria, and format; start reasoning effort at medium."
          ]
        },
        {
          title: "4. ChatGPT 2.0 Modes, Permissions & Features",
          bullets: [
            "3 modes in one desktop app (introduced July 9, 2026; older Mac app became ChatGPT Classic, retiring Jan 30, 2027 reported): Chat (GPT-6), Work (longer jobs up to hours; GPT-6.2 Sol and GPT-6.2 Astra), and Codex (coding, worktrees, Codex Cloud, Codex Remote).",
            "Work outputs & collaboration: docs, sheets, presentations, Sites (beta interactive web apps), and Space (shared workspace for pages and live Slides).",
            "Browsers & automation: cloud browser runs in isolation (never touches your local logins/tabs); Mac Record & Replay converts a recorded action sequence into a reusable skill; scheduled tasks trigger on time, changes, Gmail, Slack, GitHub PRs, or MCP plugin events.",
            "4 Desktop Permission Modes: (1) Ask for approval (folder-scoped, asks outside/internet), (2) Approve for me (folder-scoped + auto-review model checks risky actions), (3) Full access (no file/internet blocks), (4) Custom (settings file rules). Note: Work and Codex share one usage allowance.",
            "Locked chats: hidden behind a 4-digit PIN (or device biometrics) under Projects > Locked chats. Not encrypted; forgetting the PIN requires deleting all locked chats to reset."
          ]
        }
      ],
      tables: [
        {
          title: "Claude Model Tiers & Best-Fit Jobs",
          headers: ["Model", "Profile", "Best For"],
          rows: [
            ["Opus 5.5", "Recommended default (medium effort)", "Most work: long tasks, multi-source reports, spreadsheets via code, browser/computer use, multi-file coding"],
            ["Sonnet 5.5", "Fast, capable, lighter on limits", "Quick replies, everyday summaries, routine data analysis, small well-specified code fixes"],
            ["Haiku 5.5", "Fastest and lowest cost", "High-volume sorting/extracting, helper sessions, default judge for `/goal` turns"],
            ["Fable 5.2", "Highest capability, burns limits fastest", "Hardest hours-long sessions and deep research where Opus 5.5 at high effort falls short (paid credits on some plans)"]
          ]
        },
        {
          title: "Job-to-Model Pairing (Claude vs. ChatGPT)",
          headers: ["Job Type", "Claude Pick", "ChatGPT Pick", "What Matters More Than Model"],
          rows: [
            ["Quick email / summary", "Sonnet 5.5", "GPT-6 in Chat", "A clear question"],
            ["Writing in your voice", "Opus 5.5 or Sonnet 5.5", "Work with Sol", "Samples of your own writing"],
            ["Multi-source research", "Opus 5.5 (or Fable 5.2)", "Work with Astra", "Named sources + priority rule"],
            ["Spreadsheets & math", "Opus 5.5", "Work with Astra", "Tested code/formulas, never mental math"],
            ["High-volume tiny tasks", "Haiku 5.5", "Luna (Work or Codex)", "Checking a sample of results"],
            ["High-stakes decision", "Strongest available", "Strongest available", "Human checking evidence and signing off"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: What `/goal` Actually Inspects",
          body: "Under `/goal`, Haiku 5.5 reads ONLY the conversation text after each turn. It does NOT open files on disk or rerun your checking scripts, and it never grants permission."
        },
        {
          title: "Trap: \"Plugin\" Means Different Things in Claude vs. ChatGPT",
          body: "In Claude, a plugin is a bundle of skills + connectors. In ChatGPT, \"plugins\" is the term for app connectors (invoked with `@name`), while skills use `$name`."
        },
        {
          title: "Trap: Locked Chats = Encrypted Chats",
          body: "ChatGPT's 4-digit PIN hides locked chats from search and history, but OpenAI notes it is NOT encryption. If you forget the PIN, resetting wipes all locked chats."
        },
        {
          title: "Trap: Thinking Artifacts Charge the Creator",
          body: "When someone uses an interactive artifact that calls Claude to coach or answer questions, that AI usage counts against the VIEWER's own plan, not the creator's."
        },
        {
          title: "Trap: Rewriting Briefs When Switching to ChatGPT",
          body: "A clear four-part brief with a \"Done when\" test works in both Claude and ChatGPT Work without rewriting it into a special format."
        }
      ]
    },
    mcqs: [
      {
        question: "On the Tour pages, what does the label `(reported)` indicate?",
        options: [
          "The fact was tested and proved false",
          "The vendor confirmed it in official documentation",
          "It comes from walkthroughs or news reports rather than vendor docs",
          "A student flagged a typo in the chapter"
        ],
        answer: 2,
        explanation:
          "Panaversity labels facts from official vendor help pages directly, and marks third-party walkthrough or news details as `(reported)`."
      },
      {
        question: "Under Claude's `/goal` command, how does Claude decide whether your goal is met?",
        options: [
          "A separate small model (Haiku 5.5 by default) reads only the conversation after each turn",
          "A Python test runner opens every file in your folder automatically",
          "The main Opus model grades its own work inside the same prompt",
          "It pauses every turn until you click Confirm"
        ],
        answer: 0,
        explanation:
          "Haiku 5.5 reads only the conversation text after each turn, which is why you still need verifiable checks rather than trusting `/goal` alone."
      },
      {
        question: "Which Claude model does Anthropic recommend as the starting point for most work?",
        options: ["Haiku 5.5", "Sonnet 5.5", "Opus 5.5", "Fable 5.2"],
        answer: 2,
        explanation:
          "Anthropic recommends Opus 5.5 at medium effort as the default starting point, switching to Sonnet/Haiku for speed/volume or Fable 5.2 only if Opus falls short."
      },
      {
        question: "You built a good four-part brief for Claude and want to test the same job in ChatGPT Work. What should you do?",
        options: [
          "Strip out the \"Done when\" line because ChatGPT doesn't use it",
          "Send the exact same brief with the same files and limits",
          "Rewrite it into a numbered step-by-step script",
          "Switch to Chat mode instead of Work"
        ],
        answer: 1,
        explanation:
          "Both platforms use the same briefing structure, and keeping the brief identical is the only way to run a fair comparison."
      },
      {
        question: "Which ChatGPT desktop permission mode uses an auto-review model to judge approval requests?",
        options: [
          "Ask for approval",
          "Approve for me",
          "Full access",
          "Custom"
        ],
        answer: 1,
        explanation:
          "Approve for me stays within the opened folder like Ask for approval, but routes approval requests through an auto-review model and escalates only risky actions to you."
      },
      {
        question: "What is the main advantage of OpenCode compared with Claude and ChatGPT desktop apps?",
        options: [
          "It requires zero technical setup for beginners",
          "It includes built-in Docs, Slides, and Whiteboards",
          "It works with 75+ model providers, including local models on your own hardware",
          "It is built jointly by Anthropic and OpenAI"
        ],
        answer: 2,
        explanation:
          "OpenCode is an open-source coding agent whose main strength is model and provider flexibility, including local models."
      },
      {
        question: "Before creating a Claude Project, which default setting should you watch out for to avoid burning plan limits?",
        options: [
          "Threads default to Haiku 5.5 at low effort",
          "Threads default to Opus at high effort",
          "The project conversation runs all your local connectors automatically",
          "Cloud threads automatically read your local Mods folder"
        ],
        answer: 1,
        explanation:
          "Project threads default to Opus at high effort, and the project conversation itself cannot use connectors."
      }
    ]
  });
})();
