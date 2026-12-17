(function () {
  window.EXAM_GUIDE_DATA.chapters["01"].push({
    id: "ch04",
    number: 4,
    title: "Build Something",
    sourceRange: "Files 030–039",
    hook: "Choosing between artifacts, files, connected apps, and websites, plus the exact rules and traps for Docs, Slides, Sheets, Design, Data, and Whiteboards.",
    phase1: {
      coreLesson:
        "Pick the output tool that matches the job, build the first draft with the AI, refine it together, and verify every number and share setting before anyone else sees it.",
      plainSummary: [
        "Chapter 4 shifts from how the AI works behind the screen to what you actually hand over to a boss or client. In Claude, finished work lives in the Artifacts tab outside the temporary borrowed desk, so it stays safe after a session closes.",
        "Not every deliverable belongs in the same container. You use an artifact for live collaborative work, an exported file (like a PDF or Word doc) for a frozen copy, a connected app to read or update outside systems, an installed desktop artifact for a daily tool, and a website (like ChatGPT Sites) when outside users need a live portal.",
        "The big exam theme in this chapter is verification and sharing control. Sheets are copies that don't auto-update when a CSV changes, Slides are snapshots at build time, Docs require a Claude account to open, and Data dashboards behave completely differently under Normal sharing versus Live sharing."
      ],
      realWorldAnchor:
        "In \"One job, three deliverables,\" you build a Sheet, a Doc for Dave, and 3 Slides from the same six invoices ($14,439.10 total; $6,960.35 pay; two \"ask\" invoices). None of them can contradict the others, and exporting a PDF for Dave still doesn't replace his sign-off inside the payment system.",
      takeaways: [
        "By default, asking for work without naming a file extension or local folder creates a Claude Artifact in your Artifacts tab.",
        "Exported files are frozen snapshots: editing the artifact later does NOT update an already exported Word/PDF file.",
        "Docs, Slides, and Design are on Free + paid plans; Sheets (beta), Data, and Whiteboards (beta) require a paid plan.",
        "Every claim in a finished deliverable must trace to a source, and totals must be checked independently."
      ]
    },
    phase2: {
      quickFacts: [
        { value: "100,000 cells", label: "Max size of a Claude Sheet (beta, paid plans)" },
        { value: "Nov 10, 2026", label: "Sheets & Whiteboards launched; Dashboards renamed Data" },
        { value: "3 Verdicts", label: "Ready to use, Requires revision, Requires human correction" },
        { value: "$14,439.10", label: "All 6 invoices total in One job, three deliverables ($6,960.35 pay)" },
        { value: "12,360 vs 123,600", label: "Intentional 10x IT August error hidden in budget_actual_q3.csv" },
        { value: "No Trash", label: "Deleting a Claude Doc is permanent (owner only)" }
      ],
      definitions: [
        {
          term: "Artifact vs. Exported file",
          meaning:
            "An artifact lives in your Artifacts tab (outside the borrowed desk) for ongoing collaboration. Exporting creates a fixed copy (.docx, .pptx, .xlsx, PDF); later artifact edits never update that exported file."
        },
        {
          term: "Installed app (Claude 2.0) vs. Website",
          meaning:
            "An artifact installed as a desktop app opens from your Dock/Start menu for your own daily use. A website (such as ChatGPT Sites) is a live web page for external users (real ones need sign-in)."
        },
        {
          term: "Canvas, Artboard, Layers (Design)",
          meaning:
            "Canvas = the entire Design workspace. Artboard = one screen, page, or poster on that canvas. Layers = individual elements on an artboard."
        },
        {
          term: "Design system vs. Skill",
          meaning:
            "A Design system saves how work LOOKS (colors, fonts). A Skill saves HOW you do a job (rules, required fields, what to hide)."
        },
        {
          term: "Certified query (Data, beta)",
          meaning:
            "A SQL query marked with an approval badge by a data team. Editing a certified query removes its certification and badge."
        },
        {
          term: "Site tools vs. ChatGPT Sites",
          meaning:
            "ChatGPT Sites builds new working web pages. Site tools let ChatGPT interact with OTHER companies' existing websites inside its browser."
        }
      ],
      concepts: [
        {
          title: "1. Where Your Work Lands & Local Folder Rules",
          bullets: [
            "Three places output can land: (1) your Claude account as an Artifact (live, shareable by link), (2) alongside chat as a downloadable file (no link sharing), or (3) straight into a connected local folder (paid plan + desktop app + Trusted folders).",
            "Words decide destination: connecting a folder grants access, not default placement. If you don't specify a file format or folder, Claude builds an Artifact.",
            "Direct plain-text edits: Claude can edit `.md` and `.csv` directly in a connected folder (contents still process on Anthropic servers), making plain text ideal for GitHub teamwork.",
            "Browser and phone limit: conversations in `claude.ai` (web) or on mobile CANNOT read or write local folders, even if the desktop app is open. You must start from the desktop app (or a scheduled task)."
          ]
        },
        {
          title: "2. Sharing Security: Live Reads vs. Copied Numbers",
          bullets: [
            "Connected-app protection: when an artifact reads a connected app live, a colleague opening it sees results from THEIR OWN connected apps, not yours.",
            "Copied-data danger: any number or text already pasted/written into a Doc, Slide, or Sheet is visible to everyone who can open that artifact, even if they lack access to the source file.",
            "Trusted links only: shared artifacts from untrusted senders can hide prompt injection instructions.",
            "Account & device rules: most link-shared artifacts open without logging in, EXCEPT Claude Docs (viewer needs a Claude account). Mobile apps cannot change sharing settings and treat Sheets/Space Pages as read-only."
          ]
        },
        {
          title: "3. Six Core Artifacts + ChatGPT Equivalents (Must-Know Nuances)",
          bullets: [
            "Docs (all plans; ChatGPT Space Pages on Pro/Business/Enterprise only): 4 edit paths (type yourself, chat, highlight + Ask Claude, comment with `@Claude` / `Send to Claude`). Only the owner can rename or permanently delete (no trash). Charts in Docs do not auto-update.",
            "Slides (all plans; ChatGPT Slides in Space): keep one idea per slide, never round numbers (rounding hides errors), and treat decks as snapshots (put build date on slide 1 and re-read apps on talk day). Windows ChatGPT caveat: desktop app on Windows 10 / some Windows 11 builds exports a `.pptx` instead of a Space deck (use web, and ask for \"slides\", not \"a PowerPoint\").",
            "Sheets (paid beta; ChatGPT Excel/Google Sheets add-in on ALL plans incl. Free): up to 100,000 cells. Shows live cell outlines when Claude edits and has Version history (warning: restoring wipes all edits made after that version). No pivot tables, no macros, no PDF export (`.xlsx` or `.csv` only), no live external app reads, and won't auto-update if local CSV changes.",
            "Design (all plans; ChatGPT Sites on Plus/Pro/Business/Enterprise): exports `.zip`, PDF, `.pptx`, Google Slides, HTML, or sends to Canva/Miro. Has NO version history yet (export PDF first, though PDFs can't re-import). Canva interactive connector works on ALL Claude plans (requires Canva account). Claude Design HTML/prototypes are visual models only and don't save user inputs like ChatGPT Sites.",
            "Data (paid plans; ChatGPT `@Data` plugin): replaces Dashboards. Every chart displays its SQL query and update time; refreshes when opened if due (NOT on a schedule). Normal sharing = viewer sees only their own data access; Live sharing = viewers see YOUR query results for that dashboard's charts. BigQuery trap: Google's free 1 TiB BigQuery sandbox isn't Claude's borrowed desk, and its connector grants access to your entire Google account's BigQuery (disconnect afterward).",
            "Whiteboards (paid beta; no built-in ChatGPT board, use site tools on a whiteboard site): voice/draw/type thinking tool before you know the answer. Claude reads ONLY what is placed on the board, and its added sticky notes look identical to yours."
          ]
        },
        {
          title: "4. One Job, Three Deliverables & 3 Readiness Verdicts",
          bullets: [
            "5-point pre-release check: (1) Do Sheet, Doc, and Slides match number for number? (2) Are totals verified with a calculator? (3) Can every factual claim cite a row, note, rule, or message (flagging invented details like due dates or calling an unverified email \"fake\")? (4) Are human-only actions clearly blocked (approving $6,420 over-$5,000 invoice, calling Maple Paper on file)? (5) Is the Doc safe and clear without the chat?",
            "3 Verdicts (taught formally in Ch 6.2): Ready to use (all checks pass), Requires revision (Claude can fix with a specific prompt), Requires human correction (only a person can close the gap).",
            "Scheduled task artifact updates: because each scheduled run opens a new session, pass the existing artifact's LINK and instruct Claude to update that sheet rather than creating a new one each week."
          ]
        }
      ],
      tables: [
        {
          title: "Claude's Six Core Artifacts at a Glance",
          headers: ["Artifact", "Claude Plan", "ChatGPT Counterpart & Plan", "Exports", "Top Exam Gotcha"],
          rows: [
            ["Docs", "All (incl. Free)", "Space Pages (Pro, Business, Enterprise)", "Word, PDF, MD, Google Docs", "Readers need a Claude account; deleting is permanent; charts don't auto-update"],
            ["Slides", "All (incl. Free)", "ChatGPT Slides in Space", "PowerPoint, PDF, Google Slides", "Snapshot at build time; never round numbers; Space shares all decks in that Space"],
            ["Sheets (beta)", "Paid only", "Excel / Sheets add-in (All incl. Free)", "Excel (.xlsx), CSV (no PDF)", "100k cells max; no pivots/macros; copy doesn't auto-update; restore wipes later edits"],
            ["Design", "All (incl. Free)", "Sites (Plus, Pro, Business, Enterprise)", ".zip, PDF, PPTX, Slides, HTML, Canva/Miro", "No version history yet; visual model only (doesn't store user form data)"],
            ["Data", "Paid only", "Data plugin (`@Data`)", "Link share (Normal vs Live)", "Refreshes on open (not scheduled); Live sharing exposes creator's chart results"],
            ["Whiteboard (beta)", "Paid only", "None built-in (use site tools)", "PNG, Lucid, Miro, Zoho Vani", "Reads ONLY what's on the board; cannot import a board from a file"]
          ]
        },
        {
          title: "Claude Sharing Access by Plan",
          headers: ["Claude Plan", "Who Can Open Shared Artifacts"],
          rows: [
            ["Free", "Limited (Docs page notes link sharing on Free; general sharing page notes new artifacts start unshareable; check Share button)"],
            ["Pro, Max, Ultra", "Anyone with the link, or invited by email (beta)"],
            ["Team & Enterprise", "Organization members; external sharing only if an owner enables it"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: Normal Sharing vs. Live Sharing in Claude Data",
          body: "Under Normal sharing, viewers see only data their own permissions allow. Under Live sharing, viewers see YOUR query results for that dashboard's charts, even if they don't have access to the underlying database."
        },
        {
          title: "Trap: Sheets Auto-Updating from a Local File",
          body: "Building a Claude Sheet from `invoices.csv` in a connected folder creates a COPY. Editing the CSV later does NOT change the Sheet until you ask Claude to update it."
        },
        {
          title: "Trap: Who Needs a Claude Account for Shared Links",
          body: "Most shared Claude artifacts open without an account, EXCEPT Docs, which require the viewer to have a Claude account."
        },
        {
          title: "Trap: PDF Approval Proof",
          body: "Exporting Dave's reviewed Doc as a PDF freezes the text he looked at, but the PDF itself does NOT prove payment approval. That still requires Dave's sign-off inside the payment system."
        },
        {
          title: "Trap: Scheduled Tasks & Existing Artifacts",
          body: "If a weekly scheduled task doesn't receive the existing Sheet's link, each new session creates a brand-new artifact instead of updating the existing one."
        }
      ]
    },
    mcqs: [
      {
        question: "Where does Claude store artifacts so they survive after the borrowed desk clears?",
        options: [
          "Only inside your computer's Downloads folder",
          "In your Artifacts tab on Anthropic's servers, outside the borrowed desk",
          "Inside the temporary VM's RAM",
          "Only in the chat window until you refresh"
        ],
        answer: 1,
        explanation:
          "Artifacts live in the Artifacts tab outside the sandbox, so they remain available across sessions unless deleted."
      },
      {
        question: "You type \"Make me a report on this month's sales\" in Claude Desktop without naming a folder or file type. Where does it go?",
        options: [
          "Saved as a Word file in Downloads",
          "Created as a Claude Doc artifact in your account",
          "Written into every connected folder",
          "Blocked until you pick a file extension"
        ],
        answer: 1,
        explanation:
          "Connecting a folder only grants permission; unless you explicitly request a file format or folder path, Claude creates an artifact."
      },
      {
        question: "You export a Claude Doc to Word, then fix a number inside the Claude Doc later. What happens to the Word file?",
        options: [
          "The Word file updates automatically",
          "The Word file stays unchanged because exports are frozen copies",
          "Claude deletes the old Word file",
          "Word prompts you to merge via GitHub"
        ],
        answer: 1,
        explanation:
          "An exported file is a standalone snapshot. After editing an artifact, you must export a fresh copy."
      },
      {
        question: "Which shared Claude artifact requires the viewer to have a Claude account to open a shared link?",
        options: ["Design", "Slides", "Docs", "Whiteboard exports"],
        answer: 2,
        explanation:
          "Most artifacts shared by link open without an account, but Docs require a Claude account."
      },
      {
        question: "You turn on Live sharing for a Claude Data dashboard. What do colleagues you share it with see?",
        options: [
          "Only data their own warehouse permissions allow",
          "Your results for that dashboard's charts, even if they lack direct database access",
          "An empty template until they connect their own BigQuery account",
          "Only CSV exports from last month"
        ],
        answer: 1,
        explanation:
          "Normal sharing enforces each viewer's own access; Live sharing shows your results for that dashboard's specific queries."
      },
      {
        question: "Which feature is available on EVERY ChatGPT plan (including Free), whereas Claude's counterpart requires a paid plan?",
        options: [
          "ChatGPT Pages in Space",
          "ChatGPT Sites",
          "ChatGPT for Excel and Google Sheets add-in",
          "Built-in ChatGPT Whiteboard"
        ],
        answer: 2,
        explanation:
          "ChatGPT for Excel and Google Sheets is available on every plan including Free, whereas Claude Sheets is a paid beta."
      },
      {
        question: "In \"One job, three deliverables,\" you build a Sheet from `invoices.csv` in a connected folder and later raise one invoice in the CSV by $0.10. What happens to the Sheet?",
        options: [
          "Both Sheet totals rise by $0.10 immediately",
          "Nothing changes in the Sheet until you ask Claude to update it from the file",
          "The Sheet locks as read-only",
          "Claude sends an automated email to Dave"
        ],
        answer: 1,
        explanation:
          "A Claude Sheet holds a copy of the data at build time; it does not watch local files for live edits."
      },
      {
        question: "When should you reach for a Claude Whiteboard instead of a Doc or Sheet?",
        options: [
          "When you need exact SQL query timestamps",
          "When your team is still sorting rough ideas and hasn't settled on the final plan",
          "When exporting a final PDF invoice summary for audit",
          "When editing a 50,000-row budget CSV"
        ],
        answer: 1,
        explanation:
          "Whiteboards are thinking spaces for grouping ideas, drawing dependencies, and building timelines before turning the agreed plan into a Doc or Slides."
      }
    ]
  });
})();
