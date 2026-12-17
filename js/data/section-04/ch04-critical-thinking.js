(function () {
  window.EXAM_GUIDE_DATA.chapters["04"].push({
    id: "s04-ch04",
    number: "0.4",
    title: "Critical Thinking and Judgment in the AI Era",
    sourceRange: "Files 023–032",
    hook: "The Checkpoint habit, sorting claims and evidence, reasoning traps, and staying in Offloading rather than Deferral or Surrender.",
    phase1: {
      coreLesson:
        "Once AI makes first drafts fast, fluent, and cheap, judgment becomes your real job. Pause at a Checkpoint between reading an AI draft and acting on it: test the claim, check primary records, catch traps, and keep decision ownership human.",
      plainSummary: [
        "An AI memo looks polished, reads smoothly, and arrives in seconds. None of those three traits (fluency, confidence, speed) is evidence that it is true. Real-world failures like Mata v. Avianca ($5,000 fine for ChatGPT-invented cases) and Moffatt v. Air Canada (airline held liable for its chatbot's fake bereavement rule) prove why checking cannot be skipped.",
        "This chapter gives you a practical routine called the Checkpoint: pause and ask four questions (What is claimed? What is it based on? What is assumed? What would change it?), then name the human decision owner. You sort every claim into one of five types and check whether its evidence is Supported, Not supported, Contradicted, or Uncertain.",
        "Above all, avoid sliding from Offloading (delegating work while checking the facts) into Deferral (skipping checks you know you should run) or Cognitive Surrender (letting the AI's answer become your answer with no idea what to check)."
      ],
      realWorldAnchor:
        "An AI memo advises Brightline's controller Dave to take every early-payment discount, claiming $3,522.01/month ($42,264/year) in \"free\" savings across 7 vendors. Ana Morales runs a 5-minute Checkpoint against `q3-invoices.csv` and the treasury note: 84% of September ($148,500 on INV-3115) was a one-time equipment buyout with zero discount, only 4 of 7 vendors offer discounts, and Brightline borrows at 9%/year when cash dips below $60,000. Only `2/10 net 30` (~37%/yr) and `1/10 net 30` (~18%/yr) beat 9%, while `1/10 net 60` (~7%/yr) loses money. Real Q3 savings drop from ~$42,264/yr to $660.14 for Q3 (~$2,640/yr).",
      takeaways: [
        "The Checkpoint: Claim, Basis, Assumptions, What would change it + Decision Owner.",
        "Evidence hierarchy: Original record > Summary of a record > Unsourced statement.",
        "The harder a mistake is to undo (low reversibility) and the higher the stakes, the more evidence you require.",
        "Goal = Offloading (you can name what you checked); avoid Deferral (name checks but skip them) and Surrender (cannot name checks)."
      ]
    },
    phase2: {
      quickFacts: [
        { value: "4 Questions", label: "Checkpoint: Claim, Basis, Assumptions, What changes it (+ Owner)" },
        { value: "5 / 4", label: "5 claim kinds; 4 evidence statuses (Supported, Not supported, Contradicted, Uncertain)" },
        { value: "~37% vs 9%", label: "2/10 net 30 return (~37%) beats 9% credit line; 1/10 net 60 (~7%) loses" },
        { value: "~80% / 42%", label: "Wharton 2026: followed wrong AI ~80%; feedback doubled rejection (42% vs 20%)" },
        { value: "50% vs 67%", label: "Anthropic 2026 RCT (52 engineers): AI group scored 50% vs 67% self-coding" },
        { value: "85,000+", label: "PwC US Critical Thinking & Judgment certification rollout (Nov 2026)" }
      ],
      definitions: [
        {
          term: "Critical thinking vs. Judgment vs. Opinion",
          meaning:
            "Critical thinking = working out what is true vs. merely claimed. Opinion = gut reaction (\"That feels wrong\"). Judgment = the final decision made under uncertainty, backed by explicit reasons and facts."
        },
        {
          term: "Claim, Evidence, Assumption, Framing",
          meaning:
            "Claim = statement someone wants you to accept. Evidence = openable data, source, or repeatable calculation. Assumption = unstated condition required for the answer to hold. Framing = how a question is worded."
        },
        {
          term: "Second-order effect & Premortem",
          meaning:
            "Second-order effect = what happens AFTER the first effect (pay early -> save 1% -> drain cash -> borrow at 9%). Premortem = imagining 6 months ahead that the choice failed, then identifying the likely cause."
        },
        {
          term: "Red-teaming",
          meaning:
            "Deliberately prompting an AI (ideally in a fresh chat) for the strongest objections and missing data that could disprove a recommendation."
        },
        {
          term: "Offloading vs. Deferral vs. Surrender",
          meaning:
            "Offloading (goal) = AI works, you check and can say what you checked. Deferral = you can name checks but skip doing them. Cognitive surrender = you accept AI blindly and can no longer say what to check."
        }
      ],
      concepts: [
        {
          title: "1. The Checkpoint & Two Case Warnings",
          bullets: [
            "Checkpoint rule: stop between reading AI output and acting. Ask: (1) What is claimed? (2) What is it based on? (3) What is assumed? (4) What would change the conclusion? Then name the human decision owner. Time scales with risk: \"The harder a mistake is to undo, the more checking it needs.\"",
            "Teacher Sara's non-finance checkpoint: AI summarized a 4-page phone policy as \"never allowed.\" Searching the policy for \"except\" caught 2 missed rules (lunchtime and medical need).",
            "Court cases proving AI checks are non-negotiable: Mata v. Avianca (2023 NY, $5,000 fine after lawyers asked ChatGPT if its fake cases were real) and Moffatt v. Air Canada (2024, ~812 CAD order holding airline liable for its chatbot's wrong fare promise)."
          ]
        },
        {
          title: "2. Sorting Claims, Checking Sources & Neutral Framing",
          bullets: [
            "5 kinds of claim: Fact (what is/was), Prediction (what will happen), Cause (why), Value (good/bad), Recommendation (what to do).",
            "4 evidence statuses: Supported (cite openable record), Not supported (treat as unknown), Contradicted (reject and cite real record), Uncertain (state what check resolves it).",
            "Source strength order: Original record (invoice CSV, signed terms) > Summary of a record > Unsourced statement.",
            "Hidden assumptions & neutral prompts: never prompt \"Confirm that we should...\" (invites sycophancy). Ask \"Should we...?\" plus \"What assumptions did you make? Answer from the opposite starting point.\""
          ]
        },
        {
          title: "3. Reasoning Traps & Using AI to Check AI",
          bullets: [
            "General traps in Brightline's memo: Unrepresentative sample ($148,500 one-time INV-3115 distorted Sept to 84%), Missing denominator, Overgeneralization (4/7 vendors, not all 7; 2 give only 1%), False precision ($3,522.01/mo from a rough guess), Ignoring cost side (9% credit line), plus Correlation-as-cause and Confirmation bias.",
            "6 traps AI amplifies: Fluency as truth, Automation bias, Anchoring (sticking to first answer), Sycophancy, Hallucination, and Generic output.",
            "4 limits of AI-checks-AI: two models agreeing isn't proof (shared training data), AI objections are leads to verify not facts, AI can argue either side well, and asking \"Are you sure?\" in the same chat proves nothing."
          ]
        },
        {
          title: "4. Deciding, One-Page Decision Notes & 6 Anti-Surrender Habits",
          bullets: [
            "How much evidence is enough: weigh Reversibility (1 run vs. 3-year contract) and Stakes ($26 vs. $148,500).",
            "5 parts of a One-Page Decision Note: (1) Recommendation (first, 1–2 lines), (2) Evidence (recalculated, sourced), (3) Assumptions, (4) What would change it + check date, (5) Decision owner (+ 1-sentence AI transparency disclosure).",
            "6 habits to stay in Offloading: (1) think first, then ask; (2) estimate before calculating (\"~40 invoices\"); (3) explain it back in your own words; (4) metacognition (\"am I thinking with AI, or is AI thinking for me?\"); (5) talk with humans; (6) choose deliberately which skills to give up."
          ]
        }
      ],
      tables: [
        {
          title: "Early-Payment Discount Math (`d/n net N` = `d/(1-d) × 365/(N-n)`)",
          headers: ["Vendor Terms", "Days Early", "Approx. Annual Return", "Vs. 9% Credit Line"],
          rows: [
            ["`2/10 net 30`", "20 days (~18 periods/yr)", "~37% / year", "Take (beats 9% borrowing)"],
            ["`1/10 net 30`", "20 days (~18 periods/yr)", "~18% / year", "Take (beats 9% borrowing)"],
            ["`1/10 net 60`", "50 days", "~7% / year", "Skip if borrowing at 9% (loses money)"],
            ["`Net 30`", "0 (no discount)", "0%", "Pay on due date"]
          ]
        },
        {
          title: "Three Stages of Working With AI (Book's Check Test)",
          headers: ["Stage", "What Happens", "The Test"],
          rows: [
            ["Offloading (Goal)", "AI drafts; human verifies facts", "You can say exactly what you checked"],
            ["Deferral", "Human accepts AI output unchecked", "You COULD name a check, but you skipped it"],
            ["Surrender (Failure)", "AI's answer replaces your thinking", "You can NO LONGER say what you would check"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: Why `2/10 net 30` Beats 2% a Year",
          body: "You earn 2% for paying just 20 days early, and a year holds ~18 periods of 20 days, making the annualized return ~37% (earned on the 98% paid), not 2%."
        },
        {
          title: "Trap: Deferral vs. Surrender",
          body: "In Deferral, you COULD name what to verify (like vendor terms) but didn't check it. In Cognitive Surrender, you can no longer even say what you would check."
        },
        {
          title: "Trap: Treating Model Agreement or \"Thinking\" as Proof",
          body: "Claude and ChatGPT agreeing proves nothing on its own because they share training patterns, and a model's \"Thinking\" trace is just a draft of predicted reasoning to check."
        },
        {
          title: "Trap: Asking \"Are You Sure?\" in the Same Chat",
          body: "Testing an answer inside the same chat either triggers sycophancy or repeats anchored errors. Run red-teaming in a fresh chat and verify against raw CSVs or primary policies."
        }
      ]
    },
    mcqs: [
      {
        question: "An AI report is well written, confident, and arrives in two seconds. Which of those three is evidence that it is accurate?",
        options: [
          "All three, because speed and fluency reflect certainty",
          "Confidence only, since models know when they are sure",
          "None of them; fluency, confidence, and speed are only writing style",
          "Good writing, because clear prose implies verified numbers"
        ],
        answer: 2,
        explanation:
          "Because models have no internal truth-checker, fluency, confidence, and speed give zero evidence of truth."
      },
      {
        question: "Which sequence lists the four Checkpoint questions (plus final step) in the right order?",
        options: [
          "Spelling, tone, length, format, send",
          "Claim, basis, assumptions, what would change it, decision owner",
          "Ask, re-ask, average, export, delete",
          "Summary, slide deck, approval, payment"
        ],
        answer: 1,
        explanation:
          "The Checkpoint stops action to examine: (1) exact claim, (2) basis/evidence, (3) assumptions, (4) what would change it, and (5) who owns the decision."
      },
      {
        question: "In Brightline's memo, the AI claims: \"Most distributors of Brightline's size take every discount,\" citing no source. What is its evidence status?",
        options: [
          "Supported by Q3 invoices",
          "Not supported until someone provides evidence",
          "Contradicted automatically",
          "A value claim that requires no evidence"
        ],
        answer: 1,
        explanation:
          "Unsourced factual claims are Not supported (treated as unknown) until verifiable evidence is produced."
      },
      {
        question: "Why was September a flawed sample for estimating Brightline's yearly discount savings?",
        options: [
          "September is the last month of Q3",
          "84% of September ($148,500 on INV-3115) was a one-time equipment buyout with no discount",
          "September has fewer business days than October",
          "None of September's invoices existed in the CSV"
        ],
        answer: 1,
        explanation:
          "Using an atypical spike (`INV-3115`) to project 12 months is the unrepresentative-sample trap."
      },
      {
        question: "Which decision requires the MOST evidence before acting?",
        options: [
          "Choosing a report layout for one week",
          "Taking a single $26 early discount",
          "Signing a three-year vendor contract",
          "Asking a neutral follow-up question in a fresh chat"
        ],
        answer: 2,
        explanation:
          "Evidence required scales with low reversibility and high stakes; a three-year contract is far harder to undo than a one-week layout."
      },
      {
        question: "You routinely approve AI reports and can NO LONGER say what you would check if asked. Which stage are you in?",
        options: ["Offloading", "Deferral", "Surrender (Cognitive surrender)", "Diligence"],
        answer: 2,
        explanation:
          "In Offloading you know what you checked; in Deferral you could name a check but skip it; in Surrender you can no longer say what you would check."
      },
      {
        question: "In Claude's interface, you open the 'Thinking' box above an answer. How should you treat what's inside?",
        options: [
          "As verified proof of the calculation",
          "As a draft of reasoning to check, not proof",
          "As evidence that web search ran",
          "As private system logs you should ignore"
        ],
        answer: 1,
        explanation:
          "Model thinking uses the same frozen weights and context window with no truth-checker, so treat it as a draft to inspect."
      },
      {
        question: "Why is a `2/10 net 30` early-payment discount worth roughly 37% per year rather than 2%?",
        options: [
          "Vendors add an extra 35% year-end bonus",
          "You earn 2% for paying 20 days early, and a year has roughly 18 twenty-day periods",
          "Banks match every vendor discount",
          "Because net 30 adds late fees automatically"
        ],
        answer: 1,
        explanation:
          "Earning 2% on 98% paid for 20 days repeats ~18 times a year (`0.02 / 0.98 * 365 / 20` ≈ 37%), easily beating Brightline's 9% credit line."
      }
    ]
  });
})();
