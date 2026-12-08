// Toàn bộ nội dung trang nằm ở file này — sửa ở đây, không cần đụng vào giao diện.

export const PROFILE = {
  name: "Võ Đăng Khoa",
  initials: "VK",
  role: "FULLSTACK & AI ENGINEER",
  // Tiêu đề chia thành từng đoạn:
  //   gradient: true  → chữ chuyển màu xanh nhạt sang trắng
  //   highlight: true → chữ màu nhấn (xanh) phát sáng
  //   không ghi gì    → chữ trắng bình thường
  //   \n              → xuống dòng (trên màn hình máy tính)
  headline: [
    { text: "Growing every day", gradient: true },
    { text: "\n— " },
    { text: "eager to learn", highlight: true },
    { text: ",\nready to contribute." },
  ] as { text: string; highlight?: boolean; gradient?: boolean }[],
  // Bọc chữ trong **...** để tô đậm bằng màu nhấn.
  intro:
    "Hi, I’m Khoa, a final-year **Information Systems** student at the **University of Information Technology, VNU-HCM**. My background is in backend development and API design, and I’ve built full-stack applications end to end, including a clinic appointment platform that I deployed on **AWS EC2**. I also build **production AI agent systems** by designing multi-agent architectures, developing RAG pipelines, and integrating tools to **automate workflows**.",
  // File CV trong thư mục public/
  cvUrl: "/Vo-Dang-Khoa-CV.pdf",
  // Đặt ảnh vào thư mục public/ rồi ghi đường dẫn, ví dụ "/avatar.jpg". Để null sẽ ẩn ảnh.
  avatar: "/avatar-guitar.jpg" as string | null,
  // Các dòng trong khung developer.js (thêm/bớt dòng tùy ý).
  // fullName và role tự lấy từ name/role ở trên.
  code: {
    status: "3 months of hands-on experience with multi-agent systems and RAG pipelines",
    focus: "Multi-agent · RAG",
    stack: "stack: Python · Java · FastAPI · LLMs · React",
    education: "UIT – VNU-HCM",
    location: "Ho Chi Minh City",
  } as Record<string, string>,
  about: [
    "Beyond my technical skills, I have a genuine **passion for information technology** and am always curious about new tools, architectures, and approaches in software and AI. I’m a **self-directed learner** who takes the initiative to explore unfamiliar topics through documentation, source code, and hands-on experiments. That habit helps me pick up new concepts and technologies quickly and **adapt to new work environments**. I bring energy, initiative, and a willingness to keep learning as the field evolves.",
  ],
  education: {
    school: "University of Information Technology, VNU-HCM",
    major: "Information Systems",
    period: "2023 – 2027",
    gpa: "8.5/10",
  },
  certificates: [{ name: "TOEIC", score: "715/990" }],
};

export const CONTACT = {
  email: "vodangkhoa0524@gmail.com",
  github: "https://github.com/khoazocute",
  // Thêm link LinkedIn nếu có, ví dụ "https://linkedin.com/in/ten-ban"
  linkedin: "" as string,
  location: "Ho Chi Minh City",
};

// Mỗi nhóm là một hàng, với thẻ công nghệ có icon và thẻ chữ cho các khái niệm.
export const SKILLS_INTRO =
  "I use LLM frameworks to build agents, backend frameworks and databases to build applications, and AI coding assistants to support development.";

export type SkillTile = { name: string; icon?: string };
export type SkillGroup = {
  category: string;
  tiles?: SkillTile[];
  concepts?: string[];
};

