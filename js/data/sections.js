(function () {
  const DATA = window.EXAM_GUIDE_DATA;

  DATA.sections = [
    {
      id: "01",
      slug: "claude-and-chatgpt-2",
      number: "Section 01",
      title: "Claude and ChatGPT 2.0",
      subtitle: "Handing whole jobs to AI desktop apps, what runs behind the screen, building finished deliverables, and the architecture behind them.",
      status: "ready",
      chapterCount: 5,
      note: "Chapters 1–5 covered (4 practical cases excluded)"
    },
    {
      id: "02",
      slug: "five-horizons",
      number: "Section 02",
      title: "Five Horizons",
      subtitle: "The shift from AI Agents (Horizon 0) to AI Workers, AI Workforces, AI-Native Economies, and the Autonomous Economy.",
      status: "ready",
      chapterCount: 1,
      note: "1 chapter covered (001_five-horizons)"
    },
    {
      id: "03",
      slug: "preface",
      number: "Section 03",
      title: "Preface",
      subtitle: "The Text Box That Became a Worker: Maria's shift, the five core rules, KSoR/DSoR/SSoR, outcome as a service, and the three builder tracks.",
      status: "ready",
      chapterCount: 1,
      note: "1 chapter covered (001_preface)"
    },
    {
      id: "04",
      slug: "how-ai-works",
      number: "Section 04",
      title: "How AI Works",
      subtitle: "Part 0 (Chapters 0.1–0.4): how LLMs predict tokens, Markdown structure, the 4Ds of AI Fluency, and critical thinking checkpoints.",
      status: "ready",
      chapterCount: 4,
      note: "Chapters 0.1–0.4 covered (Files 001–032)"
    },
    {
      id: "05",
      slug: "ai-worker-paradigm",
      number: "Section 05",
      title: "The AI Worker Paradigm",
      subtitle: "Part I (Chapters 1–4): the ladder of interaction, 16-element AI Worker anatomy & Role Contract, 10-80-10 operating rhythm, and the 6-layer architecture.",
      status: "ready",
      chapterCount: 4,
      note: "Chapters 1–4 covered (Files 001–042)"
    },
    {
      id: "06",
      slug: "managing-ai-workers",
      number: "Section 06",
      title: "Managing AI Workers",
      subtitle: "Part II (Chapters 5–11): Four-Part Brief, Review Contract, Authority Envelope, Context/Memory/KSoR/SSoR, Autonomous Schedules, Governance, and Troubleshooting.",
      status: "ready",
      chapterCount: 7,
      note: "Chapters 5–11 covered (Files 001–056)"
    }
  ];

  DATA.sectionOverviews["01"] = {
    title: "Section 1 Big Picture (From Overview)",
    summary:
      "\"Claude and ChatGPT 2.0\" is this book's nickname for the 2026 shift from asking an AI one question at a time to handing it a whole job inside limits you set. It is not an official product name.",
    bullets: [
      "Knowledge worker vs. FDE: You learn this skill first for your own daily work (as an accountant, analyst, or manager), and second as a Forward Deployed Engineer (FDE) who builds AI Workers for clients inside clear limits.",
      "AI Worker definition: An AI system that holds a role and does recurring work inside limits you set. Handing over one whole job is the first step toward an AI Worker.",
      "Desktop apps first: Both Claude and ChatGPT examples center on the Mac/Windows desktop apps rather than just the website or phone app."
    ]
  };

  DATA.sectionOverviews["02"] = {
    title: "Section 2 Big Picture (The Five Horizons)",
    summary:
      "This single-chapter section maps the book's big timeline from Horizon 0 (AI Agents) through Horizon 4 (a possible Autonomous Economy), anchored on outcome as a service: clients pay for results, not software.",
    bullets: [
      "Where you are now: You start at Horizon 1 (the AI Worker era), building on Section 1.",
      "The action ladder: Chatbots are prompted, agents are delegated tasks, AI Workers are managed, and AI Workforces are composed.",
      "Constant rule across every horizon: the client pays for the result, and a person still answers for it."
    ]
  };

  DATA.sectionOverviews["03"] = {
    title: "Section 3 Big Picture (Preface: The Text Box That Became a Worker)",
    summary:
      "The Preface connects everyday office work (Maria's Monday invoices) to the book's central thesis: AI Workers are the means, trusted outcomes are the value, and human accountability is the foundation.",
    bullets: [
      "The five core lines cover interaction, operating (10-80-10), governance (KSoR/DSoR/SSoR), economics, and ownership.",
      "Clarifies exact role terms: Agent (one task) vs. AI Worker (role) vs. Digital FTE (full-time live scope with a business owner) vs. AI Workforce.",
      "Explains why neither SaaS nor prompting is truly 'dead', and maps the 3 builder tracks and 4 Panaversity bootcamps."
    ]
  };

  DATA.sectionOverviews["04"] = {
    title: "Section 4 Big Picture (Part 0: How AI Works)",
    summary:
      "Part 0 explains why an AI can take on whole tasks yet still sound confident when wrong. Chapters 0.1 and 0.2 cover the machine and Markdown; Chapters 0.3 and 0.4 cover the human skills (the 4Ds and critical judgment).",
    bullets: [
      "Exam relevance: Tested by both PCAO-F exams, and Anthropic's CCAO-F exam guide notes the 4Ds in Chapter 0.3 underpin objectives across every domain.",
      "Core technical fact: Models predict tokens from frozen weights plus the current context window, with no built-in truth-checker.",
      "Core human fact: Neat Markdown, high fluency, and shown thinking never verify truth; you are the part that checks."
    ]
  };

  DATA.sectionOverviews["05"] = {
    title: "Section 5 Big Picture (Part I: The AI Worker Paradigm)",
    summary:
      "Part I defines what an AI Worker actually is, how it differs from a chatbot, assistant, automation, or agent, and how you design a one-page Role Contract governed by owned records rather than rented platforms.",
    bullets: [
      "Core deliverable across all 4 chapters: a one-page Role Contract (Drafts 1–3) built around Brightline's AP Worker or a role in your own field.",
      "Exam bridge: Builds foundations for Panaversity's PCAO-F exam (Anthropic CCAO-F Domains 3 & 5 plus OpenAI ChatGPT/dots/Space competencies).",
      "Crucial distinction: Durable account memory is NOT authoritative company knowledge; the worker is its records, not its machine."
    ]
  };

  DATA.sectionOverviews["06"] = {
    title: "Section 6 Big Picture (Part II: Managing AI Workers)",
    summary:
      "Part II teaches the human judgment layer around AI Workers: setting the brief, review checks, authority limits, and governed knowledge before work starts (Ch 5–8), scaling to schedules and company governance (Ch 9–10), and fixing failures from task records (Ch 11).",
    bullets: [
      "Certification milestone: Completes preparation for Panaversity's PCAO-F exam across all 6 CCAO-F domains (Output Evaluation & Quality Control is the heaviest at 20%, centered on Ch 6) plus OpenAI competencies.",
      "Part II Capstone (Milestone A, Manager): 6-criteria rubric (Outcome, Evidence, Governance, Portability, Communication, plus Review Contract written BEFORE delegation); needs at least Meets (2) on all 6 and >=14/18 points (at least 2 Exceeds).",
      "4Ds map: Delegation (Ch 7, 9), Description (Ch 5, 8), Discernment (Ch 6, 11), Diligence (Ch 10)."
    ]
  };

  DATA.chapters["01"] = [];
  DATA.chapters["02"] = [];
  DATA.chapters["03"] = [];
  DATA.chapters["04"] = [];
  DATA.chapters["05"] = [];
  DATA.chapters["06"] = [];
})();
