(function () {
  window.EXAM_GUIDE_DATA.chapters["01"].push({
    id: "ch01",
    number: 1,
    title: "The New Way of Working",
    sourceRange: "Files 002–011",
    hook: "Why handing an AI a whole job replaced one-off chat prompts, and what stays your responsibility.",
    phase1: {
      coreLesson:
        "The biggest change in 2026 isn't smarter chat replies. It's that AI desktop apps now run whole multi-step jobs on a temporary computer while you set the finish line, limit permissions, and check the finished file.",
      plainSummary: [
        "Before 2026, most people typed a question, read a reply, and copied text by hand. Anthropic and OpenAI rebuilt Claude and ChatGPT so the app takes a whole assignment and works through it step by step.",
        "Instead of answering in one shot, the app reads your files, opens a browser, writes small programs to do exact math, and returns a finished document, spreadsheet, or slide deck. Some tasks keep running even after you close your laptop.",
        "Because the AI handles the execution, your main skill changes too. Writing clever chat questions matters less than writing a clear brief, locking down what the AI is allowed to touch, and checking the numbers yourself."
      ],
      realWorldAnchor:
        "Brightline Wholesale Supply has 15 unpaid supplier invoices every Friday. Instead of asking an AI to explain accounting rules, you hand it the Invoices folder, version 3 of the payment policy, and a checking program. It marks each invoice pay, hold, or ask, while a separate payment system blocks the AI from actually sending any money.",
      takeaways: [
        "An AI Worker platform gives the AI a computer, your files/apps, permission limits, and a way for you to check the result.",
        "A good brief has four parts: Outcome (with a \"Done when\" line), Context, Format, and Constraints.",
        "Words in a brief tell the AI what it should do; permissions and system locks decide what it can actually do.",
        "Passing checks proves the work is done, not that the AI has permission to act on it."
      ]
    },
    phase2: {
      quickFacts: [
        { value: "4 Parts", label: "Brief structure: Outcome, Context, Format, Constraints" },
        { value: "Oct 6, 2026", label: "Pro/Max/Ultra Claude tasks moved to cloud by default" },
        { value: "9.5 / 10", label: "Dr. Gilsdorf loop target score across 3 grading areas" },
        { value: "30 Days", label: "Anthropic default retention for Incognito chats" },
        { value: "5 Classic", label: "Max classic projects on Free Claude plan (no coordinator)" },
        { value: "1 Week", label: "Inactive project threads auto-mark as Resolved" }
      ],
      definitions: [
        {
          term: "AI Worker",
          meaning:
            "An AI system that holds a role and does recurring work inside limits you set. Handing over one whole job is the first step toward one."
        },
        {
          term: "AI Worker platform",
          meaning:
            "The book's term for rebuilt apps like Claude and ChatGPT. Beyond the model, they supply a computer to work on, access to your files and apps, permission limits, and review tools."
        },
        {
          term: "Agentic",
          meaning:
            "Capable of acting step by step on its own toward a goal you set, rather than stopping after one text reply."
        },
        {
          term: "Brief (Prompt)",
          meaning:
            "One message handing over a whole job. Guides and Anthropic certification exams often call this the prompt."
        },
        {
          term: "Success criteria (\"Done when\")",
          meaning:
            "The finish-line sentence inside the Outcome part of a brief. It gives the worker a concrete test so it knows when to stop."
        },
        {
          term: "Virtual machine (borrowed desk)",
          meaning:
            "A separate, isolated computer simulated in software on vendor servers where cloud jobs run, rather than on your own laptop."
        },
        {
          term: "Incognito chat",
          meaning:
            "Ghost-icon chat in Claude. Not kept in history, adds nothing to memory, and excluded from training, though Anthropic retains a copy for 30 days by default."
        }
      ],
      concepts: [
        {
          title: "1. The Four Parts of a Good Brief (In Order)",
          summary: "Notice that step-by-step instructions (\"how to work\") are intentionally left out; you specify the target and rules.",
          bullets: [
            "Outcome: what you want back, ending with a sentence starting with \"Done when...\" (e.g., every invoice marked pay/hold/ask and total matches the checking program).",
            "Context: who the work is for and which exact sources to use (e.g., Dave the controller, the Invoices folder, version 3 of the payment policy).",
            "Format: the shape of the deliverable (one row per invoice) plus a note listing what checks found and anything the AI could not verify.",
            "Constraints: rules and stopping points, such as marking risky bills \"ask\" and never approving or sending a payment."
          ]
        },
        {
          title: "2. Where the Work Happens (Borrowed Desk & Plan Rules)",
          bullets: [
            "Clean-desk rule: Claude gives each cloud session its own temporary computer and deletes it when the session ends. Anything you want to keep must come back as a saved file.",
            "ChatGPT difference: runs on separate computers too, but may reuse the same computer across tasks or swap it while preserving saved work.",
            "Local access rule: a borrowed cloud computer cannot reach your laptop when the desktop app is closed. Only folders added under Settings > Trusted folders are reachable when open, and opened files still cross to Anthropic servers.",
            "Plan defaults (as of Nov 2026): on Pro, Max, and Ultra, every new Claude task since Oct 6, 2026 runs in the cloud. On Team and Enterprise, local VMs still exist (Apple Virtualization on Mac, Hyper-V on Windows); cloud is on by default for Team and off by default for Enterprise.",
            "Two folder safety rules: Claude asks before permanently deleting a file (except during screen-based computer use), and local tasks with restricted internet can download from code sites like GitHub but cannot upload to them."
          ]
        },
        {
          title: "3. Work in a Project (One Coordinator, Many Threads)",
          bullets: [
            "Four project parts: the Project coordinator conversation (answers quick questions directly, splits new work into jobs), Threads (separate sessions running jobs in parallel), Standing context (instructions, memory, files/repos), and the Overview pane (thread states: Working, Waiting on you, Idle, plus Context tab for files).",
            "Where to reply: send new work or general changes in the main project conversation; answer approvals or steer a specific job inside that thread's own message box. Typing \"go ahead\" in the main chat leaves a waiting thread stuck.",
            "Preferences vs. rules: telling the coordinator \"run at most two threads\" saves a preference in memory, not an enforced lock. Hard rules for every thread belong in Project instructions.",
            "Three cost controls in Project settings: Usage (per-thread usage), General (model, effort, and \"Continue threads automatically when usage limits reset\"), and Advanced (Pause stops the conversation and every cloud thread at once)."
          ]
        },
        {
          title: "4. The Panaversity 5-Step Method & Risk Scaling",
          bullets: [
            "Step 1: Understand and define the problem (roughly the first 10% of the job).",
            "Step 2: Set up a safe environment (GitHub repo, local copy via GitHub Desktop, Claude project with least access, plain Markdown/CSV files so line diffs stay readable, and never commit passwords).",
            "Step 3: Write the four-part brief with pass/fail checks.",
            "Step 4: Improve using the Dr. Gilsdorf method (named after Zia Khan's MBA professor at ASU).",
            "Step 5: Human check and manual commit (for teams: push to branch, open pull request, second person reviews before merging to protected main).",
            "Risk scaling: Routine work (notes, quick emails) needs a short brief and quick read. Professional work (reports, chapters, client deliverables) uses all 5 steps + second AI review. High-risk work (payments, private data) adds automated tests and security checks before qualified sign-off."
          ]
        },
        {
          title: "5. The Dr. Gilsdorf 6-Step Improvement Loop",
          bullets: [
            "1. Claude writes the first draft on the best available model.",
            "2. Claude runs pass/fail checks and grades itself out of 10 on three areas: accuracy, quality, and how easy it is for a beginner to understand.",
            "3. Claude iterates in capped rounds (for example, max 3) until every check passes and all three grades reach 9.5/10.",
            "4. A second AI (ChatGPT, ideally via Codex reading the local folder) reviews the draft and source blindly without seeing Claude's grades.",
            "5. Feedback goes back to Claude to weigh, fix valid issues, and rerun checks.",
            "6. A human checks facts against primary sources and makes the release decision. A 9.8 grade never overrides a failed check, and failed safety/legal checks always stop the work."
          ]
        },
        {
          title: "6. Four Responsibilities That Stay Yours + Setup Choices",
          bullets: [
            "Rule 1: Keep the brief short; put full rules in a named, readable document (e.g., payment-policy-v3.md).",
            "Rule 2: Passing checks is evidence the work is done, never permission to pay or send.",
            "Rule 3: Words in a brief cannot block an action; permissions and external systems enforce blocks.",
            "Rule 4: When a vendor updates the model, retest your existing briefs against their \"Done when\" line.",
            "Privacy setup before first message: check Training (Privacy > Help improve our AI models; turning off applies only to new chats) and Memory (editable topic notes). Pick Manual under the message box so Claude asks before using a new tool or opening a new site."
          ]
        }
      ],
      tables: [
        {
          title: "Claude vs. ChatGPT vs. OpenCode (Starter View)",
          headers: ["Feature", "Claude", "ChatGPT", "OpenCode"],
          rows: [
            ["Starting a whole job", "Just ask; Claude decides when a task is needed", "Turn on the Work switch above the message box", "Ask the coding agent"],
            ["Technical / code tool", "Code tab (Claude Code)", "Codex", "Terminal / editor"],
            ["Deliverables", "Docs, Slides, Design, Sheets, Data, Whiteboards", "Docs, spreadsheets, presentations, simple Sites", "Files and code"],
            ["Laptop closed", "Cloud jobs continue; local-folder jobs pause", "Cloud jobs can continue (verify once per workflow)", "Runs locally unless self-hosted"],
            ["Free plan access", "Chat: Yes | Folders: No | Built-in browser: No | Code tab: No", "Chat: Yes | Folders: Some | Browser: Undocumented | Codex: Some", "Open-source; bring your own model/API"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: Brief vs. Permissions",
          body: "Exam distractors often claim a brief stops the AI from paying a bill. Wrong: the brief tells the AI what it SHOULD do; permissions and external system locks decide what it IS ABLE to do."
        },
        {
          title: "Trap: \"Steps\" in the 4-Part Brief",
          body: "The four parts are Outcome, Context, Format, and Constraints. \"The steps\" (the order to work in) is the classic wrong MCQ option."
        },
        {
          title: "Trap: Passing Checks = Ready to Pay",
          body: "Passing every check gives evidence that the work is finished, NOT authority to execute payments or skip human review on \"ask\" items."
        },
        {
          title: "Trap: Coordinator Report vs. Source Check",
          body: "A project coordinator's update is a summary of a summary. Also, approving a waiting thread in the main project chat does nothing; you must approve inside that thread's own box."
        },
        {
          title: "Trap: Turning Off Training Protects Confidential Files",
          body: "Even with model training turned off, confidential work files should still be kept out unless company rules and proper enterprise controls allow them."
        }
      ]
    },
    mcqs: [
      {
        question: "According to Chapter 1, what is the main change in the 2026 Claude and ChatGPT desktop apps?",
        options: [
          "The model writes longer answers to single questions",
          "The apps can now do whole multi-step jobs on their own",
          "The apps no longer need a person to verify the result",
          "Every feature is now free on all plans"
        ],
        answer: 1,
        explanation:
          "While models also improved, the main shift is that the apps take a whole job, run tools and small programs step by step, and hand back finished work for you to check."
      },
      {
        question: "Which of these is NOT one of the four parts of a good brief?",
        options: [
          "The outcome (ending with a \"Done when\" sentence)",
          "The context (who it is for and what files to use)",
          "The steps (the exact order of actions to take)",
          "The constraints (limits and what needs approval)"
        ],
        answer: 2,
        explanation:
          "The four parts are Outcome, Context, Format, and Constraints. You describe the goal and limits rather than micromanaging every step."
      },
      {
        question: "What is the exact difference between a brief and permissions?",
        options: [
          "They are two words for the same setting",
          "The brief says what the worker should do; permissions decide what it is able to do",
          "Permissions are only for billing, while the brief blocks risky actions",
          "The brief blocks actions automatically, while permissions suggest next steps"
        ],
        answer: 1,
        explanation:
          "Words in a brief are only instructions. Permissions and external systems enforce what the AI can actually execute."
      },
      {
        question: "In a Claude Project, you send one message with two unrelated jobs and one quick question. What usually happens?",
        options: [
          "Claude asks you to split the message into three separate chats first",
          "Claude runs all three one by one inside the main conversation",
          "Claude answers the quick question in the conversation and starts one thread per job",
          "Claude opens three threads, including one for the quick question"
        ],
        answer: 2,
        explanation:
          "Quick factual questions are answered directly in the project conversation, while distinct jobs spin out into parallel threads."
      },
      {
        question: "Why does the Panaversity team ask ChatGPT to review Claude's finished draft?",
        options: [
          "Claude is blocked from grading its own work",
          "A second AI review lets the team skip human reading",
          "A different AI often catches gaps and blind spots the first AI missed",
          "ChatGPT is always newer than Claude"
        ],
        answer: 2,
        explanation:
          "An independent second AI (reviewing blindly without seeing Claude's scores) surfaces errors Claude missed, though a human still checks sources before committing."
      },
      {
        question: "In the Brightline payment run, every automated check passes. What does that establish?",
        options: [
          "The AI Worker may now send the bank payments",
          "Dave no longer needs to review the \"ask\" invoices",
          "You have evidence the work is done, not permission to pay",
          "The payment policy file can be retired"
        ],
        answer: 2,
        explanation:
          "Rule 2 of what stays your responsibility: passing checks gives evidence of completion, never permission to act."
      },
      {
        question: "You switch Claude's message box from Auto to Manual. How does Claude behave?",
        options: [
          "It stops doing tasks and only answers text questions",
          "It asks before using a new tool or opening a new website",
          "It runs automated safety checks silently before every step",
          "It deletes temporary local files without asking"
        ],
        answer: 1,
        explanation:
          "Manual mode pauses to ask before using a new tool or visiting a new site (though it doesn't ask again to edit an artifact it just created in the same chat)."
      },
      {
        question: "On a paid personal Claude plan (Pro, Max, or Ultra), where do new tasks run since October 6, 2026?",
        options: [
          "Always on your local laptop CPU",
          "In the cloud on Anthropic's servers, with no local toggle",
          "Shared on one giant multi-customer computer",
          "Inside Incognito memory only"
        ],
        answer: 1,
        explanation:
          "Since Oct 6, 2026, all new tasks on Pro, Max, and Ultra run in the cloud; local VMs remain an org-controlled option on Team and Enterprise."
      }
    ]
  });
})();