export const SKILLS: SkillGroup[] = [
  {
    category: "AI Agent & LLM Engineering",
    tiles: [
      { name: "Google ADK", icon: "bot" },
      { name: "LangGraph", icon: "langgraph" },
      { name: "CrewAI", icon: "crewai" },
      { name: "LlamaIndex", icon: "layers" },
      { name: "ReAct", icon: "bot" },
      { name: "MCP", icon: "mcp" },
    ],
    concepts: [
      "Multi-agent systems",
      "Prompt engineering",
      "Tool calling",
      "RAG pipelines",
      "Agent harnesses",
    ],
  },
  {
    category: "Classical ML",
    tiles: [
      { name: "Linear Regression", icon: "chart" },
      { name: "XGBoost", icon: "tree" },
      { name: "LightGBM", icon: "leaf" },
      { name: "Random Forest", icon: "tree" },
      { name: "NumPy", icon: "numpy" },
      { name: "Pandas", icon: "pandas" },
      { name: "Matplotlib/Seaborn", icon: "chart" },
      { name: "scikit-learn", icon: "scikitlearn" },
      { name: "PyTorch", icon: "pytorch" },
      { name: "TensorFlow", icon: "tensorflow" },
    ],
  },
  {
    category: "Programming Languages",
    tiles: [
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
      { name: "JavaScript (ES6+)", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "C++", icon: "cplusplus" },
    ],
  },
  {
    category: "Frameworks/Libraries",
    tiles: [
      { name: "FastAPI", icon: "fastapi" },
      { name: "Spring Boot", icon: "springboot" },
      { name: "React", icon: "react" },
      { name: "Node.js", icon: "nodejs" },
    ],
  },
  {
    category: "Databases",
    tiles: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "Qdrant", icon: "qdrant" },
      { name: "MySQL", icon: "mysql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "Redis", icon: "redis" },
    ],
  },
  {
    category: "Tools & Platforms",
    tiles: [
      { name: "Git/GitHub", icon: "github" },
      { name: "GitLab", icon: "gitlab" },
      { name: "Docker", icon: "docker" },
      { name: "Linux", icon: "linux" },
      { name: "GitHub Actions", icon: "githubactions" },
      { name: "Playwright", icon: "code" },
      { name: "AWS EC2", icon: "layers" },
    ],
  },
];

// Con số nổi bật hiển thị dạng thẻ (lấy từ kết quả thật trong CV).
export type Metric = { value: string; label: string };

export type Experience = {
  company: string;
  team: string;
  role: string;
  period: string;
  project: string;
  githubUrl?: string;
  tags: string[];
  highlights: string[];
  metrics?: Metric[];
};

export const EXPERIENCE_LABEL_DETAIL = "TMA Solutions · AI Engineer & Backend";

export const EXPERIENCE: Experience[] = [
  {
    company: "TMA Solutions",
    team: "AI Agent Team",
    role: "Backend Developer & AI Engineer · Team of 4",
    period: "Jul 2026 – Oct 2026",
    project: "QA-Agent | AI-Powered Test Automation",
    githubUrl: "https://github.com/khoazocute/automation-testing-agent",
    tags: ["Python", "Google ADK", "Gemini", "Playwright", "pytest"],
    highlights: [
      "Orchestrated a **multi-agent workflow** with Google ADK and Gemini, using tool calls to retrieve project context and generate or edit test code.",
      "Turned requirements into **human-reviewed test cases** and executable UI and API tests. Linked results to requirements and captured logs, screenshots, and JUnit XML.",
      "Used **Python AST checks** for test case coverage, assertions, and HTTP status codes, plus pytest --collect-only and bounded LLM repair.",
      "Built a harness for **six agents** with step limits, loop detection, tool-call timeouts, and structured logs. It blocked **16 tool calls** in one run after the script generator hit its step limit.",
      "Evaluated agents’ **first tool calls** against expected actions using simulated tool results and workflow context.",
    ],
  },
];

export const HANDS_ON_EXPERIENCE = {
  title: "What I’ve Learned",
  highlights: [
    "Learned to prototype AI agents with prompt engineering, tool calling, and MCP. Explored LangGraph and CrewAI for multi-agent orchestration.",
    "Practiced designing multi-agent workflows with defined roles, shared state, and handoffs. Studied framework, context, tool, orchestration, evaluation, security, governance, and AgentOps harnesses, including tool permissions, timeouts, bounded retries, and model fallback.",
    "Studied RAG design, including chunking strategies, indexing, and hybrid search.",
    "Practiced using test cases and scoring criteria to evaluate tool selection and refine prompts. Wrote and ran Playwright UI tests with locators and assertions.",
  ],
};

