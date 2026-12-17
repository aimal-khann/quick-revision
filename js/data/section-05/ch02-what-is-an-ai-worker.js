(function () {
  window.EXAM_GUIDE_DATA.chapters["05"].push({
    id: "s05-ch02",
    number: 2,
    title: "What Is an AI Worker?",
    sourceRange: "Files 011–019",
    hook: "The 16-element anatomy, telling Model/Assistant/Automation/Agent/AI Worker apart, separating Worker/Runtime/Channel, and writing Role Contract Draft 1.",
    phase1: {
      coreLesson:
        "An AI Worker isn't a chat window, a scheduled task, or a model name. It is a business role defined by 16 portable elements written on a one-page Role Contract, where only 1 element (Runtime) is replaceable machinery.",
      plainSummary: [
        "At Brightline, Dave asks Maria to set up an AP assistant. She puts an outdated March policy in a project under her own login and schedules a weekly task. Three weeks later, a clerk uses Maria's computer, receives a fake vendor email asking to change bank details, and the assistant replies and edits the payment register on its own. When asked what broke, Dave points at the project, Maria points at the chat, and IT points at the schedule.",
        "None of them pointed at the worker because it was never defined. Chapter 2 solves that with a 16-element Anatomy arranged into 5 groups: Who it is, What it owes, What it works with, What bounds it, and How it runs and is reached.",
        "By writing those elements onto a one-page Role Contract (plus Kind: Delegated or Standing, and a Change log), you keep the worker portable across vendors, separate what it can call (Tools) from what it may do (Authority), and test changes using your own evaluation cases."
      ],
      realWorldAnchor:
        "Compare two contrasting workers from Lesson 2.6: a compliance research worker is Delegated (answers individual rule questions with citations, has observe/recommend authority, and its #1 skill is abstaining rather than guessing), while an online store's customer support worker is Standing (triggered all day across chat and email, remembers history across channels, can refund up to $50, and escalates angry customers or larger refunds).",
      takeaways: [
        "Five things called 'AI': Model (no tools/memory), Assistant (human picks each step), Automation (fixed pre-written script), Agent (loops with tools on one task), AI Worker (16-element role with named owner).",
        "Never define a worker by its runtime (replaceable harness/model) or its channel (where you reach it).",
        "A schedule is a TRIGGER, not a kind of worker and not a surface.",
        "Role Contract Draft 1 checks: every field filled or marked Open question, owner is one named person (not a team), Authority uses verbs (observe/recommend/draft/execute/escalate/never), and no vendor/model name appears outside Runtime needs."
      ]
    },
    phase2: {
      quickFacts: [
        { value: "16 Elements", label: "5 groups defining an AI Worker; 15 are records, only Runtime is machinery" },
        { value: "5 Things", label: "Model, Assistant, Automation, Agent, AI Worker (ask who decides steps & owns outcome)" },
        { value: "3 Surfaces", label: "Chat, Agent on its own, Always-on agent (schedule is a trigger)" },
        { value: "5 Effort Levels", label: "Claude: Low, Medium, High, Extra high (Opus 4.7+), Max" },
        { value: "4 Draft Checks", label: "No blank fields, named person owner, verb authority, vendor/model only in Runtime needs" }
      ],
      definitions: [
        {
          term: "Delegated vs. Standing AI Worker",
          meaning:
            "Delegated = completes one briefed job and stops (trigger = the brief; little memory needed). Standing = persistent identity with ongoing responsibilities started by schedules or events (memory matters week to week). A schedule is a trigger, not a kind of worker."
        },
        {
          term: "Tools vs. Authority",
          meaning:
            "Tools = systems the worker is technically able to call (inbox, spreadsheet). Authority = what it is permitted to do (observe, recommend, draft, execute, escalate, or never)."
        },
        {
          term: "Knowledge vs. Memory",
          meaning:
            "Knowledge = governed official record (approved AP policy). Memory = experience or where to look (which vendors send scanned PDFs); never official policy and never overrides Knowledge."
        },
        {
          term: "KPIs vs. Evaluations",
          meaning:
            "KPIs = business results of the role (zero duplicate payments). Evaluations = testing worker behavior on cases with known answers (a worker can hit KPIs for months yet fail an unseen test case)."
        },
        {
          term: "Worker vs. Runtime vs. Channel",
          meaning:
            "Worker = the role itself (Role Contract). Runtime = replaceable harness/model/sandbox executing it. Channel = where people reach it (chat app, email, Slack, portal). Replacing runtime requires rerunning evaluations; adding a channel must never grow authority."
        },
        {
          term: "Surface",
          meaning:
            "How a product runs work: (1) Chat, (2) Agent working on its own, or (3) Always-on agent. Distinct from Channel (where you reach it) and Trigger (what starts it)."
        },
        {
          term: "Role Contract",
          meaning:
            "One-page portable, owned, checkable business definition of a worker (16 elements + Kind + Change log). Not a legal contract. Stays one page by pointing to external files/specs."
        }
      ],
      concepts: [
        {
          title: "1. The 16-Element Anatomy (5 Groups)",
          bullets: [
            "Who it is: Identity (own account, not Maria's login), Role (title), Mission (one sentence), Accountable human owner (one named person).",
            "What it owes: Responsibilities (recurring work + where saved) and KPIs (how the business measures success).",
            "What it works with: Knowledge sources (official governed records), Memory (experience/preferences), Procedures/skills (reusable steps), Tools (callable systems).",
            "What bounds it: Authority (per-action verbs: observe, recommend, draft, execute, escalate, never), Escalation (when to stop and whom to ask), Evaluations (test cases run before and during live use).",
            "How it runs and is reached: Channels (where reached), Triggers (schedule/event), Runtime (replaceable software)."
          ]
        },
        {
          title: "2. Picking Features, Surfaces & Models (Without Wasting Cost)",
          bullets: [
            "Choosing close features: Project (reuses background/files across chats) vs. Skill (loads steps only when that task occurs, unlike Project instructions which load every chat); Memory (preferences/settled points) vs. Project files (stable dated policies); Connector (live data in another app) vs. uploading stale copies; Research (many cited sources) vs. quick web search; Code execution (exact totals, never model mental math).",
            "Model ladder & effort: small/fast (`Haiku 5.5`) for high-volume simple sorting -> balanced (`Sonnet 5.5`) for routine analysis -> capable (`Opus 5.5`) for judgment/coding -> top tier (`Fable 5.2`) for hardest hours-long work.",
            "3 model rules: (1) start at recommended default (or small model for simple sorting), (2) fix brief/context/tool errors first, and tune Effort (5 levels on Claude: Low, Medium, High, Extra high from Opus 4.7+, Max) before paying for a bigger model, (3) judge with YOUR test cases, never public leaderboards."
          ]
        },
        {
          title: "3. Own Identity & Cross-Vendor Naming (Nov 2026)",
          bullets: [
            "Own identity requires a team/enterprise plan or pilot: Claude Tag in Slack (service account in channels/groups, though 1:1 DMs use member's connectors and GitHub PRs use Claude's GitHub app), ChatGPT team tasks (team service account), or OpenAI Specialist dots (enterprise pilots).",
            "Cross-vendor equivalents: Link to app = Connector (Anthropic) vs. App/Plugin (OpenAI); Deep multi-source check = Research vs. Deep research; Shared team doc = Claude Docs vs. Space; Background continuity = Scheduled tasks / Claude Duet vs. Scheduled tasks / dot; Team channel = Claude Tag in Slack vs. @ChatGPT in Slack and Teams.",
            "Team-channel readiness (3 questions before adding a channel): (1) Who may give it work? (2) Whose approval counts? (3) Who sees what it posts?"
          ]
        },
        {
          title: "4. Role Contract Draft 1 Rules & Growth Map",
          bullets: [
            "4 First-Draft Checks: (1) every field filled or listed under Open questions, (2) Owner is a named individual (never \"Finance team\"), (3) Authority uses exact action verbs per operation, (4) NO AI vendor or model name appears anywhere outside `Runtime needs`.",
            "How chapters fill it in: Ch 2 = Draft 1 -> Ch 3 = Draft 2 (Evaluations, KPIs, Owner) -> Ch 4 = Draft 3 (where items live) -> Ch 7 = Draft 4 (Authority/Escalation) -> Ch 8 = Draft 5 (Knowledge/Memory/Skills) -> Ch 9 = Draft 6 (Triggers/Runtime/Channels/Identity) -> Ch 10 = Draft 7 (Governance) -> Ch 11 = Draft 8 (Change log)."
          ]
        }
      ],
      tables: [
        {
          title: "Five Things People Call \"AI\"",
          headers: ["Thing", "What It Is", "Who Decides the Steps?"],
          rows: [
            ["Model", "Trained engine turning input into output (alone has no tools or memory)", "Nobody (one response)"],
            ["Assistant", "Model behind a chat box for whoever is typing", "The human, one turn at a time"],
            ["Automation", "Fixed steps written in advance, running identically each time (script)", "The person who wrote the steps"],
            ["Agent", "Model in a loop with tools that plans, acts, checks, and repeats", "The agent, inside the task"],
            ["AI Worker", "16-element role with bounded authority and a named human owner", "The worker, inside its authority"]
          ]
        },
        {
          title: "Pairs Easy to Confuse in Chapter 2",
          headers: ["Pair", "What Exams Test"],
          rows: [
            ["Tools vs. Authority", "Brightline's assistant had the tool to edit the register, but lacked authority/escalation rules stopping bank changes"],
            ["Skill vs. Project instructions", "Project instructions load into EVERY chat; a Skill loads only when its specific task comes up and travels outside one project"],
            ["Claude: Chat vs. ChatGPT: Chat+Work", "Claude picks model once; ChatGPT apps still showing Chat and Work pick models separately in each"],
            ["Schedule vs. Surface/Kind", "A schedule is a TRIGGER, neither a fourth surface nor a kind of worker"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: Tools = Authority",
          body: "Giving an assistant write access to a spreadsheet gives it a TOOL, not AUTHORITY. Brightline's failure happened because Authority and Escalation were missing."
        },
        {
          title: "Trap: Naming a Model or Vendor Inside Mission or Identity",
          body: "In a valid Role Contract, vendor and model names appear ONLY under `Runtime needs` (with the date chosen), keeping the contract portable."
        },
        {
          title: "Trap: Naming a Department as Owner",
          body: "\"Accounting team\" fails Draft 1 checks. The Owner must be one named person with a title (e.g., Dave Kowalski, Controller)."
        },
        {
          title: "Trap: Raising Model Tier Before Fixing Brief or Effort",
          body: "Rule 2 of model selection: fix missing context/brief gaps first, and try raising effort on the same model (e.g., quarter-end report 4 times/year) before upgrading every weekly run to a pricier model."
        }
      ]
    },
    mcqs: [
      {
        question: "Brightline's AP assistant could edit the invoice register, so it changed a vendor's bank details on its own. Which two elements were missing?",
        options: [
          "Channels and triggers",
          "Authority and escalation",
          "Model tier and memory",
          "Runtime and identity only"
        ],
        answer: 1,
        explanation:
          "Tools define what the system can call; Authority and Escalation define what it is permitted to do and when it must stop and ask a human."
      },
      {
        question: "A script saves every incoming invoice PDF to the exact same folder using fixed steps written in advance. What is it?",
        options: [
          "An AI agent",
          "An assistant",
          "An AI Worker",
          "An automation"
        ],
        answer: 3,
        explanation:
          "Fixed pre-written steps that execute identically every time without planning are an automation, not an agent or AI Worker."
      },
      {
        question: "In Brightline's failed setup, Maria pointed at 'the chat window' when asked where the assistant lived. Which element was she naming?",
        options: ["The runtime", "The worker", "A channel", "Approved knowledge"],
        answer: 2,
        explanation:
          "The chat window, team Slack, and inbox are channels (where people reach the worker), whereas the scheduled task/harness is the runtime."
      },
      {
        question: "A distributor sorts 400 invoices nightly against a clear rule and once a week judges a complex vendor dispute. Which model choice follows the ladder of tiers?",
        options: [
          "The top-tier model for both tasks",
          "The cheapest model for both tasks",
          "A small, fast model to sort nightly, and a capable model for the weekly dispute",
          "A balanced model to sort and the smallest model for the dispute"
        ],
        answer: 2,
        explanation:
          "Use small, fast models for high-volume rule sorting and reserve capable models for lower-frequency complex judgment."
      },
      {
        question: "Why put repeatable task steps in a Skill rather than inside Project instructions?",
        options: [
          "Project instructions cannot hold text",
          "Project instructions load into every conversation, whereas a Skill loads only when that task comes up and isn't tied to one project",
          "Skills automatically pay invoices without approval",
          "Skills cannot be read across platforms"
        ],
        answer: 1,
        explanation:
          "Skills stay focused, save context on unrelated chats, and remain portable outside a single vendor's project."
      },
      {
        question: "Which statement is true about a valid first draft of a Role Contract?",
        options: [
          "It is a binding legal contract between your firm and Anthropic",
          "The Owner may be a department like 'Finance Team'",
          "Vendor and model names appear ONLY under Runtime needs, and Authority is written as action verbs",
          "It must contain the full text of every company policy inside Knowledge sources"
        ],
        answer: 2,
        explanation:
          "A Role Contract is a portable 1-page business definition (not a legal contract), names one human owner, uses verb authority, and isolates vendor/model details to Runtime needs."
      },
      {
        question: "In a ChatGPT app that still displays separate Chat and Work tabs, why must you record where and which model a worker uses?",
        options: [
          "Work cannot adjust reasoning effort",
          "Chat and Work use different model lists",
          "Chat models only exist via raw API",
          "Projects lock one model across all OpenAI accounts"
        ],
        answer: 1,
        explanation:
          "As noted in 2.5's check, when Chat and Work are separate tabs they maintain separate model selections (unlike Claude's unified picker)."
      }
    ]
  });
})();
