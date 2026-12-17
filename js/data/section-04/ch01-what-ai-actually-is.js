(function () {
  window.EXAM_GUIDE_DATA.chapters["04"].push({
    id: "s04-ch01",
    number: "0.1",
    title: "What AI Actually Is",
    sourceRange: "Files 002–009",
    hook: "Why an AI predicts tokens instead of looking up facts, why it forgets across chats, and how tools turn prediction into action.",
    phase1: {
      coreLesson:
        "An LLM is a prediction machine with frozen weights and no internal truth-checker. Every reply comes strictly from two sources (what it learned before its cutoff and what sits in this reply's context window), so you are the part that checks.",
      plainSummary: [
        "Most mistakes people make with AI come from treating it like a search engine that looks up facts or a colleague who remembers yesterday. An LLM is neither. It reads text chopped into word pieces called tokens, predicts the next token from probabilities, appends it, and repeats until an end token stops it.",
        "Once training ends, the model's weights freeze. When a new chat forgets your company's rules or yesterday's chat remembers your name, the model didn't learn or forget anything: the app simply replays saved chat history or memory notes back into the context window before each reply.",
        "Because human raters rewarded confident, agreeable answers during fine-tuning, the model speaks in the exact same sure tone whether it is quoting a real law or inventing a fake limit. Attaching your records, running code tools, and checking specifics against primary sources closes that gap."
      ],
      realWorldAnchor:
        "Brightline's accounts payable policy (version 3, signed September 1 by Dave) sets controller approval at $5,000. On Monday, an empty chat confidently guesses $10,000 for a $7,800 Midwest Packaging invoice. Attaching the policy fixes Monday's chat, yet Tuesday's new chat guesses $10,000 again because Tuesday's context window doesn't hold the policy.",
      takeaways: [
        "Two sources only: frozen weights (up to knowledge cutoff) + current context window.",
        "Tokens are word pieces, not letters: non-Latin scripts cost more tokens per word, and letter counting fails without a code tool.",
        "Context rot (slope) vs. cliff: recall weakens as the window fills; put key rules first and start fresh when a chat drifts.",
        "Thinking and reasoning effort write extra working into the window, adding tokens and time without adding a truth-checker."
      ]
    },
    phase2: {
      quickFacts: [
        { value: "2 Sources", label: "Frozen training weights + current context window" },
        { value: "June 2026", label: "Claude's reliable knowledge cutoff (Haiku 5.5–Fable 5.2)" },
        { value: "~555,000", label: "English words in a 1M-token Claude window (<2 tokens/word)" },
        { value: "AU$440,000", label: "Deloitte 2025 repayment after AI-invented citations & quote" },
        { value: "6–8 pts / 40x", label: "Harness swaps moved coding scores 6–8 pts & token use 40x" },
        { value: "84% vs 60–70%", label: "BCG study: non-AI beat AI outside the jagged frontier" }
      ],
      definitions: [
        {
          term: "LLM (Large Language Model)",
          meaning:
            "Large = billions of weights learned from trillions of tokens (e.g., Llama 3: 8B/70B weights, >15T tokens). Language = reads/writes tokens. Model = predicts next tokens rather than looking up facts."
        },
        {
          term: "Sampling & Stateless inference",
          meaning:
            "Inference reads frozen weights from scratch (stateless). Sampling chooses the next token weighted by probability rather than always picking the #1 word, so identical prompts can produce different replies."
        },
        {
          term: "Context window & Context rot",
          meaning:
            "The 6 items placed before the model on each reply: your message, standing instructions (with the vendor's system prompt first), attached files, memory notes, tool results, and chat history. Context rot is Anthropic's term for recall degrading as the window fills."
        },
        {
          term: "Hallucination & Sycophancy",
          meaning:
            "Hallucination = false details stated fluently because there is no truth-checker. Sycophancy = trained agreeableness causing the model to lean toward hints or pushback in your prompt."
        },
        {
          term: "Jagged frontier",
          meaning:
            "Uneven capability across tasks: strong on common patterns, weak on rare tasks or sub-token work (like counting 'r's in 'strawberry'). Changes per model and retraining."
        },
        {
          term: "Agent & Harness engineering",
          meaning:
            "An agent is a model running in a loop with tools (predict -> act -> observe). The harness organizes windows, tools, and approvals; OpenAI calls designing it harness engineering."
        }
      ],
      concepts: [
        {
          title: "1. Three Training Stages & How They Shape Tone",
          bullets: [
            "Pretraining: guesses next tokens across massive web/book/code text, producing a document completer with no idea of helping.",
            "Fine-tuning (2 stages): learns from instruction + answer pairs to become an assistant, then human raters score replies (RLHF), creating a permanently confident, fluent, agreeable manner.",
            "Reasoning stage (e.g., DeepSeek-R1): practices on checkable math/code tasks and learns to write out working before answering."
          ]
        },
        {
          title: "2. Why Models Miscount, Agree, and Drift",
          bullets: [
            "Sub-token blindness: models see tokens, not letters (`strawberry` fails unless spelled out or counted by Python code). Non-Latin scripts (Urdu, Arabic, Hindi, Chinese) split into more tokens per word, filling windows and budgets faster.",
            "App memory illusion: correcting the AI in chat (\"You're right\") is predicted text, not weight training. Apps fake memory only by replaying chat history or injecting saved Memory notes (on by default for Free/Pro/Max/Ultra; org-controlled on Team/Enterprise).",
            "Tools & MCP: the model never runs a web search or code itself; it predicts a tool request, the app executes it, and returns text into the window. Tool results are the one external check, yet prompt injection can hide inside fetched pages."
          ]
        },
        {
          title: "3. Four Properties & Paired Failure Modes (Claude Academy)",
          bullets: [
            "1. Next-token prediction (Where answers come from): invents specifics (names, dates, figures, citations, links, quotes). Counter: ask for citations, verify against source.",
            "2. Knowledge (What it knows): stops at cutoff (sparse near cutoff). Counter: web search, attached files, tools.",
            "3. Working memory (What it attends to now): cliff (sudden drop-off) vs. slope (context rot). Counter: put key info first, start fresh or use Projects.",
            "4. Steerability (Control): fails via reasoning drift (compounding errors) or letter over spirit (e.g., shortening a summary drops overdue bills). Counter: state the goal explicitly.",
            "Two paired failures: Prediction + Knowledge = Invented specifics (fake $10,000 limit or fake citations). Working memory + Steerability = Long-chat drift (dropping the $5,000 rule after 60 messages)."
          ]
        },
        {
          title: "4. Effort, Thinking & Vendor Differences",
          bullets: [
            "Effort (Low to Max, default recommended): controls how much predicted thinking is written into the window before replying. Higher effort burns limits faster and adds no truth-checker.",
            "Thinking visibility & toggle: on Claude's current models (Haiku 5.5, Sonnet 5.5, Opus 5.5, Fable 5.2), thinking cannot be turned off (lower effort to reduce it), and displayed summaries aren't always a literal trace of how the model arrived at the answer. ChatGPT lets you turn thinking on or off.",
            "Cutoff in prompt: Anthropic places the June 2026 cutoff directly in Haiku 5.5 and Sonnet 5.5 system prompts; OpenAI doesn't state whether ChatGPT windows hold its cutoff."
          ]
        }
      ],
      tables: [
        {
          title: "Claude Model Families (Verified Nov 2026)",
          headers: ["Model", "Plan Access", "Primary Role"],
          rows: [
            ["Haiku 5.5", "Free + Paid", "Fast work at high volume"],
            ["Sonnet 5.5", "Free + Paid", "Best mix of speed and intelligence"],
            ["Opus 5.5", "Paid (Pro, Max, Ultra, Team, Enterprise)", "Long-running coding and knowledge work"],
            ["Fable 5.2", "Included Max/Ultra; pay-as-you-go credits on Pro", "Most demanding reasoning and longest agent work"]
          ]
        },
        {
          title: "Four Properties: Paired Failures vs. Fixes",
          headers: ["Paired Properties", "Failure Mode", "Example", "Fix"],
          rows: [
            ["Prediction + Knowledge", "Invented specifics", "Citing a fake page number or guessing $10,000 limit", "Attach source / search web; verify specifics against record"],
            ["Working memory + Steerability", "Long-chat drift", "Forgetting the $5,000 rule by message 60", "Restate rule, put key rules first, or start a fresh chat"]
          ]
        }
      ],
      traps: [
        {
          title: "Trap: Saying \"You're Right\" Means the Model Learned",
          body: "Weights are frozen after training. Correcting the AI only updates the current chat's context window; a new chat goes straight back to guessing."
        },
        {
          title: "Trap: Thinking & Higher Effort Act as a Truth-Checker",
          body: "Thinking is still predicted text drawn from frozen weights and the context window. Raising effort uses more tokens and time, NOT external verification."
        },
        {
          title: "Trap: AI Fluency & Confidence Prove Accuracy",
          body: "Human rating (RLHF) trained the model to sound equally sure when predicting \"Paris\" and when inventing a $10,000 approval limit."
        },
        {
          title: "Trap: Free vs. Paid Claude Models",
          body: "On Claude's Free plan, Haiku and Sonnet are included; Opus and Fable require paid plans (and Fable on Pro uses pay-as-you-go usage credits)."
        }
      ]
    },
    mcqs: [
      {
        question: "What are the only two things an LLM works from when generating a reply?",
        options: [
          "A live web index and your company's database",
          "What it learned in training (frozen weights) and this reply's context window",
          "Notes saved privately inside its weights from your earlier chats",
          "An internal fact-checking module and today's news"
        ],
        answer: 1,
        explanation:
          "Models are stateless: every reply is computed from frozen training weights plus the text assembled in the current context window."
      },
      {
        question: "A chat greets you by name a week after you told it. What actually did the remembering?",
        options: [
          "The model updated its weights last week",
          "The knowledge cutoff moved forward",
          "The app replayed your stored chat history or memory notes into the new window",
          "The model guessed your name from punctuation"
        ],
        answer: 2,
        explanation:
          "The model is stateless and remembers nothing across sessions; the app supplies past text or memory notes back into the context window."
      },
      {
        question: "Why does an LLM often miscount the 'r's in 'strawberry' unless it uses a code tool?",
        options: [
          "Because it reads tokens (pieces of words), not individual letters",
          "Because English words are blocked from counting",
          "Because the knowledge cutoff hides spelling rules",
          "Because sampling skips consonants"
        ],
        answer: 0,
        explanation:
          "Tokenizers chop words into chunks rather than single characters. Spelling a word letter-by-letter or running Python code fixes it."
      },
      {
        question: "A chat gives an exact page number and legal citation on a topic it barely knows. Which two properties explain this failure?",
        options: [
          "Working memory and steerability",
          "Next-token prediction and knowledge",
          "Sampling and system prompts",
          "Effort and reasoning tokens"
        ],
        answer: 1,
        explanation:
          "When knowledge is thin, next-token prediction fills gaps with plausible-looking invented specifics (names, dates, figures, citations)."
      },
      {
        question: "When Claude 'searches the web', who actually runs the search?",
        options: [
          "The model executes the web query inside its weights",
          "The app runs the tool and pastes the results into the context window",
          "The user's browser runs it without telling the app",
          "The vendor runs it after the chat closes"
        ],
        answer: 1,
        explanation:
          "The model only predicts a tool-call request; the app (harness) executes the search and feeds results back into the context window."
      },
      {
        question: "Which Claude model family does Anthropic describe as built for fast work at high volume?",
        options: ["Claude Sonnet", "Claude Opus", "Claude Haiku", "Claude Fable"],
        answer: 2,
        explanation:
          "Haiku is for fast high-volume work, Sonnet balances speed and intelligence, Opus handles long coding/knowledge work, and Fable tackles the hardest reasoning."
      },
      {
        question: "In the BCG / GPT-4 consultant study, what happened when consultants used AI on tasks OUTSIDE the jagged frontier?",
        options: [
          "AI users scored 40% higher quality",
          "Non-AI consultants got 84% right compared with 60–70% for AI users",
          "Both groups scored 100%",
          "AI refused to answer any prompt"
        ],
        answer: 1,
        explanation:
          "Inside the frontier AI boosted speed and quality, but outside the frontier AI misled users (60–70% vs. 84% without AI)."
      },
      {
        question: "Which statement accurately contrasts Claude and ChatGPT on thinking?",
        options: [
          "Both let you toggle thinking off on every model",
          "Claude's current models (Haiku/Sonnet/Opus 5.5, Fable 5.2) always think (adjusted via Effort), whereas ChatGPT lets you turn thinking on or off",
          "ChatGPT's thinking proves the final number is verified",
          "Claude hides thinking summaries completely"
        ],
        answer: 1,
        explanation:
          "On Claude's current models thinking cannot be switched off (only lowered via Effort), while ChatGPT offers an on/off toggle."
      }
    ]
  });
})();
