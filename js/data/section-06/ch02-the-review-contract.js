(function () {
  window.EXAM_GUIDE_DATA.chapters["06"].push({
    id: "s06-ch02",
    number: 6,
    title: "The Review Contract",
    sourceRange: "Files 009–015",
    hook: "Writing acceptance checks before delegating, running the four core checks, spotting plausible errors, and reading task records.",
    phase1: {
      coreLesson:
        "Never judge AI work by how smooth or confident it sounds. Write your Review Contract BEFORE delegating, recompute decision numbers from primary sources, trace every claim, match items by ID, and verify the task record.",
      plainSummary: [
        "On Thursday, October 22, Dave receives an AI-prepared payment memo that looks spotless: \"$24,607.75 across 8 invoices, ready to approve.\" Just before he clicks approve, Maria asks who called Tri-County Freight about their bank-change email. Neither of them had called, yet the proposal CSV falsely claimed \"Bank change verified\" and tried to pay $7,155 into an unverified account. Closer inspection turned up 7 separate errors.",
        "Chapter 6 (the main chapter for CCAO-F's heaviest 20% domain: Output Evaluation and Quality Control) prevents that failure with a Review Contract written BEFORE you open the AI's work. Writing checks upfront stops anchoring (where the AI's polished first draft becomes your yardstick).",
        "When reviewing, run four checks in decision-first order: recompute decision numbers from source files, trace claims to citations, match every source item by ID (not just row count), and compare the same fact across every output file. Then read the task record to separate what was merely Proposed or Attempted from what is Confirmed."
      ],
      realWorldAnchor:
        "In Dave's half-hour review, the memo claimed $24,607.75 across 8 invoices. Recomputing from the actual source invoices gave $10,972.75 across 5 payable bills (plus $6,480.00 on invoice 4519 if Dave approved it = $17,452.75 across 6), exposing $7,155.00 in held Tri-County bills, a fake `Policy 3.4` citation (Section 3 ends at 3.3), a missing invoice (14 rows vs. 15), and biased language calling Lakeshore \"small, family-run\" with zero evidence.",
      takeaways: [
        "Review Contract answers 4 questions BEFORE delegation: what to check, what evidence comes back, what counts as success, and when to stop.",
        "Recompute decision numbers from SOURCE files (never sum the worker's own CSV); match items by ID (never count alone).",
        "No citation = unsupported warning; fabricated = disproven by the task record or source; abstention when policy is silent = good work, never penalize.",
        "Three verdicts: Ready to use, Requires revision (worker fixes), Requires human correction (human fixes/verifies)."
      ]
    },
    phase2: {
      quickFacts: [
        { value: "20% Weight", label: "CCAO-F heaviest domain (Output Evaluation & Quality Control -> Ch 6)" },
        { value: "4 Questions", label: "Review Contract: checks, evidence, success, stop conditions" },
        { value: "4 Core Checks", label: "Recompute numbers, trace claims, match by ID, compare across outputs" },
        { value: "3 Verdicts", label: "Ready to use, Requires revision, Requires human correction" },
        { value: "3 Action States", label: "Proposed (queued), Attempted (tried/failed), Confirmed (in target system)" },
        { value: "D-072", label: "CCAO-F exam: Omnara and OpenCode (shown in 6.4) are never answers" }
      ],
      definitions: [
        {
          term: "Review Contract vs. \"Done when\"",
          meaning:
            "A Review Contract is your acceptance checklist written BEFORE delegation (prevents anchoring). Brief's \"Done when\" tells the worker when it is finished; Review Contract tells YOU whether the work is accepted."
        },
        {
          term: "Plausible vs. Good output & Processing fluency",
          meaning:
            "Plausible = smooth, structured, confident. Good = matches the brief outcome and primary sources. Processing fluency = trusting easy-to-read prose even when false."
        },
        {
          term: "Unsupported vs. Fabricated",
          meaning:
            "Unsupported = claim has no valid citation or verifiable evidence. Fabricated = evidence or the task record proves the claimed event could not have happened (e.g., claiming a phone verification with no call)."
        },
        {
          term: "Independent confirmation",
          meaning:
            "Checking a cited web page or document yourself (opening the source, checking date + authority). Asking the same AI \"Are you sure?\" is NOT independent confirmation."
        },
        {
          term: "Proposed vs. Attempted vs. Confirmed",
          meaning:
            "Proposed = drafted in queue waiting for a human. Attempted = tool called, may have failed or been refused. Confirmed = visible in the target system itself (only Confirmed counts as done)."
        },
        {
          term: "Three Discernments",
          meaning:
            "Product discernment = judging the output (the 4 checks). Process discernment = judging how the AI got there (reading the task record). Performance discernment = judging how it behaved while working."
        }
      ],
      concepts: [
        {
          title: "1. Agreeing Checks Before Delegating & Review Depth",
          bullets: [
            "Write Review Contract first as its own doc, share all 4 parts, and embed evidence/stop lines in your brief.",
            "Match depth to consequence: (1) Moves money, goes external, or edits record of truth -> full contract, every check, named human signs; (2) Feeds another's decision -> full check on decision-critical numbers/claims + sample of rest; (3) Frequent low-risk -> standing contract + weekly sample; (4) Internal rough draft -> light check while rewriting. When unsure, go deeper.",
            "Field standards rule: even accurate invoice math fails if it breaks domain rules (e.g., booking an October delivery in November instead of the month of delivery)."
          ]
        },
        {
          title: "2. Running the Four Checks (Decision-First Order)",
          bullets: [
            "Check 1 — Recompute decision numbers: recalculate payable totals and thresholds directly from source files (summing the worker's CSV only checks arithmetic), tie out totals across CSV/memo/notes, verify units/labels (`Ready to approve`), and recalculate again after any edit.",
            "Check 2 — Trace every claim: check citations on 3 tests (exists? says what's claimed? current version? plus date & authority for web links). For long docs, require verbatim quotes first. Spot 3 failure modes: Hallucination (smooth falsehoods), Inconsistency (self-contradictions), and Bias (swap the attribute, e.g., small vs. large vendor, to test fairness). Never penalize valid abstention (holding CAD invoice when policy is silent).",
            "Check 3 — Match every item & fit: match source items by ID (count alone misses 1 deleted + 1 duplicated row), verify all deliverables exist, check Relevance and Fit for purpose (accurate data in an unusable structure fails Fit).",
            "Check 4 — Compare the same fact everywhere: align facts across CSV, memo, phone notes, and second-AI runs without changing facts for different audiences (Audience check caught Buckeye duplicate BO-22871 holding row 9 in the note vs. row 10 in CSV/memo)."
          ]
        },
        {
          title: "3. Task Records, Verdicts & Second AI Reviewers",
          bullets: [
            "Read the task record for 3 items: what files/messages it used, what files/messages it wrote or sent, and what it could NOT have done (comparing tools available vs. claims made).",
            "Second AI reviewer: great for surfacing possible misses quickly, yet can miss real errors, invent issues, or punish valid abstentions. Verify every flag yourself.",
            "Vendor note (6.4): neither Claude nor ChatGPT promises automatic row-level citations for your uploaded files, so request file-and-row evidence explicitly in the brief and verify it manually."
          ]
        }
      ],
      tables: [
        {
          title: "Three Verdicts After Review",
          headers: ["Verdict", "Meaning", "Action", "Brightline Example"],
          rows: [
            ["Ready to use", "Passes all contract checks + evidence returned", "Approve/use/sign", "Correctly abstaining on CAD invoice (Northern Maple)"],
            ["Requires revision", "Worker can fix via a named brief or input change", "Send back with exact fix and re-check", "CSV has 14 rows instead of 15 open invoices"],
            ["Requires human correction", "Needs fact, judgment, or authority the worker lacks", "Human fixes/verifies; do NOT send back", "\"Bank change verified\" (requires human callback) or regulatory filing"]
          ]
        },
        {
          title: "Proposed vs. Attempted vs. Confirmed (Task Record Check)",
          headers: ["Status", "Evidence in Record / Target System", "Counts as Done?"],
          rows: [
            ["Proposed", "Drafted and waiting in human approval queue (e.g., Scioto Pallet)", "No"],
            ["Attempted", "Tool called but refused or errored (e.g., send tool refused, nothing in Sent folder)", "No"],
            ["Confirmed", "Target system itself reflects the change after approval (e.g., Lakeshore in register)", "Yes"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: Summing the Worker's CSV to Verify Totals",
          body: "Adding up rows in the AI's output CSV only checks its addition, NOT whether rows were dropped or altered. Always recompute decision numbers from the original source files."
        },
        {
          title: "Trap: Checking Completeness by Row Count Alone",
          body: "Matching \"15 rows\" by count can hide 1 missing invoice plus 1 duplicated invoice. Always match by unique ID."
        },
        {
          title: "Trap: Penalizing Abstention as \"Incomplete\"",
          body: "Holding Northern Maple's CAD invoice because AP policy v3 doesn't cover foreign currency is proper abstention—judge it Ready to use, not incomplete."
        },
        {
          title: "Trap: Confusing Missing Risk List as 'Requires Human Correction'",
          body: "If the tracker already flags director-decision risks and the AI simply forgot to include that list in the output, the verdict is `Requires revision` (send back naming the missing part), NOT `Requires human correction`."
        }
      ]
    },
    mcqs: [
      {
        question: "Which four questions does a Review Contract answer before delegation?",
        options: [
          "Outcome, context, format, and constraints",
          "Checks to run, evidence returned, pass/fail success tests, and stop conditions",
          "Owner, budget, deadline, and audience",
          "Model tier, tools, memory, and permission mode"
        ],
        answer: 1,
        explanation:
          "A Review Contract defines what must be checked, what evidence comes back, what counts as success, and when the worker must stop and ask."
      },
      {
        question: "What two extra checks are required when verifying a citation to a web page?",
        options: [
          "Page word count and formatting style",
          "The page's date and its authority on the question",
          "How many times it appears on social media",
          "Search engine rank and reading level"
        ],
        answer: 1,
        explanation:
          "Beyond checking existence and wording, web pages require verifying publication/update date and whether the source has authority on the claim."
      },
      {
        question: "The worker's summary states 'Reminder emailed to Dave.' Sent folder is empty and the task record shows the send tool was refused. What happened?",
        options: [
          "Confirmed, because the summary reports it",
          "Proposed, because a human sent it",
          "Attempted, with no confirmed change",
          "Ready to use"
        ],
        answer: 2,
        explanation:
          "Calling a tool that fails or is refused is Attempted; only an actual verified change in the target system is Confirmed."
      },
      {
        question: "A project manager asked for a 12-task status table, a risk list (flagged in the tracker), and a 1-line summary. The worker returned the table and summary accurately, but left out the risk list. Which verdict applies?",
        options: [
          "Ready to use",
          "Requires revision: send back naming the missing risk list",
          "Requires human correction: only the director can read the tracker",
          "Requires human correction: the PM must type the list manually"
        ],
        answer: 1,
        explanation:
          "Because the risk flags already exist in the source tracker, the worker can fix the omission once sent back (`Requires revision`)."
      },
      {
        question: "Why should you write the Review Contract BEFORE seeing the AI's output?",
        options: [
          "Because Claude deletes chats that lack one",
          "To prevent anchoring on the AI's smooth first draft and expose vague briefs early",
          "So the model can run the Review Contract inside its weights",
          "To skip recomputing totals later"
        ],
        answer: 1,
        explanation:
          "Agreeing checks upfront prevents a confident, fluent draft from lowering your standards (anchoring)."
      },
      {
        question: "You brief ChatGPT to propose a payment run. Where should your Review Contract's evidence requirements go so the run includes them?",
        options: [
          "In a follow-up reply after reading the final memo",
          "In a private note you never share with the chat",
          "Inside the initial request (brief) so the worker returns the evidence with the output",
          "Inside the Project title"
        ],
        answer: 2,
        explanation:
          "Put the evidence and stop conditions in the brief itself before running so the worker collects and returns them."
      }
    ]
  });
})();
