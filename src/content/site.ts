export type Category = keyof typeof copy.filters;
export const profile = {
  "name": "Dareen Esleem",
  "email": "dareen1872001@gmail.com",
  "github": "https://github.com/engdareenbassamesleem",
  "linkedin": "https://www.linkedin.com/in/dareenesleem2001/"
};
export const copy = {
  "nav": [
    "3D Lab",
    "Work",
    "About",
    "Expertise"
  ],
  "contact": "Let’s talk",
  "menu": "Toggle navigation",
  "eyebrow": "DAREEN ESLEEM / AI ENGINEER",
  "title": [
    "Ideas into",
    "systems that",
    "think."
  ],
  "intro": "I build Python APIs, monitor n8n workflows and design AI assistants that show where their answers come from.",
  "explore": "Explore my work",
  "meet": "A little about me",
  "scroll": "SCROLL TO EXPLORE",
  "sceneLabel": "INTERACTIVE EXPERIMENT / 001",
  "neural": "Neural core",
  "orbital": "Orbital field",
  "drag": "Move to explore · drag to rotate",
  "pause": "Pause animation",
  "play": "Play animation",
  "rotate": "Rotate scene",
  "fallback": "A network of ideas, connected.",
  "strip": [
    "Applied AI",
    "Human-centered software",
    "Mathematical thinking"
  ],
  "workLabel": "02 / SELECTED WORK",
  "workTitle": "From curiosity",
  "workAccent": "to code.",
  "workIntro": "Explore a failed workflow, a question about a PDF, or a clinic booking request. Four projects include source code. The lead qualification study shows the workflow step by step.",
  "filters": {
    "all": "All projects",
    "automation": "AI automation",
    "product": "AI applications"
  },
  "details": "Explore project",
  "source": "View source on GitHub",
  "close": "Close project",
  "approach": "The approach",
  "scope": "Current scope",
  "builtWith": "BUILT WITH",
  "aboutLabel": "03 / THE PERSON BEHIND THE WORK",
  "aboutTitle": "Analytical mind.",
  "aboutAccent": "Creative instinct.",
  "aboutBody": "I’m Dareen Esleem, an AI automation developer and mathematics master’s student in Gaza, Palestine. I use Python and TypeScript to build tools that help people understand what a system did and why.",
  "aboutSecond": "In FlowMedic, I track what happens when a failed execution appears twice. In RAGSource, I check how an assistant responds when a PDF offers too little evidence. My 3D experiments explore how people interact with software.",
  "principle": "Start with the problem. Build with intention.",
  "education": "FOUNDATION",
  "educationValue": "BSc Mathematics · 2025 · MSc in progress",
  "focus": "CURRENT FOCUS",
  "focusValue": "AI automation, retrieval and Python APIs",
  "expertiseLabel": "04 / MY PRACTICE",
  "expertiseTitle": "Built on logic.",
  "expertiseAccent": "Made for people.",
  "expertise": [
    {
      "title": "AI applications",
      "body": "Build document search and question answering with page references and a fallback for weak matches.",
      "tags": [
        "RAG",
        "Embeddings",
        "Gemini"
      ]
    },
    {
      "title": "Workflow automation",
      "body": "Connect services through APIs and webhooks, then track failures and repeated events.",
      "tags": [
        "n8n",
        "Python",
        "FastAPI"
      ]
    },
    {
      "title": "Interactive software",
      "body": "Design interfaces for reviewing incidents, exploring results and interacting with 3D scenes.",
      "tags": [
        "React",
        "TypeScript",
        "Three.js"
      ]
    }
  ],
  "contactLabel": "05 / NEXT CONNECTION",
  "contactTitle": "Good things start",
  "contactAccent": "with a conversation.",
  "contactBody": "I’m open to remote engineering roles and freelance projects. Tell me about the workflow, the tools involved and what you want to improve.",
  "email": "Send an email",
  "copyEmail": "Copy email address",
  "copied": "Email copied",
  "copyFailed": "Copy unavailable. You can select the email below.",
  "footer": "Built with curiosity, mathematics & a little Three.js.",
  "back": "Back to top"
};
export const projects = [
  {
    "id": "flowmedic",
    "title": "FlowMedic AI",
    "category": "automation",
    "href": "https://github.com/engdareenbassamesleem/flowmedic-ai",
    "stack": [
      "Python",
      "FastAPI",
      "n8n",
      "Next.js",
      "SQLite"
    ],
    "label": "AUTOMATION / OBSERVABILITY",
    "status": "Active portfolio build",
    "description": "Turn failed n8n runs into incidents that an operator can investigate, even when the same execution appears twice.",
    "approach": "A Python service reads n8n history, records incidents in SQLite and calculates workflow health. The Next.js dashboard presents the evidence and optional diagnosis suggestions.",
    "scope": "The n8n connection is read-only. A person reviews suggested fixes and decides what to change."
  },
  {
    "id": "ragsource",
    "title": "RAGSource",
    "category": "product",
    "href": "https://github.com/engdareenbassamesleem/ragsource",
    "stack": [
      "Python",
      "FastAPI",
      "FastEmbed",
      "Gemini"
    ],
    "label": "DOCUMENT SEARCH",
    "status": "Working prototype",
    "description": "Ask a question about a PDF and check the answer against cited pages and excerpts.",
    "approach": "The pipeline keeps page numbers with text chunks, ranks them by similarity and sends qualifying passages to the model with source labels.",
    "scope": "If no passage meets the threshold, the service skips generation. Readers can check claims against the cited excerpts."
  },
  {
    "id": "dentivo",
    "title": "Dentivo AI",
    "category": "product",
    "href": "https://github.com/engdareenbassamesleem/dentivo-ai",
    "stack": [
      "React",
      "TypeScript",
      "Firebase",
      "Gemini"
    ],
    "label": "PRODUCT / AI ASSISTANT",
    "status": "Application prototype",
    "description": "Explore how a dental practice could collect appointment requests and answer common questions in a single interface.",
    "approach": "A React interface backed by Firebase services, with a Gemini-powered assistant for patient questions and structured booking-request collection.",
    "scope": "A prototype for synthetic data. Staff would still need to confirm availability and approve bookings."
  },
  {
    "id": "sourcedesk",
    "title": "SourceDesk",
    "category": "product",
    "href": "https://github.com/engdareenbassamesleem/AI-Chatbot-WebApp",
    "stack": [
      "Python",
      "BM25",
      "JavaScript"
    ],
    "label": "FAQ RETRIEVAL",
    "status": "Local demo",
    "description": "Find an existing FAQ answer and see which words matched the source.",
    "approach": "A lexical ranker scores FAQ entries and returns the original answer with its source label. The interface also handles questions with no match.",
    "scope": "The search relies on shared vocabulary. A paraphrase with different terms can miss a relevant entry."
  },
  {
    "id": "leadengine",
    "title": "Dareen AI Lead Engine",
    "category": "automation",
    "href": null,
    "stack": [
      "n8n",
      "AI / LLMs",
      "APIs",
      "Webhooks",
      "Google Sheets / Database Integrations"
    ],
    "label": "AI AUTOMATION PROJECT",
    "status": "Workflow study",
    "description": "An AI-powered n8n system for capturing, analyzing, qualifying, and scoring incoming leads before triggering an automated business workflow.",
    "approach": "Lead Capture → Data Processing → AI Analysis → Lead Qualification → Lead Scoring → Automated Action. AI analyzes and classifies incoming information, assigns qualification or priority details, and supports the appropriate automated action.",
    "scope": "The six steps illustrate the workflow design. Source code and a live demo are unavailable."
  }
];
export type Project = (typeof projects)[number];
