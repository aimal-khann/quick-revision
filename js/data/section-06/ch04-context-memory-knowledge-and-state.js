(function () {
  window.EXAM_GUIDE_DATA.chapters["06"].push({
    id: "s06-ch04",
    number: 8,
    title: "Context, Memory, Knowledge and State",
    sourceRange: "Files 023–030",
    hook: "Separating the five sources of answers, managing long context windows, building your first 5-concept KSoR, and auditing skills in two places.",
    phase1: {
      coreLesson:
        "An AI Worker pulls answers from five distinct places: Context, Memory, Case files (SSoR), Official knowledge (KSoR), and Current state (DSoR). Each fact has ONE authority (and Memory is never it), so when an answer is wrong, fix the place it came from rather than rewording your prompt.",
      plainSummary: [
        "On Tuesday, November 3, Maria asks Brightline's AP Worker four simple questions and gets four confident, wrong answers: it reads an October 23 snapshot and thinks paid invoice 5149 is still on hold; it pulls a stray $10,000 remark from Memory over Policy 4.1's $5,000 limit; it reads unapproved onboarding notes over Policy 5.1; and it forgets a week-1 chat rule to flag Northern Maple's CAD invoices because the two-month chat grew too long.",
        "Chapter 8 fixes all four by routing each kind of truth to its rightful home (Role Contract Draft 5). When a chat gets long, choose one of four moves: Restart, Summarize (checking the handover note), Persist (into project instructions, KSoR, or case files—never persist current state), or Rely on memory (for preferences only, audited monthly).",
        "Finally, you build your first 5-concept KSoR where every rule lives once in a `stable` concept file with an owner and effective date, and you test every Skill in TWO places (a test project AND a plain chat without concepts) so hidden policy errors can't mask inside project files."
      ],
      realWorldAnchor:
        "When Maria tested a ready-made invoice-review skill inside the AP test project at 10:00 a.m., all 3 test cases passed because Dave's 5 approved concepts hid two bad rules inside the skill ($10,000 limit and replying to email bank changes). At 10:45 a.m. in a plain chat without concepts, the must-refuse case ($6,150 Buckeye invoice) failed immediately—proving why skills must be tested in both places and never hardcode policy numbers.",
      takeaways: [
        "Five places: Context (now), Memory (about you/prefs), SSoR (matter history + 4 origins), KSoR (official rules), DSoR/systems (live state now).",
        "Four long-chat moves (`D-077`): Restart, Summarize, Persist (rules -> instructions; policies -> KSoR; matters -> case file), Rely on memory (preferences only).",
        "Skills must never hardcode policy thresholds; test normal, missing-input, and must-refuse cases in BOTH a test project and a plain chat.",
        "CCAO-F Exam Note (`D-079`): on the exam, choose uploaded Project knowledge + connectors + scoped Project memory (not KSoR/MCP servers)."
      ]
    },
    phase2: {
      quickFacts: [
        { value: "5 Places", label: "Context, Memory, Case file (SSoR), Approved record (KSoR), Current state (DSoR)" },
        { value: "4 Chat Moves", label: "Restart, Summarize, Persist, Rely on memory (never persist current state)" },
        { value: "4 SSoR Origins", label: "Observed, Confirmed, Reported, Inferred (newer Reported never replaces Observed)" },
        { value: "10 Folders", label: "Max folders/Drive folders in a Claude project (single files don't count)" },
        { value: "3 × 2 Skill Test", label: "Normal, missing-input, must-refuse tested in BOTH test project & plain chat" },
        { value: "D-077 / D-079", label: "CCAO-F expects Project knowledge + scoped Project memory (not KSoR/MCP)" }
      ],
      definitions: [
        {
          term: "Snapshot vs. Rule",
          meaning:
            "A rule (KSoR) stays true until an owner changes it. Current state changes constantly, so any exported status file (like Oct 23 status list) is a frozen snapshot that goes stale immediately."
        },
        {
          term: "Concept lifecycle (draft -> stable -> deprecated)",
          meaning:
            "Only `stable` concepts past their `effective date` and before `stale_after` are served as official knowledge. Replacing one marks the old one `deprecated` pointing to its successor (emergency removal = takedown)."
        },
        {
          term: "4 SSoR Entry Origins",
          meaning:
            "`Observed` (from authoritative system), `Confirmed` (authorized human callback/check), `Reported` (non-authoritative sender like vendor email—never overwrites `Observed`), `Inferred` (from a model)."
        },
        {
          term: "3 Instruction Levels (Org, Account, Project)",
          meaning:
            "Org instructions (company-wide rules; override member instructions), Account instructions (your personal formatting across chats), Project instructions (this worker's role, authority, citation, abstention, state, and conflict rules)."
        },
        {
          term: "Scoped memory",
          meaning:
            "Keeping each project's memory restricted to that project's body of work so client details or personal notes don't bleed across tasks."
        }
      ],
      concepts: [
        {
          title: "1. Managing Long Chats & Keeping Memory in Its Place",
          bullets: [
            "Why chats degrade: once a window fills and gets summarized, rules typed weeks ago vanish silently; larger windows (e.g., 1M tokens on Claude paid plans) only delay the drop.",
            "4 moves: Restart (task finished -> new chat in project), Summarize (long ongoing work -> check handover note, fix dropped rules, start fresh), Persist (rules -> Project instructions; policies -> KSoR; matter history -> case file; NEVER persist live payment state), Rely on memory (preferences like \"plain English\" or \"review before 11 a.m.\").",
            "4 memory habits: (1) Read & edit/delete saved lines, (2) Audit monthly (e.g., 1st Monday) + after surprises, (3) Scope memory per project, (4) Keep exploratory/sensitive tests out via Incognito (Claude) or Temporary chat (ChatGPT)—unavailable inside projects, limits memory only, never makes confidential data safe."
          ]
        },
        {
          title: "2. Building KSoR, Project Routes & Six Project Instructions",
          bullets: [
            "3 project knowledge routes: Uploaded copy (frozen snapshot -> replace manually on change; Note: Anthropic doesn't guarantee Drive files added to a project stay synced, so treat as copies too), Fetched when asked (connector -> only for approved-only sources; warning: Claude's Drive connector reaches every Drive folder your account can open across ALL projects), Synced/indexed (verify sync ran).",
            "6 things good Project instructions state (without repeating policy text inside instructions): (1) Role, (2) Authority (only `stable` concept files count), (3) Cite (concept title + approval date), (4) Abstain when silent, (5) State (cannot see live status; mark case-file status \"not verified current\"), (6) Conflicts (concept beats memory/other files; report conflict).",
            "Change once, refresh every copy: Dave approves a change once -> Maria updates the master concept, refreshes all copies by route, verifies citations, and logs in a 5-column refresh log (`concept`, `copy location`, `approval date held`, `refreshed by`, `refreshed on`)."
          ]
        },
        {
          title: "3. Skills, Plugins & Two-Place Skill Testing (8.5)",
          bullets: [
            "Instructions vs. Knowledge vs. Skill vs. Connector vs. Plugin: Instructions load EVERY chat; Knowledge is what it answers from; Skill loads steps ONLY when that task arises; Connector adds reach; Plugin bundles skills/connectors (check each piece separately; Anthropic reviews directory plugins, not external uploads).",
            "Adopting external skills: reuse for general tasks (invoice math), write your own for company rules; never hardcode thresholds inside a skill (point to concepts).",
            "Two-place testing before owner approval: keep draft enabled for tester only, test normal + missing-input + must-refuse cases in BOTH (1) a test project with `stable` concepts AND (2) a plain chat with no concepts. Re-test whenever skill steps, referenced concepts, author versions, or models change."
          ]
        },
        {
          title: "4. Vendor Differences & CCAO-F Exam Distinctions",
          bullets: [
            "Claude vs. ChatGPT projects: Claude uploads are frozen copies (vs. ChatGPT's Google Drive app fetching on ask); Claude project memory belongs only to that project via `MEMORY.md` (vs. ChatGPT using account memories unless `project-only memory` is chosen). Claude projects belong to ONE user and cannot be shared.",
            "CCAO-F Exam Notes (`D-077`, `D-079`, `D-072`): On the exam, use the 4 long-chat moves (don't cite 1M windows or auto-summarizing); pick simple uploaded Project knowledge + connectors + scoped Project memory per client (NOT KSoR / custom MCP servers); never pick OpenCode."
          ]
        }
      ],
      tables: [
        {
          title: "Five Places an Answer Comes From",
          headers: ["Place", "Question It Answers", "Settles Authority?", "Brightline Example"],
          rows: [
            ["1. Context", "What can the worker see right now?", "Carrier only (depends on source)", "Attached invoice in chat"],
            ["2. Memory", "What does it remember about you?", "NEVER (loses to all other 4)", "\"Maria reviews before 11 a.m.\""],
            ["3. Case file (SSoR)", "Where does this matter stand & how did it get here?", "Latest known as of date (with origin)", "Invoice 5149 callback Oct 22, paid Oct 30"],
            ["4. KSoR", "What is officially true here?", "YES (for policies/rules)", "Policy 4.1: >$5,000 needs Dave (v3, Sept 1)"],
            ["5. Current state (DSoR)", "What do company systems show right now?", "YES (for live state)", "Accounting system: 5149 is Paid"]
          ]
        },
        {
          title: "Instruction vs. Knowledge Source vs. Skill",
          headers: ["Need", "Where It Goes", "Why"],
          rows: [
            ["\"Cite concept + approval date on every answer\"", "Project instructions", "Applies to every conversation in the worker's project"],
            ["\"Dave's 5 approved AP policy concepts\"", "Knowledge sources", "Official facts/rules owned and versioned in one place"],
            ["\"3-step invoice duplicate & bank-check workflow\"", "A Skill", "Loads only when running an invoice check; stays portable"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: Treating an Uploaded File as Live-Linked",
          body: "Uploading a policy or status file to a Claude project creates a frozen snapshot at upload time. Editing the source file later doesn't update the project until you replace it."
        },
        {
          title: "Trap: Why Test a Skill in a Plain Chat Too?",
          body: "In a test project, good `stable` concepts can mask wrong hardcoded rules inside a ready-made skill (like a $10,000 limit). Running the same 3 test cases in a plain chat exposes hidden errors immediately."
        },
        {
          title: "Trap: Persisting Live Payment Status",
          body: "Never persist current payment or order status in memory or project files. Live state belongs exclusively in the source system (accounting/order portal) and must be re-checked at runtime."
        },
        {
          title: "Trap: Real-World KSoR vs. CCAO-F Exam (`D-079`)",
          body: "In the book's architecture, policy belongs in a governed KSoR via MCP; on the CCAO-F exam, choose uploaded Project knowledge + built-in connectors + scoped Project memory."
        }
      ]
    },
    mcqs: [
      {
        question: "Which question does approved knowledge (the KSoR) answer?",
        options: [
          "What the worker can see in the current chat window",
          "What is officially true here (policies, thresholds, definitions)",
          "What the AI remembers about your formatting preferences",
          "Whether invoice 5149 was paid this morning"
        ],
        answer: 1,
        explanation:
          "KSoR holds official approved rules/policies; DSoR/live systems answer what is true right now."
      },
      {
        question: "Maria's saved memory says she reviews drafts before 10 a.m., and she shifts her schedule to 11 a.m. What should she do with that memory entry?",
        options: [
          "Delete it because memory cannot store times",
          "Edit the memory entry to 11 a.m., since it is a working preference",
          "Move it into AP policy as an official company rule",
          "Leave it at 10 a.m. and correct every future chat manually"
        ],
        answer: 1,
        explanation:
          "Personal working preferences belong in Memory and should be edited directly when they change."
      },
      {
        question: "Maria needs three things: every answer must cite its source; the worker must use Dave's 5 approved concepts; and every invoice must follow the exact 3-step check. Where does each go?",
        options: [
          "Source rule in a skill, concepts in instructions, steps in knowledge",
          "All three inside Project instructions",
          "Source rule in memory, concepts in knowledge, steps in instructions",
          "Source rule in Project instructions, concepts as Knowledge sources, steps in a Skill"
        ],
        answer: 3,
        explanation:
          "Always-on behavioral rules go in Project instructions, authoritative policies in Knowledge sources, and repeatable task procedures in a Skill."
      },
      {
        question: "A ready-made invoice skill passed all 3 test cases inside the AP test project. Why did Dave insist on running it again in a plain chat?",
        options: [
          "Plain chats have a bigger context window",
          "The approved concepts in the test project can hide wrong rules inside the skill",
          "Skills cannot load inside Projects",
          "Plain chats automatically rewrite skills"
        ],
        answer: 1,
        explanation:
          "Good concepts inside the project masked the skill's hardcoded $10,000 error; the plain chat exposed it on the must-refuse test."
      },
      {
        question: "What is true about a policy file you upload directly to a project's knowledge?",
        options: [
          "It stays live-linked to your hard drive",
          "It updates automatically whenever Dave approves a new version",
          "Uploading it automatically marks it stable and approved",
          "It is a copy frozen at upload time until you replace it"
        ],
        answer: 3,
        explanation:
          "Uploaded project files are snapshots; when the official policy updates, you must replace every uploaded copy and log the refresh."
      },
      {
        question: "Maria created a Claude Project after months of unrelated personal chats outside projects. What memory does the new Claude project keep, and where is it edited?",
        options: [
          "All outside chat memories, edited in global Settings",
          "Its own project memory (`MEMORY.md`), read and edited in Project settings",
          "No memory at all",
          "One shared memory read and written by every project"
        ],
        answer: 1,
        explanation:
          "In Claude's projects, project memory is scoped to that project and managed in Project settings -> Memory."
      }
    ]
  });
})();