export type Project = {
  title: string;
  role?: string;
  period?: string;
  description: string;
  tags: string[];
  highlights?: string[];
  metrics?: Metric[];
  // Ảnh chụp giao diện (trình chiếu trượt ngang), đặt trong thư mục public/,
  // ví dụ ["/projects/booking-clinic/1.png", "/projects/booking-clinic/2.png"]
  // Mỗi ảnh là đường dẫn, hoặc { src, caption } để có chú thích trên thanh tiêu đề khi xem lớn.
  images?: (string | { src: string; caption?: string })[];
  // Chữ hiện trên thanh trình duyệt của khung ảnh (VD: tên miền demo)
  address?: string;
  demoUrl?: string;
  githubUrl?: string;
};

const LAND_LAW_RAG = {
  id: "land-law-rag",
  title: "Land Law RAG",
  githubUrl: "https://github.com/khoazocute/land-law-rag",
  role: "AI Engineer & Backend Developer",
  images: [
    { src: "/projects/land-law-rag/giao-dien.jpg", caption: "Search interface and legal filters" },
    { src: "/projects/land-law-rag/hoi-dap-thu-hoi-dat.png", caption: "Land recovery answer with article and clause citations" },
  ],
  tags: ["Python", "LlamaIndex", "Qdrant", "BGE-M3", "Ollama", "Gemini", "FastAPI", "Streamlit", "Docker", "Pytest"],
  description:
    "A RAG system that answers questions about Vietnam's Land Law and cites the exact article, clause and point, or declines when the law is silent.",
  highlights: [
    "Built a custom LlamaIndex retriever over Qdrant using **hybrid search (BM25 + BGE-M3 vectors fused with RRF)** and **exact article lookup**, raising **Hit@1 from 80.5% to 87.8%** and **nDCG@4 from 81.9% to 89.3%** over vector-only on 120 legal questions (Hit@4 95.1%, Recall@4 91.7%).",
    "Applied **structure-aware chunking** along Chương/Điều/Khoản/Điểm with **small-to-big retrieval** (rank by clause, answer by article) for **exact-clause citations**.",
    "Added **conversation memory** that rewrites follow-up questions with **rules plus an LLM fallback**, raising **follow-up Hit@1 from 33% to 71%** across long conversations.",
    "Built a **120-question golden dataset** scored with **LLM-as-a-judge** and a dev/test split (**second-judge κ 0.73**); failure analysis found **over-refusal and missing clarifying questions**, which led to prompt behaviour rules.",
  ],
  metrics: [
    { value: "80.5% → 87.8%", label: "HIT@1 RETRIEVAL" },
    { value: "95.1%", label: "HIT@4" },
    { value: "91.7%", label: "RECALL@4" },
  ],
} satisfies Project & { id: string };

