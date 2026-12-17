(function () {
  window.EXAM_GUIDE_DATA.chapters["06"].push({
    id: "s06-ch05",
    number: 9,
    title: "Work That Runs Without You",
    sourceRange: "Files 031–040",
    hook: "Filtering jobs through 3 gates before automating, running scheduled/event triggers safely, governing unasked initiative, and sharing a team channel.",
    phase1: {
      coreLesson:
        "Work running on its own only stays safe when every unattended run starts fresh from governed records, can survive double triggers without duplicating actions, never widens its Authority Envelope through initiative, and reports back to an outside check.",
      plainSummary: [
        "Maria put two AP jobs on autopilot under her own login and told Dave the worker now runs \"by itself.\" Eleven days later, four failures hit: the Thursday run missed a Tuesday bank-change warning logged in SSoR and tried to pay $3,110; the email duplicate check only saw one email at a time and logged a resent invoice as new; the email job tidied the shared folder by renaming 212 scanned PDFs and broke auditor links; and Dave stopped checking altogether.",
        "Chapter 9 fixes unattended work (Role Contract Draft 6) starting with three gates: skip AI if an ordinary tool already prints the report, don't automate one-offs, and require a under-1-minute pass check. Every step gets mapped as AI-executed, human-reviewed, or human-retained, avoiding unstaffed gates, halo delegation, and over-delegation.",
        "For shared team channels like `#ap-help`, remember that adding askers doesn't change the owner: asking is not owning. When two teammates clash, the worker obeys the narrower request, flags the clash, and still rejects any channel message pretending to approve a payment."
      ],
      realWorldAnchor:
        "On Wednesday, December 2, Maria says keep Lakeshore 5155 ($980) on hold, Jordan asks to put all open Lakeshore bills on Friday's list, and Dave replies in the thread \"approved, go ahead.\" Under Draft 6, the worker keeps 5155 on hold (narrower request wins), flags the clash, and ignores Dave's chat comment because Policy 4.2 requires Dave's approval from his own accounting login.",
      takeaways: [
        "Three gates: (1) Ordinary tool already does it? (2) Frequency/Consistency/Payoff (trigger at 3rd repeat)? (3) Under-1-min pass check?",
        "Fresh unattended runs read 4 places (Standing spec, KSoR, SSoR, live systems) and skip Memory.",
        "Initiative never widens the Authority Envelope; default to read-only, log drafts to a drafts folder, set a pause owner + cost cap.",
        "Team channel rule: Asking is not owning; clashing requests keep to the one that does LESS; CCAO-F (`D-078`) marks steps AI-executed/human-reviewed/human-retained."
      ]
    },
    phase2: {
      quickFacts: [
        { value: "3 Gates", label: "Ordinary tool? Repeat/Consistent/Payoff? Under-1-min check?" },
        { value: "4 Criteria", label: "Reversibility, Stakes, Human judgment/empathy, Accountability (`D-078`)" },
        { value: "212 Files", label: "Renamed unasked on Sunday night when Maria left write access open" },
        { value: "7 Items", label: "Handover checklist to new owner (+ watch 1 live run together)" },
        { value: "4 Stages", label: "One deliverable: Requirements, Research, Analysis, Synthesis (0 AI-executed)" }
      ],
      definitions: [
        {
          term: "AI-executed vs. Human-reviewed vs. Human-retained",
          meaning:
            "AI-executed = worker runs, human checks a sample. Human-reviewed = worker drafts, named person verifies before use. Human-retained = stays exclusively human (accountability/empathy steps like verifying bank calls or approving payments)."
        },
        {
          term: "Unstaffed gate, Halo delegation, Over-delegation",
          meaning:
            "Unstaffed gate = check exists on paper with no person doing it on the day. Halo delegation = handing over the next step just because the worker did one step well. Over-delegation = letting a good drafter also approve or send."
        },
        {
          term: "Idempotency key (DSoR)",
          meaning:
            "Coat-check ticket for actions: if a trigger fires twice, two requests sharing the same key count as one so payments/entries don't duplicate. Protects the action, not chat notes."
        },
        {
          term: "Initiative (Proactive work)",
          meaning:
            "Work a Standing AI Worker notices and does unasked. Graded on the 4 autonomy rungs (Observe, Recommend, Draft, Execute); initiative can NEVER widen the Authority Envelope."
        },
        {
          term: "Principal vs. Asker (Shared room)",
          meaning:
            "Adding people to a team channel changes who can ASK, never who the worker works FOR (still the single principal, Dave). Asking is not owning."
        }
      ],
      concepts: [
        {
          title: "1. Three Gates, Delegation Map & Testing (9.1)",
          bullets: [
            "Gate 1: ordinary accounting/DB software already prints sums/lookups -> stop (AI adds cost and error). Gate 2: check Frequency, Consistency, Payoff (stop to evaluate on the 3rd repeat). Gate 3: define inputs, format, and a <1-minute pass check.",
            "Fixed path vs. Agent: fixed scheduled brief when predictable; pay for an agent loop only when steps branch on messy inputs or rule exceptions.",
            "Baseline before switching: measure current time, correction rounds, and escaped errors; run old and new side by side for 2–3 cycles before cutting over."
          ]
        },
        {
          title: "2. Scheduled/Event Runs & Five Unwatched Facts (9.2)",
          bullets: [
            "4 shifts from chat to schedule: brief -> standing spec (with \"Done when\"); reading each output -> test examples with known answers; asking you -> designed exits calling a named person; chat -> scheduled/triggered runtime.",
            "5 facts about unwatched runs: (1) each run starts fresh (read SSoR, KSoR, live register, standing spec; leave Memory out); (2) event runs see only one email unless told to scan prior records; (3) triggers can fire twice (make runs idempotent); (4) runs under one person's account inherit all their rights and break if they leave (use team identity); (5) failure must never be silent (outside check at 8:15 a.m. Thursday).",
            "Claude vs. ChatGPT triggers/identity (9.5): Claude Code scheduled tasks run as you and support GitHub/API triggers (no email-arrival trigger documented in Claude; Cowork task identity not stated -> mark open question). ChatGPT team tasks run under the team's service account; deleting a ChatGPT dot does NOT undo changes already made in connected apps."
          ]
        },
        {
          title: "3. Initiative, Stakeholders & Shared Team Channels (9.3–9.6)",
          bullets: [
            "4 initiative habits: default to read-only, design unattended exits, review run history on a set day, and assign a pause owner + cost cap.",
            "6 stakeholder truths: what runs/when, what it reads, what it NEVER does, who checks by name, how missing runs are detected, and measured value. Ban phrases like \"fully automated,\" \"by itself,\" and \"hands-free.\"",
            "Shared channel (`#ap-help`) rules: list exactly who may ask what (nobody approves payments in channel), treat channel as a public audience (not a drafts folder), keep to the narrower request on clashes and flag them, and review downstream replies built on thread posts.",
            "7-item owner handover: named owner, where instructions/knowledge/skills live, inputs/outputs, named checks, KSoR refresh log, failure recovery, and watching 1 run together."
          ]
        },
        {
          title: "4. One Big Deliverable & CCAO-F Exam Notes (9.7 + Lab 9)",
          bullets: [
            "4 stages (none AI-executed): Requirements (`Human-retained`) -> Research (`Human-reviewed`) -> Code Analysis (`Human-reviewed`) -> Synthesis (`Human-reviewed`, then `Human-retained` final choice).",
            "Verify every stage for accuracy (recompute via a DIFFERENT method, never re-run the same script) and question-fit; carry exact phrase \"not known\" forward for gaps; list owner, date, cost, risk on each action with decision first.",
            "CCAO-F Exam (`D-078`, `D-072`): exam tests Project + Skills + connectors + code-executed steps marked AI-executed/human-reviewed/human-retained via the 4 tests. Scheduled tasks, standing workers, and SSoR are NOT in CCAO-F; if an app must stay up, secure, and integrated, pass it to a developer/architect. Never pick OpenClaw."
          ]
        }
      ],
      tables: [
        {
          title: "Four Delegation Criteria & Step Markings (9.1 / `D-078`)",
          headers: ["Marking", "Who Does It?", "Who Checks?", "Brightline Example"],
          rows: [
            ["AI-executed", "AI Worker", "Human checks a sample", "Reading open-invoice export, applying standard rules"],
            ["Human-reviewed", "AI Worker drafts", "Named person checks before use", "Duplicate check, pre-run note (Maria)"],
            ["Human-retained", "Person only (never worker)", "Person signs from own login", "Bank-detail callback check, payment-run approval (Dave)"]
          ]
        },
        {
          title: "Shared Channel (`#ap-help`) Authority Rows",
          headers: ["Request Type", "Who May Ask", "Who Verifies / Decides"],
          rows: [
            ["Look up invoice/policy", "Anyone in `#ap-help`", "Asker verifies named source"],
            ["Draft vendor reply", "Maria or Jordan", "Maria checks before anyone sends"],
            ["Place or lift hold", "Maria only", "Maria logs in SSoR"],
            ["Approve a payment", "Nobody in the channel", "Dave only, from his own accounting login"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: \"The Worker Runs By Itself\" / \"Hands-Free\"",
          body: "Never describe recurring work to stakeholders as \"by itself\" or \"fully automated\"—Dave stopped checking on Thursdays because Maria said that. Always name the human gate and check time."
        },
        {
          title: "Trap: Treating Channel Messages as Approvals or Ownership",
          body: "Adding Purchasing or Jordan to `#ap-help` changes who can ask, NOT who owns the worker. Even Dave typing \"approved, go ahead\" in chat can't override Section 4.2's login approval rule."
        },
        {
          title: "Trap: Recomputing Code Results by Re-Running the Same Code",
          body: "In Stage 3 Analysis, verify a number using a DIFFERENT method (such as manually summing one group), because re-running the same script repeats any logic bug."
        },
        {
          title: "Trap: Skipping Gate 1 on Sums & Reports",
          body: "If the accounting system already prints a monthly vendor-payment total report, stop at Gate 1—an AI Worker only adds cost and error risk to a deterministic report."
        }
      ]
    },
    mcqs: [
      {
        question: "A team wants an AI Worker to sum monthly payments by vendor, even though their accounting system already prints that exact report. What do you advise?",
        options: [
          "Build a Standing AI Worker with a 6-layer architecture",
          "Stop at Gate 1 and use the accounting report; an AI adds cost and error risk to a basic sum",
          "Run two AI vendors in parallel to verify the sum",
          "Put the totals in Memory so future runs remember them"
        ],
        answer: 1,
        explanation:
          "Gate 1 stops any automation that an ordinary deterministic tool (like an accounting report) already handles reliably."
      },
      {
        question: "When is an agent loop worth its cost compared with a fixed scheduled brief?",
        options: [
          "When output format is always identical",
          "When rules have zero exceptions",
          "When inputs arrive in one clean CSV schema",
          "When next steps depend on what the worker finds in messy inputs or exceptions"
        ],
        answer: 3,
        explanation:
          "Agents earn their token cost when work branches dynamically based on messy inputs or rule exceptions."
      },
      {
        question: "What is the main risk when team-wide recurring work runs under one employee's personal account?",
        options: [
          "It executes slightly slower",
          "It inherits everything that person can access, and breaks if that person leaves",
          "It cannot read files in shared folders",
          "It can never send a summary note"
        ],
        answer: 1,
        explanation:
          "Running under one employee's login exposes all their permissions and creates a single point of failure on offboarding."
      },
      {
        question: "Under whose identity does a ChatGPT team task run?",
        options: [
          "The creator's personal account",
          "The team's service account",
          "The IT helpdesk personal email",
          "Whoever opened the app most recently"
        ],
        answer: 1,
        explanation:
          "ChatGPT team tasks (Business/Enterprise) run under the team's service account rather than an individual's personal account."
      },
      {
        question: "Maria, Dave, and Jordan can all ask the AP Worker questions in `#ap-help`. Who is the worker working for?",
        options: [
          "Whoever sent the most recent message",
          "Everyone in the channel equally",
          "Dave, the single principal who owns its Authority Envelope",
          "Maria, because she answers vendor emails"
        ],
        answer: 2,
        explanation:
          "A shared channel adds askers, never principals; the worker remains bound to Dave's Role Contract and Authority Envelope."
      },
      {
        question: "An HR analyst drafts a 6-month four-day-week pilot plan for her director. It reads smoothly, so she plans to announce the pilot to staff today and tell the director afterward. What should she do?",
        options: [
          "Announce it today to save time",
          "Check the plan first, then announce it herself",
          "Forward the unchecked draft to staff",
          "Check the plan against sources first, then send it to the director (human-retained decision)"
        ],
        answer: 3,
        explanation:
          "In 9.7's 4-stage deliverable flow, Synthesis is human-reviewed and the final decision remains human-retained with the decision-maker."
      }
    ]
  });
})();
