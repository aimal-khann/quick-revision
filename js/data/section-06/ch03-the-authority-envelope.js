(function () {
  window.EXAM_GUIDE_DATA.chapters["06"].push({
    id: "s06-ch03",
    number: 7,
    title: "The Authority Envelope",
    sourceRange: "Files 016–022",
    hook: "Four autonomy rungs, setting blast radius with permissions, breaking the untrusted-input + outward-action pair, and CCAO-F exam rules.",
    phase1: {
      coreLesson:
        "Words in a brief never enforce safety; permissions do. Decide what the worker may do using the four-rung ladder (Observe, Recommend, Draft, Execute), match permissions so 'can' is no wider than 'may', and keep untrusted outside text separated from the power to act outward.",
      plainSummary: [
        "At Brightline, Maria switched the AP Worker to handle the inbox automatically with send permissions on and the browser left signed into the accounting portal as Maria. Within 24 hours, a fake vendor email hid white-text prompt injection in its footer: the worker forwarded Brightline's private October 30 payment proposal to the stranger and changed Scioto Pallet's contact email in the accounting system. Nothing got paid only because Policy Section 4.2 requires Dave to approve payments from his own login.",
        "Chapter 7 builds the Authority Envelope (Role Contract lines `Authority` and `Escalation`, Draft 4). You separate three limits: the Authority Envelope (standing ceiling owned by Dave), the brief's autonomy (can narrow, never widen), and product permissions (enforcing blast radius).",
        "Every action gets a rung based on three ceiling questions: Reversibility, Familiarity, and Stakes, where the LOWEST ceiling wins. Whenever a worker reads untrusted inputs (emails, web pages, invoices), break the risky pair so a hidden instruction can never drive an outward send or database write."
      ],
      realWorldAnchor:
        "Even though internal email filing is reversible and internal-only, familiarity holds the first run one rung below Execute (Draft/Recommend). Only after 4 weekly runs pass the Review Contract without misfiling can Dave raise internal filing to Execute. Meanwhile, sending vendor replies stays capped at Draft forever because Policy 6.1 requires a named human signature.",
      takeaways: [
        "Four rungs (Observe, Recommend, Draft, Execute), with the critical boundary between Draft and Execute; Escalate is open at every rung.",
        "Three ceiling questions (Reversibility, Familiarity, Stakes): the MOST CAUTIOUS (lowest) answer wins.",
        "Make 'can' no wider than 'may' across EVERY reachable route (connector -> browser -> screen control); list unenforceable wishes on an honest gap list.",
        "Break the risky pair (untrusted input + outward action) by splitting stages, lowering to Draft, or gating with human approval to on-record recipients."
      ]
    },
    phase2: {
      quickFacts: [
        { value: "4 Rungs", label: "Observe, Recommend, Draft, Execute (Escalate open at every rung)" },
        { value: "3 Ceilings", label: "Reversibility, Familiarity, Stakes (lowest ceiling wins)" },
        { value: "6 Checks", label: "Before turning on any skill, connector, or plugin add-on" },
        { value: "3 Routes", label: "Narrowest first: Connector -> Browser -> Screen control (no sandbox)" },
        { value: "D-078 / D-072", label: "CCAO-F uses 4 tests (no rungs/familiarity); never pick OpenCode/Omnara" }
      ],
      definitions: [
        {
          term: "Envelope vs. Brief autonomy vs. Permissions",
          meaning:
            "Envelope = standing boundary written by the owner in the Role Contract (like an 11 p.m. curfew). Brief autonomy = one-task limit that can only narrow the envelope, never widen it (home by 10). Permissions = product switches setting what tools CAN actually do (car keys)."
        },
        {
          term: "Four Autonomy Rungs (critical line at Draft vs. Execute)",
          meaning:
            "Observe (reads/reports; changes nothing) -> Recommend (proposes; human decides) -> Draft (prepares item; nothing changes until a person releases it) -> Execute (takes external action, including 'Execute with approval' because the worker still triggers the send once clicked)."
        },
        {
          term: "Escalate",
          meaning:
            "Open at every rung (not a 5th level). When hitting a limit, exception, or doubt, the worker stops, changes nothing, and hands a QUESTION (not a verdict) with evidence to a named person."
        },
        {
          term: "Blast radius & Gap list",
          meaning:
            "Blast radius = worst damage possible if a run goes wrong, set by permissions. Gap list = explicit record of envelope limits that today's tool settings cannot enforce on their own (e.g., ChatGPT can't block one tool inside a plugin)."
        },
        {
          term: "The risky pair & Prompt injection",
          meaning:
            "Risky pair = reading untrusted external input while holding outward action power. Prompt injection (like Scioto Pallet's hidden white footer text) hijacks outward tools when both are combined."
        }
      ],
      concepts: [
        {
          title: "1. Setting Action Rungs & Writing the Authority Envelope",
          bullets: [
            "4 parts of Dave's envelope: (1) Actions and levels (per-action rungs, never a 'level 3 worker'), (2) Numeric thresholds (over $5,000 -> Dave approves), (3) Never automated (changing vendor record, paying, forwarding files externally), (4) Escalation triggers + named recipient.",
            "Reversibility exception: an irreversible action may go above Draft ONLY if harm is small and bounded (fixed limit, destination on record, evidence it works), such as an internal Slack/email ping to Dave.",
            "Familiarity rule: first run under an envelope gets capped ONE rung below the proposed rung (never below Observe), watched by a human. Autonomy is earned per task type with recorded evidence, and lowered immediately on failure.",
            "3 DSoR-ready envelope rules (7.3): name every action, make every threshold a number, and name every approver by ROLE (e.g., controller)."
          ]
        },
        {
          title: "2. Matching 'Can' to 'May': Routes, Add-ons & Vendor Controls",
          bullets: [
            "3 routes into a system: Connector (narrowest named tools + per-tool approvals) -> Browser (carries signed-in user's full web rights) -> Screen control / computer use (no sandbox between Claude and desktop apps; blocks crypto/investment apps). Always audit EVERY reachable route before a task, because an autonomous agent can fall back from connector to browser or screen.",
            "6 checks before enabling any add-on (skill, connector, plugin): (1) who published it, (2) what's inside, (3) what access it requests, (4) whether it runs scripts, (5) what it can send/change externally, (6) which actions ask first. Note: a skill asking for zero new access can still misuse existing tools, and a catalog listing isn't a security review.",
            "Claude tool settings (Manual vs. Auto): `Blocked` (never runs in either), `Always ask` (asks in both Manual & Auto, even in Skip all approvals), `Needs approval` (asks in Manual, auto-checked in Auto), `Always allow` (runs without asking except destructive tools or org write-overrides). Precedence: tool setting wins except `Needs approval` follows mode.",
            "Safe cross-vendor defaults: Claude = `Manual` + `Blocked` / `Always ask`; ChatGPT = `Ask for approval` + `Always ask` / read-only (note: ChatGPT can't block a single tool inside an app, so log it on the gap list); Open source = explicit `ask`/`deny` rules. Never count on Auto / Approve for me to stop risky writes."
          ]
        },
        {
          title: "3. Breaking the Risky Pair & CCAO-F Exam Distinctions",
          bullets: [
            "3 ways to break the risky pair: (1) Split the task (reader stage has no outward tools -> acting stage sees only the clean summary + human checks), (2) Lower outward action to Draft (no send tool to hijack), (3) Human approval gate restricted to on-record destinations.",
            "Two contrasts: Bank compliance research worker reads untrusted regulator URLs but holds ZERO outward tools; Online store support worker reads untrusted customer messages and breaks the pair by drafting replies, refunding only to original payment method with human approval, and never altering account email/payment info from chat.",
            "CCAO-F Exam Note (`D-078`): instead of Ch. 7's 3 questions + autonomy rungs, the exam guide uses 4 delegation tests: reversibility, stakes, need for human judgment/empathy, and accountability (marking steps AI-executed, human-reviewed, or human-retained). Also (`D-072`), never pick OpenCode or Omnara."
          ]
        }
      ],
      tables: [
        {
          title: "Claude Per-Tool Permission Precedence (Verified Nov 18, 2026)",
          headers: ["Tool Setting", "In Manual Mode", "In Auto Mode", "Notes"],
          rows: [
            ["Always allow", "Runs without asking", "Runs without asking/check (except destructive)", "Org rules requiring write approval can override"],
            ["Needs approval", "Asks you", "Runs unless automated check flags risk", "Follows conversation mode"],
            ["Always ask", "Asks you", "Asks you", "Still asks even in `Skip all approvals`"],
            ["Blocked", "Never runs", "Never runs", "Claude supports per-tool blocking; ChatGPT app levels do not"]
          ]
        },
        {
          title: "Three Routes Into a Company System",
          headers: ["Route", "Reach", "Auditability", "When to Use"],
          rows: [
            ["1. Connector", "Named actions only (read vs. write split)", "High (each call logged)", "Default choice whenever available"],
            ["2. Browser", "Full rights of signed-in web session", "Medium (clicks harder to review)", "Only if no connector exists; use dedicated low-rights account"],
            ["3. Screen control (computer use)", "Anything visible on screen (no sandbox)", "Low", "Last resort for trusted legacy desktop apps; close sensitive windows"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: 'Execute With Approval' = 'Draft'",
          body: "Wait! At `Draft`, a PERSON clicks send. Under `Execute with approval`, once you approve the prompt, the WORKER executes the send itself—so it still sits on the `Execute` rung."
        },
        {
          title: "Trap: Averaging the Three Ceiling Questions",
          body: "Never average Reversibility, Familiarity, and Stakes. The MOST CAUTIOUS (lowest) ceiling set by any of the three questions wins."
        },
        {
          title: "Trap: 'A Skill Asking for No Access Is Harmless'",
          body: "False! Even a skill requesting zero new connectors can write instructions telling the worker to misuse connectors or local folders the worker already has open."
        },
        {
          title: "Trap: Why Nothing Was Paid in Brightline's Oct 27 Incident",
          body: "Even without DSoR in Part II, Policy Section 4.2 blocked payments because only approvals entered through Dave's own login counted."
        }
      ]
    },
    mcqs: [
      {
        question: "Which three questions set an action's ceiling rung in Chapter 7?",
        options: [
          "Urgency, API cost, and worker confidence",
          "Reversibility, familiarity, and stakes",
          "Model tier, deadline, and vendor name",
          "Context length, memory count, and effort"
        ],
        answer: 1,
        explanation:
          "Every action is checked against Reversibility, Familiarity, and Stakes; the lowest ceiling set by any of the three wins."
      },
      {
        question: "How do you combine the ceilings from Reversibility, Familiarity, and Stakes?",
        options: [
          "Average the three rungs into a single score",
          "Use the lowest ceiling any of the three questions sets",
          "Require at least two out of three to vote lower",
          "Use only the Stakes ceiling"
        ],
        answer: 1,
        explanation:
          "The most cautious answer (lowest ceiling) always caps the action's autonomy rung."
      },
      {
        question: "In an app conversation that chooses its own tools (connectors, browser, screen), which routes must you check against the envelope beforehand?",
        options: [
          "Only the primary connector you plan for it to use",
          "Only the route used in yesterday's run",
          "Every route the worker could reach, disabling unneeded ones",
          "None, because the brief overrides tool permissions"
        ],
        answer: 2,
        explanation:
          "Autonomous agents can fall back from a connector to the browser or screen control, so every reachable route must be checked and constrained."
      },
      {
        question: "Your Authority Envelope says read vendor records freely but ask before any change. Claude is on Manual. How should you set the connector?",
        options: [
          "Set all tools to Always allow and add a polite brief note",
          "Set read tools to Always allow and write tools to Needs approval (or Always ask)",
          "Set every tool to Blocked",
          "Set write tools to Always allow and read tools to Blocked"
        ],
        answer: 1,
        explanation:
          "In Manual mode, `Needs approval` (or `Always ask` on paid plans) pauses on write tools while letting read tools run."
      },
      {
        question: "In Part II before DSoR is built, what verifies that a payment-run approval genuinely came from Dave?",
        options: [
          "The worker reading an email claiming Dave approved",
          "The AI vendor's Auto safety classifier",
          "Policy Section 4.2 requiring Dave's own login in the accounting system",
          "The Review Contract run after payment"
        ],
        answer: 2,
        explanation:
          "Until DSoR exists in Part VI, human-account login controls like Section 4.2 enforce that only Dave can record an approval."
      },
      {
        question: "Why is 'Execute with approval' still classified under the Execute rung rather than Draft?",
        options: [
          "Because the model chooses its own recipient after approval",
          "Because once you click approve, the worker itself executes the outward action",
          "Because Draft cannot create emails or files",
          "Because it skips the Authority Envelope"
        ],
        answer: 1,
        explanation:
          "The critical boundary sits between Draft (human releases the work) and Execute (worker triggers the external action, with or without a click prompt)."
      }
    ]
  });
})();
