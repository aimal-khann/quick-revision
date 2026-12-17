(function () {
  window.EXAM_GUIDE_DATA.chapters["04"].push({
    id: "s04-ch02",
    number: "0.2",
    title: "Markdown: The Language AI Reads and Writes",
    sourceRange: "Files 010–016",
    hook: "Why AI speaks in plain-text Markdown marks, how structure stops shape-guessing, and why a single master `.md` file beats editing copies.",
    phase1: {
      coreLesson:
        "Every neat chat reply with headings, bullets, and tables is really plain text with simple marks (`#`, `-`, `**`, `|`) called Markdown. Structure helps the AI stop guessing the shape of your notes, yet a tidy layout still cannot verify whether the facts inside are true.",
      plainSummary: [
        "When an AI replies with bold titles and neat tables, it didn't send a Word file or special font. It predicted plain text carrying Markdown marks, and the chat app rendered those marks on screen.",
        "Markdown works in both directions. Going in, headings, lists, and code blocks prevent the AI from mixing rules, casual ideas, and verbatim quotes into one mushy paragraph. Coming back, a single `.md` page is the cleanest format for both humans and other AIs to read line by line without wasting context tokens on page-layout styling.",
        "The biggest habit in this chapter is keeping the `.md` page as your single master source. Never hand-edit an exported Word, PDF, CSV, or HTML copy: update the master Markdown file first, check every line against primary records, and regenerate the copies."
      ],
      realWorldAnchor:
        "At 4:40 p.m. on Friday, September 18, Dave needs Brightline's 6-invoice list ($14,439.10) in 20 minutes. Pasting the formatted AI reply into a plain-text accounting note box dumps raw `#`, `|`, and `**` characters everywhere, delaying Dave past 4:52 so all six bills are paid late on Monday. Also, when messy AP notes look neat under headings, a bad bank rule still hides in plain sight until checked against AP policy lines 4.1, 4.3, and 5.1.",
      takeaways: [
        "Markdown is plain text with structural marks (`#` headings, `-` lists, `**` bold, `|` tables, code blocks).",
        "A neat page shows each line's PLACE, not its TRUTH: always check rules against source policy lines.",
        "Keep one master `.md` page (single source of truth) and regenerate Word, PDF, CSV, or HTML exports from it.",
        "To save clean Markdown without risking what the Copy button pastes, ask for it inside a single code block."
      ]
    },
    phase2: {
      quickFacts: [
        { value: "5 Shapes", label: "Headings, lists, tables, fenced quotes, and cited policy lines" },
        { value: "4 Outputs", label: "MD (AI/check), Word/PDF (sign/file), CSV (sheets), HTML (screen)" },
        { value: "3 Uploads/day", label: "ChatGPT Free plan file-upload limit (noted in Lab 0.2)" },
        { value: "Code Block", label: "Safest way to copy raw Markdown or pass exact quotes" },
        { value: "Single Source", label: "Edit the `.md` master only; never hand-edit exported copies" }
      ],
      definitions: [
        {
          term: "Markdown (`.md`)",
          meaning:
            "Plain text using simple marks (`#` headings, `-` bullet lists, `**` bold, `|` table bars) to show document structure. A plain sentence is valid Markdown with zero marks."
        },
        {
          term: "Code block",
          meaning:
            "A fenced box preserving text and marks verbatim. Used going in to isolate an exact quote from your prompt instructions, and coming out to copy clean raw Markdown."
        },
        {
          term: "Short specification",
          meaning:
            "A request written as a Markdown list with one checkable line per rule (e.g., Dave's 5-line web-page spec), avoiding uncheckable filler like \"make it look good.\""
        },
        {
          term: "Open questions heading",
          meaning:
            "A dedicated Markdown section where unresolved items (like CAD invoices or unverified Friday timing) are parked so the model sees the gap instead of guessing."
        },
        {
          term: "Custom visuals (Claude beta)",
          meaning:
            "Interactive diagrams or charts drawn inside a chat reply. Not plain text; must be downloaded, copied as an image, or saved as an Artifact to keep."
        }
      ],
      concepts: [
        {
          title: "1. Five Shapes to Ask For (Going In & Checking)",
          bullets: [
            "Headings (`##`): when notes have distinct groups (Rules, Remarks, Open questions) -> check each line sits under the right group.",
            "A list (`-`): for items, rules, or steps -> check each bullet states one clear thing.",
            "A table (`|`): when facts pair together (invoice + amount) -> check each value sits in its own row and column.",
            "A quote in a code block: when exact wording matters -> check word-for-word against the source, and stop the model confusing quote text with instructions.",
            "A source tag after each rule: e.g., `(policy 4.1)` -> forces traceability to the primary policy line."
          ]
        },
        {
          title: "2. Choosing Output Format by Next Reader & Single-Source Rule",
          bullets: [
            "For an AI or for your own line-by-line check -> a Markdown (`.md`) page (keeps structure in plain text without wasting context tokens on Word/HTML layout code).",
            "For signing or filing -> Word or PDF (PDF keeps identical layout everywhere).",
            "For spreadsheet math -> CSV (plain-text comma-separated rows).",
            "For reading on screen -> an HTML web page.",
            "Single-source update rule: like an airline master reservation feeding printed and phone boarding passes, edit ONLY the master `.md` file when a fact changes, then regenerate and re-check every copy."
          ]
        },
        {
          title: "3. Copy-Paste & Vendor Quirks",
          bullets: [
            "Copy button uncertainty: neither vendor documents whether its Copy button copies rendered rich text, raw Markdown, or plain text. To get exact marks, ask: \"Show the page as markdown, inside one code block,\" then paste into TextEdit (plain text mode) or Notepad and save as `.md`.",
            "Plain-text note boxes: when pasting into a web form that strips or exposes raw marks, ask for \"plain text, with no markdown.\"",
            "Claude vs. ChatGPT formatting controls: ChatGPT has a \"Headers & Lists\" characteristic under personalization; Claude exposes `Output > Docs` / `/docs` (exportable as `.md`) and adjusts formatting via user preferences.",
            "Web page preview difference: Claude opens generated web pages as an Artifact (saved in Artifacts tab); ChatGPT returns an HTML code block with an inline Preview."
          ]
        }
      ],
      tables: [
        {
          title: "Match Output Shape to Next Reader",
          headers: ["Next Reader / Use", "Best Format", "Why"],
          rows: [
            ["Another AI or line-by-line audit", "Markdown (`.md`)", "Plain text preserves structure without wasting context tokens on layout markup"],
            ["Person signing or archiving", "Word or PDF", "Consistent fixed layout for formal review"],
            ["Spreadsheet calculations", "CSV", "Clean rows and columns as plain text"],
            ["Person reading on screen", "Web page (HTML)", "Styled tables, charts, mobile readability"]
          ]
        },
        {
          title: "Brightline Morning Check: Neat Notes vs. Policy Truth",
          headers: ["Note Line in Draft", "AP Policy v3 Reality", "Required Fix"],
          rows: [
            ["\"Controller approves over $5,000\"", "Policy 4.1: \"Invoices over $5,000.00 need controller's approval\"", "Match exact wording + add `(policy 4.1)`"],
            ["\"Reply to vendor email to update bank details\"", "Policy 5.1: NEVER change bank details from email; call number on file", "Replace dangerous rule with Policy 5.1"],
            ["\"Pay run is every Friday\"", "Policy 4.3 says \"weekly\", doesn't name Friday", "Move to `Open questions` until confirmed"],
            ["\"Dave thought of $10,000 limit next year\"", "Not a rule (just a remark)", "Keep under `Remarks`, never under `Rules`"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: Neat Headings = Verified Content",
          body: "Organizing messy notes into `Rules`, `Remarks`, and `Open questions` only shows each line's PLACE, not its TRUTH. You still have to check every line against the source policy."
        },
        {
          title: "Trap: Editing an Exported Copy Directly",
          body: "Never fix a typo inside a generated Word, PDF, or HTML copy by hand. Update the master `.md` file and regenerate the exports so all versions stay aligned."
        },
        {
          title: "Trap: Relying on the Chat Copy Button for `.md` Files",
          body: "Vendors don't guarantee whether the Copy button gives rich text or raw Markdown. Ask for the page inside one code block when you want exact Markdown marks."
        },
        {
          title: "Trap: Vague Lines in Specifications",
          body: "Writing \"make it look good\" in a specification cannot be checked pass/fail, letting a flawed web page pass. Every specification line should be concrete and checkable."
        }
      ]
    },
    mcqs: [
      {
        question: "You ask an AI app to tidy your notes and see bold headings on screen. What did the model actually generate?",
        options: [
          "A proprietary binary font file",
          "Plain text with Markdown marks such as `##` and `**` that the app rendered",
          "An embedded PNG image of headings",
          "Plain text with zero marks, formatted later by your browser"
        ],
        answer: 1,
        explanation:
          "Models output plain text with Markdown marks (`#`, `-`, `**`, `|`), and the chat app renders them visually."
      },
      {
        question: "Why should you pass a `.md` page rather than a Word document when feeding text into another AI chat?",
        options: [
          "AI apps cannot open Word files",
          "Word and web layouts add extra non-factual tokens that waste context window space, whereas `.md` keeps structure in clean plain text",
          "Markdown automatically verifies facts against the web",
          "Markdown hides headings from the model"
        ],
        answer: 1,
        explanation:
          "Markdown preserves headings, lists, and tables using minimal plain-text tokens without bloating the context window."
      },
      {
        question: "After organizing Brightline's AP notes cleanly into `Rules`, `Remarks`, and `Open questions`, why did you still have to check each rule against the policy?",
        options: [
          "The page had no headings yet",
          "A neat page shows each line's place, not its truth",
          "Markdown marks expire after 20 minutes",
          "The policy must be pasted into every future chat regardless"
        ],
        answer: 1,
        explanation:
          "Formatting removes structural ambiguity, not factual errors; a wrong bank-update rule still looked neat until checked against Policy 5.1."
      },
      {
        question: "Following the single-source update rule, what should you do when a payment rule changes after you already exported a Word file and HTML page?",
        options: [
          "Edit the Word file and HTML page separately by hand",
          "Update the master Markdown (`.md`) page first, then regenerate and re-check every copy",
          "Ask the Copy button to sync the files",
          "Delete the `.md` file and keep the PDF"
        ],
        answer: 1,
        explanation:
          "Keep the Markdown page as the single master source; never patch derived copies independently."
      },
      {
        question: "On ChatGPT, which personalization setting controls whether replies use more or fewer headings and lists?",
        options: [
          "Data Controls training switch",
          "The Headers & Lists characteristic",
          "Temporary chat toggle",
          "Memory personalization"
        ],
        answer: 1,
        explanation:
          "ChatGPT's Headers & Lists characteristic adjusts how heavily replies use headings and lists."
      },
      {
        question: "Where do HTML web pages open differently in Claude versus ChatGPT?",
        options: [
          "Claude prints raw text only; ChatGPT emails a zip file",
          "Claude opens an Artifact (saved in Artifacts tab); ChatGPT returns an HTML code block with a Preview",
          "Neither app can preview HTML",
          "ChatGPT saves HTML into Claude's Artifacts tab"
        ],
        answer: 1,
        explanation:
          "Claude creates a saved Artifact, while ChatGPT puts HTML in a code block with a Preview button."
      }
    ]
  });
})();
