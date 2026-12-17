(function () {
  window.EXAM_GUIDE_DATA.chapters["06"].push({
    id: "s06-ch06",
    number: 10,
    title: "Governance and Responsible Use",
    sourceRange: "Files 041–049",
    hook: "Classifying appropriate use, cutting and protecting sensitive data, deprecation vs. takedown, human signing gates, and handling the first hour of a leak.",
    phase1: {
      coreLesson:
        "Governance doesn't mean saying 'no' to AI. It means a named person deciding 'yes, on these checkable terms' before work runs: matching data sensitivity to approved routes, owning and removing stale knowledge, keeping human signatures on high-stakes outputs, and fixing policy friction that drives Shadow AI.",
      plainSummary: [
        "Between December 1 and December 11, Brightline hits four governance lapses: Dave's vague \"strategic vendors first\" brief excludes 3 small suppliers past Brightline's 15-day promise; an unchecked AI auditor schedule reports CAD 18,400 as USD 18,400 under Dave's name; Maria uploads the entire vendor master (including 23 sole-proprietor SSNs and bank accounts) to a personal account with training on because the company workspace was slow; and Jordan cites unowned 2025 onboarding notes instead of Policy 5.1.",
        "Chapter 10 turns all four into clear rules (Role Contract Draft 7, covering CCAO-F Domain 6 and the Diligence D). You classify every activity (Appropriate, Appropriate with review/safeguards, or Inappropriate), classify data (Green, Yellow, Red) and strip identifiers properly, distinguish Deprecation from Takedown, and list the 7 outputs a human MUST sign.",
        "When data leaks or goes through an unapproved route, follow the First-Hour Protocol (stop spread, record facts, report promptly, state plain facts, follow the incident owner) and diagnose whether the root cause is a Policy gap, Training gap, or Diligence lapse."
      ],
      realWorldAnchor:
        "Removing full SSNs from Brightline's vendor master yet leaving sole-proprietor names and addresses only drops the file from Red to Yellow (\"safer, not safe\"). Even replacing names with \"Vendor 17\" while keeping a lookup table only pseudonymizes it. Only data where no row can point back to a person is truly anonymous—and no incognito toggle satisfies a policy requiring de-identified data (`D-080`).",
      takeaways: [
        "Five screens classify an activity (Fit, Reversibility, Consequence, Human judgment, Accountability) via the DECIDING FACTOR (don't add up scores).",
        "Data terms: Redaction (drops tier only if no identifiers left) vs. Pseudonymized (keeps tier) vs. De-identified vs. Anonymous (no personal data).",
        "Deprecation (replaced, visible to people with successor) vs. Takedown (wrong/unsafe/unlicensed, hidden from everyone, 4-step purge).",
        "CCAO-F Exam (`D-080`): de-identifying before upload IS the right exam answer when policy requires it; Incognito answers history/memory control only."
      ]
    },
    phase2: {
      quickFacts: [
        { value: "3 Uses", label: "Appropriate, Appropriate with review (safeguards), Inappropriate (+ Forbidden)" },
        { value: "Green/Yellow/Red", label: "Data tiers; pick higher tier if unsure; result inherits highest input tier" },
        { value: "7 Sign Gates", label: "Money > limit, official record, auditors/regulators, disputes, people, legal, high-risk" },
        { value: "180d vs 30d", label: "Audit log retention: Claude Enterprise (180d) vs ChatGPT Enterprise (30d)" },
        { value: "11 High-Risk", label: "Anthropic Usage Policy (Nov 12, 2026) high-risk areas" },
        { value: "D-080", label: "CCAO-F exam: anonymizing/de-identifying before upload satisfies data policy" }
      ],
      definitions: [
        {
          term: "Governance & Governance Record",
          meaning:
            "Before an AI Worker does a job, a named person writes \"yes, on these terms.\" The Governance Record is the 1-page log capturing classification, deciding factor, data tier/route, capabilities, affected people, controls, owner, and 5 re-check triggers (mark unknowns `open`)."
        },
        {
          term: "Appropriate vs. With Review vs. Inappropriate vs. Forbidden",
          meaning:
            "Appropriate = low consequence/reversible. With review (CCAO-F: with safeguards) = defined human check before acting. Inappropriate = human decides (though AI may support human). Forbidden = vendor usage policy bans (lawbreaking, cyberattacks, fake reviews, non-consensual profiling): zero AI involvement."
        },
        {
          term: "Redaction vs. Pseudonymized vs. De-identified vs. Anonymous",
          meaning:
            "Redaction removes fields (drops tier only if no person can be identified). Pseudonymized swaps names for codes while keeping a lookup key (KEEPS its tier). De-identified strips identifying clues on your side before upload (check free-text fields!). Anonymous = impossible to trace back to any person (only one not personal data)."
        },
        {
          term: "Deprecated vs. Takedown",
          meaning:
            "Deprecated = replaced by a newer rule; still shown to people pointing to successor, hidden from workers. Takedown = wrong/unsafe/unlicensed; hidden from BOTH people and workers via a 4-step purge."
        },
        {
          term: "Shadow AI",
          meaning:
            "Company data flowing into unapproved tools/routes. Usually grows from friction in approved workspaces; fix the slow/broken approved route alongside teaching escalation."
        }
      ],
      concepts: [
        {
          title: "1. Appropriate Use, Exclusion Bias & Disclosure (10.1)",
          bullets: [
            "Classify the SPECIFIC activity delegated (e.g., drafting a termination memo vs. firing), using the deciding factor among 5 screens (Fit, Reversibility, Consequence/Stakes, Human judgment, Accountability).",
            "Exclusion bias & brief bias: always sample what an AI EXCLUDED, not only what it picked; check prompts for hidden criteria (\"strategic vendors first\" skipped small suppliers past 15 days).",
            "Disclosure: check law/policy/contracts first, then ask if AI involvement changes a reader's understanding (reformatted table: no; auditor schedule: yes)."
          ]
        },
        {
          title: "2. Data Classification, Routes & 7 Human Sign Gates (10.2 & 10.4)",
          bullets: [
            "4-step data order: (1) Classify Green/Yellow/Red (if unsure, choose higher), (2) Ask if exact IDs or patterns are needed (duplicate check needed name + address + last 4 tax ID digits, never bank accounts or full SSNs), (3) Confirm route AND purpose limitation (tax IDs weren't collected for model training), (4) Cut data BEFORE upload (check free-text notes!).",
            "Private chats (`Incognito` / `Temporary`): limit history/memory only—NEVER satisfy de-identification rules or excuse unsafe uploads. \"Do not keep this\" is a wish, not a control.",
            "Defined gate = WHO checks + WHAT specific risk + WHEN before irreversible step. Must apply on 7 outputs: money > limit ($5,000), official record change, auditors/regulators/courts, external balances/disputes, people decisions (hiring/pay/warning letters), legal commitments, and vendor high-risk areas.",
            "5-step sharing test: classify output (inherits highest input tier unless scrubbed), name audience with data owner, check actual open access (folders inherit access; \"anyone with the link\" has no list), lock post-approval edits (send PDF, not live editable link), and set a share expiry (noting unsharing doesn't recall downloaded files)."
          ]
        },
        {
          title: "3. Ownership, Takedown, First Hour & Gap Types (10.3, 10.5)",
          bullets: [
            "3 distinct roles: Knowledge Owner (keeps content right), Takedown Authority (orders removal), Incident Owner (runs response after leaks).",
            "4-step takedown: (1) write takedown record (who, when, why), (2) remove every manual photocopy & move evidence copy to restricted storage, (3) query as a worker to confirm gone, (4) notify people who relied on it.",
            "First-hour protocol (5 steps): (1) Stop the spread, (2) Record facts, (3) Report promptly (including near misses), (4) State facts plainly, (5) Follow incident owner's instructions (don't unilaterally delete chats).",
            "3 compliance gaps: Policy gap (missing/unclear/unworkable rule -> update rule or write 5-part interim proposal + fix workspace friction), Training gap (clear rule unknown -> teach worked case), Diligence lapse (known rule skipped under pressure -> add blocking gate + record). Audit process (not people) quarterly (every 3 months), and re-check on 5 triggers (model, feature/connector, data/audience, policy/terms, consequence)."
          ]
        },
        {
          title: "4. Vendor Controls & CCAO-F Exam Notes (10.6 + Lab 10)",
          bullets: [
            "Claude vs. ChatGPT enterprise controls: Claude Team/Enterprise blocks new personal accounts on verified company domains (Enterprise can migrate/close old ones); ChatGPT domain verification leaves personal workspaces intact. Audit logs & custom roles require Enterprise on BOTH (180 days on Claude vs. 30 days on ChatGPT). Claude Org instructions reach AI only (invisible to staff); ChatGPT Enterprise pop-up reaches staff every 30 days (not AI).",
            "Anthropic Usage Policy (Nov 12, 2026): 11 high-risk areas (legal, medical, finance, credit, insurance, housing, employment, education/credentials, healthcare access, public benefits, legal status). Data residency governs storage/processing region only, not external connected apps.",
            "CCAO-F Exam (`D-080`, `D-072`): removing/anonymizing personal details before upload satisfies policy on the exam; use Incognito only when data is allowed in and must leave no history/memory. Never pick OpenCode."
          ]
        }
      ],
      tables: [
        {
          title: "Deprecation vs. Takedown",
          headers: ["Feature", "Deprecated", "Taken Down"],
          rows: [
            ["Reason", "Replaced by a newer rule", "Wrong, unsafe, unlicensed, or data must be purged"],
            ["Shown to humans?", "Yes, pointing to successor", "No"],
            ["Served to AI Workers?", "No", "No"],
            ["Who orders it?", "Knowledge owner or takedown authority", "Named takedown authority (4-step purge + audit query)"]
          ]
        },
        {
          title: "Three Compliance Gaps & Fixes",
          headers: ["Gap Type", "Cause", "Required Fix"],
          rows: [
            ["Policy gap", "Rule missing, unclear, or unworkable (friction)", "Write/update rule + fix workspace speed/access"],
            ["Training gap", "Clear rule exists, user didn't know it", "Teach with worked example + re-check"],
            ["Diligence lapse", "User knew rule and skipped it under pressure", "Add required blocking gate + record + accountable owner"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: 'Turning Off Training / Using Incognito Settles Privacy'",
          body: "No vendor setting decides whether data may enter an AI route for a given purpose—company policy and the data owner decide. Incognito never satisfies a de-identification rule."
        },
        {
          title: "Trap: Pseudonymized Data Drops to Green/Anonymous",
          body: "Replacing vendor names with `Vendor 17` while keeping a lookup list only pseudonymizes the data, so it KEEPS its original sensitivity tier."
        },
        {
          title: "Trap: Blaming Only the Employee When Approved Workspace Is Broken",
          body: "When an approved workspace is down for 2 days and staff paste 40 messages into a free app, fixing the lapse requires TWO actions: teaching escalation when approved tools fail AND repairing the approved workspace."
        },
        {
          title: "Trap: Vendor Usage Policy = Company's Full AI Policy",
          body: "Each AI vendor's usage policy is just the OUTER EDGE (banning illegal/abusive uses and setting baseline safeguards); your company's rules sit inside that edge."
        }
      ]
    },
    mcqs: [
      {
        question: "How did bias enter Brightline's December 1 early-pay list?",
        options: [
          "The model's training weights hated small vendors",
          "Dave's brief ('strategic vendors first') carried an unwritten size standard",
          "Invoices were sorted alphabetically",
          "The worker couldn't read invoice amounts"
        ],
        answer: 1,
        explanation:
          "Vague framing in a brief can inject unwritten bias (favoring large discount suppliers while delaying small suppliers past a 15-day promise)."
      },
      {
        question: "Which statement stays true regardless of which AI vendor you use?",
        options: [
          "Enterprise plans automatically approve uploading any company data",
          "Turning off model training resolves all data governance questions",
          "No app setting decides whether data may go through a route for a purpose; policy and the data owner decide",
          "Incognito mode makes Red-tier SSNs safe to upload anywhere"
        ],
        answer: 2,
        explanation:
          "Vendor privacy settings are controls, never authorization; policy and the data owner decide what data is allowed by which route."
      },
      {
        question: "Why did nobody remove the outdated 2025 onboarding notes from Brightline's Onboarding folder?",
        options: [
          "They were marked stable by Dave",
          "They were stored on IT's locked server",
          "They had no named owner, so nobody was responsible for maintaining or retiring them",
          "They were locked by a DSoR control"
        ],
        answer: 2,
        explanation:
          "Unowned knowledge cannot be governed; assigning an explicit owner and takedown authority prevents stale photocopies from lingering."
      },
      {
        question: "An HR AI Worker drafts a formal warning letter for employee lateness with the HR manager's name at the bottom. Which control fits?",
        options: [
          "Let the worker email it after clicking Approve in Auto mode",
          "Have the HR manager check it against HR records, then send it themselves",
          "Add 'be polite' to project instructions",
          "Let the worker send it and email the HR manager a copy afterward"
        ],
        answer: 1,
        explanation:
          "Decisions affecting a person (discipline/warnings) require a human signing gate from the manager's own identity after checking source records."
      },
      {
        question: "A company's approved AI workspace has been down for two days, so a support agent pastes 40 customer messages into a free AI app. Which two fixes are needed?",
        options: [
          "Write a rule allowing free apps and turn off audits",
          "Teach staff to escalate when the approved workspace fails, AND repair the approved workspace so the rule is workable",
          "Delete the free chat and fire the agent",
          "Move the whole company onto Incognito mode"
        ],
        answer: 1,
        explanation:
          "Shadow AI thrives on broken/friction-heavy official tools: fix the workspace reliability AND train escalation rather than bypassing policy."
      },
      {
        question: "On Anthropic's CCAO-F exam (`D-080`), what satisfies a policy requiring personal details to be removed before uploading a file for analysis?",
        options: [
          "Using Incognito chat with the raw file attached",
          "Putting the raw file in a private single-user Project",
          "De-identifying or anonymizing personal details (including screening free-text fields) BEFORE uploading",
          "Asking Claude in the prompt to ignore the SSN column"
        ],
        answer: 2,
        explanation:
          "De-identifying before upload is the expected exam answer (`D-080`), while Incognito answers preventing chat history/memory retention."
      }
    ]
  });
})();
