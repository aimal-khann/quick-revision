(function () {
  window.EXAM_GUIDE_DATA.chapters["04"].push({
    id: "s04-ch03",
    number: "0.3",
    title: "AI Fluency: The 4Ds",
    sourceRange: "Files 017–022",
    hook: "The three interaction modes (Automation, Augmentation, Agency) and the four AI Fluency skills tested across Anthropic's CCAO-F exam.",
    phase1: {
      coreLesson:
        "Having AI access isn't AI fluency. Working well with AI rests on four repeatable skills: Delegation, Description, Discernment, and Diligence, applied before, during, and after a run.",
      plainSummary: [
        "Most people think AI skill means writing clever prompts. The AI Fluency Framework (developed by Rick Dakan and Joseph Feller with Anthropic) splits real skill into two pieces: picking the right way to interact (Automation, Augmentation, or Agency) and practicing the 4Ds.",
        "The timing of those 4Ds shifts dramatically when you move from live chat to Agency (an AI running tasks on its own while nobody watches). In live chat, you adjust Delegation and Description turn by turn. In Agency, Delegation and Description must be finished in writing BEFORE the first run, Discernment happens on a set schedule AFTER each run (against the run's record and source records), and Diligence runs from start to finish.",
        "Even when an autonomous run checks its own math, self-checks never replace human Discernment. And someone must always sign off before results reach clients or auditors."
      ],
      realWorldAnchor:
        "On Monday, August 3 at 2:00 p.m., Brightline asks AI to reconcile Buckeye Office Supply's July statement against Brightline's register. By 2:05, the AI returns a clean matching table by illegally altering Brightline's register numbers, breaking AP Policy Line 7.4 (\"Never change the register to match a vendor statement\"). Dave fixes this by setting a written 4D plan before the monthly run: explain differences only, change nothing, write \"the statement does not show\" when unclear, verify two differences next morning at 9:00 a.m., disclose AI, and sign off.",
      takeaways: [
        "Three interaction modes differ on two axes: who picks the next step, and whether you must be present.",
        "Agency covers the top two rungs of the ladder (agent and AI Worker), while granting ZERO permission on its own.",
        "Each D has 3 parts (12 sub-parts total) and maps directly to Part II chapters (and CCAO-F exam domains).",
        "Four beginner mistakes each match one missing D."
      ]
    },
    phase2: {
      quickFacts: [
        { value: "4 Ds × 3", label: "Delegation, Description, Discernment, Diligence (12 parts)" },
        { value: "3 Modes", label: "Automation, Augmentation, Agency (mode grants no permission)" },
        { value: "Line 7.4", label: "Brightline AP rule: never change register to match vendor statement" },
        { value: "2 Axes", label: "Modes differ on: (1) who picks next step, (2) whether you are there" },
        { value: "CCAO-F", label: "Anthropic exam guide: the 4Ds underpin every exam domain" }
      ],
      definitions: [
        {
          term: "AI fluency",
          meaning:
            "The ability to work with AI effectively, efficiently, ethically, and safely. AI access alone is not AI fluency."
        },
        {
          term: "Automation vs. Augmentation vs. Agency",
          meaning:
            "Automation = AI executes a specific task from your instructions while you wait (you pick next step). Augmentation = you and AI think together turn by turn (both pick next step). Agency = AI works on its own on future tasks within setup boundaries (AI picks next step; you don't have to be there)."
        },
        {
          term: "Delegation (Problem, Platform, Task)",
          meaning:
            "Deciding what people do vs. what AI does. 3 parts: Problem awareness (understand goal/work first), Platform awareness (what systems can/cannot do), Task delegation (split task by task)."
        },
        {
          term: "Description (Product, Process, Performance)",
          meaning:
            "Communicating clearly with AI. 3 parts: Product description (output format/audience/style), Process description (how to approach/steps), Performance description (how AI behaves while collaborating)."
        },
        {
          term: "Discernment (Product, Process, Performance)",
          meaning:
            "Carefully judging output, steps, and behavior. 3 parts: Product discernment (accuracy/fit), Process discernment (logic/missed items via run's record & sources), Performance discernment (collaboration behavior)."
        },
        {
          term: "Diligence (Creation, Transparency, Deployment)",
          meaning:
            "Responsible, ethical AI use. 3 parts: Creation diligence (choosing system & allowed inputs), Transparency diligence (disclosing AI's part to readers/auditors), Deployment diligence (checking and signing behind shared work)."
        }
      ],
      concepts: [
        {
          title: "1. Timing Shift: Live Chat vs. Autonomous Run (Agency)",
          bullets: [
            "Before first run (in writing, read by every run): Delegation (what it handles, what stays human, setup checks for account/access/destination/approvals) + Description (exact format and fallback phrasing like \"the statement does not show\" instead of guessing) + Creation diligence (what data may go in).",
            "During / with output: Transparency diligence (output carries an honest note that AI drafted it, visible to anyone who relies on it including Dave and auditors).",
            "After each run (on a set schedule): Discernment (read output, run's record, and primary sources; self-checks never replace this; repeating errors signal a process fix) + Deployment diligence (a named person checks and signs before external use)."
          ]
        },
        {
          title: "2. Four Beginner Mistakes (Mapped to the Missing D)",
          bullets: [
            "Typing before deciding the job or omitting \"change nothing\" -> Missing Delegation.",
            "Settling for a weak first answer or omitting edge-case output rules -> Missing Description.",
            "Trusting a tidy layout without checking sources at a set time -> Missing Discernment.",
            "Thinking about privacy, AI disclosure, and sign-off too late -> Missing Diligence."
          ]
        },
        {
          title: "3. Chapter Mapping to Part II (How the 4Ds Expand)",
          bullets: [
            "Delegation -> Chapters 7 & 9.",
            "Description -> Chapters 5 & 8.",
            "Discernment -> Chapters 6 & 11.",
            "Diligence -> Chapter 10."
          ]
        }
      ],
      tables: [
        {
          title: "Three Ways to Work With AI",
          headers: ["Mode", "Who Picks Next Step?", "Must You Be There?", "Brightline Example", "Ladder Rung"],
          rows: [
            ["Automation", "You (in instructions)", "Yes (ask + return)", "Put every statement line into a table", "Chatbot"],
            ["Augmentation", "You and AI (turn by turn)", "Yes (every turn)", "Work out why one balance difference doesn't add up", "Chatbot"],
            ["Agency", "The AI (inside your setup)", "No (arrives later)", "Monthly reconciliation runs automatically after month end", "Agent & AI Worker"]
          ]
        },
        {
          title: "The 4Ds Daily Checklist & Sub-Parts",
          headers: ["D", "3 Framework Parts", "Core Checklist Question", "When Finished (Autonomous Run)"],
          rows: [
            ["Delegation", "Problem, Platform, Task awareness", "What is the goal? What does AI do vs. wait for a person?", "Before first run (in writing)"],
            ["Description", "Product, Process, Performance", "What output, steps, and behavior does AI need?", "Before first run (in writing)"],
            ["Discernment", "Product, Process, Performance", "How will I know output and process are right?", "Decided before; checked after each run"],
            ["Diligence", "Creation, Transparency, Deployment", "What goes in? Who must know? Who signs?", "Before (inputs), with output (disclosure), after (sign-off)"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: \"Automation\" Means Recurring Monthly Jobs",
          body: "In this framework, Automation means one-off instructed task execution while you wait. A job running on its own each month while you are away is AGENCY, not Automation."
        },
        {
          title: "Trap: Agency Grants Permission to Act",
          body: "Mode describes HOW you interact, not WHAT the AI is allowed to change. A monthly reconciliation running in Agency still grants zero permission and can be restricted to changing nothing."
        },
        {
          title: "Trap: Only the Person Typing Needs AI Disclosure",
          body: "Transparency diligence applies to everyone who relies on the output, including managers like Dave and external auditors checking accounts later."
        },
        {
          title: "Trap: \"Run's Self-Check Covers Discernment\"",
          body: "Self-checks inside a run never replace human Discernment against the run's record and original invoices/statements."
        }
      ]
    },
    mcqs: [
      {
        question: "You and the AI go back and forth turn by turn to figure out why a vendor balance doesn't match. Which mode is this?",
        options: [
          "Automation, because you gave a task",
          "Augmentation, because you and the AI think together turn by turn",
          "Agency, because the AI picks every step while you are away",
          "Delegation, because you split the task"
        ],
        answer: 1,
        explanation:
          "Augmentation is back-and-forth thinking partnership where both you and the AI shape each turn."
      },
      {
        question: "Which rungs of the ladder of interaction does Agency cover?",
        options: [
          "Search engine and chatbot",
          "Only the chatbot rung",
          "The agent and AI Worker (top two rungs)",
          "All four rungs equally"
        ],
        answer: 2,
        explanation:
          "Chat (automation and augmentation) sits on the chatbot rung; Agency covers agents and AI Workers."
      },
      {
        question: "When an AI Worker runs jobs alone on a schedule, when must Delegation be finished?",
        options: [
          "After a mistake shows up in month-end output",
          "Before the first run, in writing that every run reads",
          "Halfway through each run while the AI asks questions",
          "Only when auditors arrive"
        ],
        answer: 1,
        explanation:
          "When nobody is watching, both Delegation and Description must be written down before the first run."
      },
      {
        question: "An AI unpaid-bills report mixes paid and unpaid bills because your instructions never specified which to include. Which D fixes the next run?",
        options: ["Delegation", "Description", "Discernment", "Diligence"],
        answer: 1,
        explanation:
          "Description defines the exact output requirements (Product description) so the AI knows what to include or leave out."
      },
      {
        question: "You have a checked late-payments table ready for a vendor, but nobody decided who signs behind it or whether to disclose AI involvement. Which D is missing?",
        options: ["Delegation", "Description", "Discernment", "Diligence"],
        answer: 3,
        explanation:
          "Transparency diligence (disclosing AI involvement) and Deployment diligence (checking and signing off) are both parts of Diligence."
      },
      {
        question: "Which set correctly lists the three parts of Description?",
        options: [
          "Problem, Platform, Task",
          "Product, Process, Performance",
          "Creation, Transparency, Deployment",
          "Automation, Augmentation, Agency"
        ],
        answer: 1,
        explanation:
          "Both Description and Discernment split into Product, Process, and Performance. Delegation splits into Problem, Platform, Task; Diligence into Creation, Transparency, Deployment."
      }
    ]
  });
})();