export const FEATURED_PROJECT: Project = {
  title: "Booking Clinic System",
  images: [
    { src: "/projects/booking-clinic/trang-chu.jpg", caption: "Home page" },
    { src: "/projects/booking-clinic/chuyen-khoa.jpg", caption: "Browse medical specialties" },
    { src: "/projects/booking-clinic/bac-si.jpg", caption: "Find doctors by specialty" },
    { src: "/projects/booking-clinic/chi-tiet-bac-si.jpg", caption: "Doctor profile and appointment booking" },
    { src: "/projects/booking-clinic/bac-si-tong-quan.jpg", caption: "Doctor dashboard" },
    { src: "/projects/booking-clinic/admin-tong-quan.jpg", caption: "Admin dashboard" },
    { src: "/projects/booking-clinic/admin-chat-luong-ai.jpg", caption: "Admin dashboard for AI assistant quality" },
  ],
  address: "3-106-10-9.sslip.io",
  demoUrl: "https://3-106-10-9.sslip.io/",
  role: "Full-Stack Developer & Team Lead",
  period: "03/2026 – 06/2026",
  description:
    "A clinic appointment platform for patients, doctors, and administrators, with scheduling, VNPay payments, medical records, prescriptions, and reviews. An AI assistant answers questions and helps patients book appointments through chat.",
  tags: [
    "Java", "Spring Boot", "ReactJS", "Spring Security", "MySQL", "Redis",
    "FastAPI", "Gemini", "pgvector", "Docker", "AWS EC2",
  ],
  highlights: [
    "Prevented double booking with pessimistic locking in MySQL (SELECT … FOR UPDATE). With **50 concurrent requests** for the same slot, the system created one appointment and returned HTTP 409 for the other 49.",
    "Verified VNPay signatures with HMAC-SHA512, processed payment notifications (IPNs) idempotently, and automatically canceled unpaid appointments after 10 minutes.",
    "Implemented JWT access and refresh tokens, Google and Facebook sign-in, and role-based access control. Delivered real-time notifications via WebSocket/STOMP and used Redis for caching, API rate limiting, and AI usage quotas.",
    "Built an **agentic RAG** assistant with FastAPI, Gemini tool calling, and hybrid retrieval using pgvector and BM25. It finds doctors and available slots, cites sources, books appointments after confirmation, and hands off to staff when needed.",
    "Improved top-1 specialty recommendation accuracy from **40% with keyword matching to 91.4%** on a dedicated test set. Retrieval reached **97.6% Recall@5** across 102 questions, including Vietnamese queries without diacritics and varied phrasings.",
    "Set up CI/CD with GitHub Actions, ran **200 tests**, and deployed to AWS EC2.",
  ],
  metrics: [
    { value: "50", label: "Concurrent requests" },
    { value: "91.4%", label: "Top-1 specialty accuracy" },
    { value: "97.6%", label: "Recall@5" },
    { value: "200", label: "CI tests" },
  ],
  githubUrl: "https://github.com/khoazocute/booking-clinic-system",
};

export const EXPERIENCE_PROJECTS: (Project & { id: string })[] = [
  LAND_LAW_RAG,
  {
    id: "personal-ai-agent-assistant",
    title: "Personal AI Agent Assistant",
    role: "AI Engineer & Backend Developer",
    images: [
      { src: "/projects/ai-agent-assistant/agent-flow.jpg", caption: "Agent Flow — multi-agent workflow" },
      { src: "/projects/ai-agent-assistant/tong-quan.jpg", caption: "Finances and calendar overview" },
      { src: "/projects/ai-agent-assistant/chat.jpg", caption: "Chat with the assistant" },
      { src: "/projects/ai-agent-assistant/chi-tieu.jpg", caption: "Expense tracking and receipt scanning" },
      { src: "/projects/ai-agent-assistant/agentops.jpg", caption: "AgentOps dashboard" },
    ],
    address: "ai-agent-assistant",
    githubUrl: "https://github.com/khoazocute/ai-agent-assistant",
    description:
      "An AI assistant for managing expenses, calendar events, and email through Telegram and the web. It supports text, receipt images, and voice messages.",
    tags: ["Python", "FastAPI", "Gemini SDK", "PostgreSQL", "React", "TypeScript", "Docker"],
    highlights: [
      "Implemented **ReAct** using the Gemini SDK, built a **7-module agent harness**, and added a Supervisor to coordinate **3 agents**.",
      "Generated JSON Schema from Python type hints, validated tool arguments with **Pydantic**, and encrypted OAuth tokens with **Fernet**. Configured approval rules in YAML to require approval before sending emails or deleting data.",
      "Streamed tool calls in real time via **FastAPI SSE**, stored parent–child traces with SQLAlchemy, and built step-by-step replay in React. The dashboard shows tool inputs and outputs, success rates, **p50/p95 latency**, and token usage by agent.",
      "Wrote **42 evaluation scenarios** to verify tool calls and database state. Ran tests against SQLite and PostgreSQL in **GitHub Actions**. All **197 backend tests** passed locally.",
    ],
  },
];
