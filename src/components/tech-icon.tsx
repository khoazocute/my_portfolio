import {
  siClaude,
  siCplusplus,
  siCrewai,
  siDocker,
  siFastapi,
  siFirebase,
  siGit,
  siGithub,
  siGithubactions,
  siGitlab,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siLanggraph,
  siLinux,
  siModelcontextprotocol,
  siMongodb,
  siMysql,
  siNodedotjs,
  siNumpy,
  siOpenjdk,
  siPandas,
  siPostgresql,
  siPostman,
  siPython,
  siPytest,
  siPytorch,
  siQdrant,
  siReact,
  siRedis,
  siScikitlearn,
  siSpringboot,
  siTensorflow,
  siTypescript,
} from "simple-icons";

// Logo thương hiệu (simple-icons, CC0). Thêm logo mới: import siTen từ "simple-icons"
// rồi thêm vào BRAND với một tên ngắn, sau đó dùng tên đó ở trường icon trong portfolio.ts.
const BRAND: Record<string, { path: string }> = {
  python: siPython,
  java: siOpenjdk,
  javascript: siJavascript,
  typescript: siTypescript,
  cplusplus: siCplusplus,
  html5: siHtml5,
  fastapi: siFastapi,
  springboot: siSpringboot,
  react: siReact,
  nodejs: siNodedotjs,
  postgresql: siPostgresql,
  qdrant: siQdrant,
  mysql: siMysql,
  mongodb: siMongodb,
  redis: siRedis,
  firebase: siFirebase,
  git: siGit,
  github: siGithub,
  githubactions: siGithubactions,
  gitlab: siGitlab,
  docker: siDocker,
  linux: siLinux,
  pytest: siPytest,
  postman: siPostman,
  pytorch: siPytorch,
  tensorflow: siTensorflow,
  scikitlearn: siScikitlearn,
  numpy: siNumpy,
  pandas: siPandas,
  gemini: siGooglegemini,
  langgraph: siLanggraph,
  mcp: siModelcontextprotocol,
  crewai: siCrewai,
  claude: siClaude,
};

// Icon nét cho những công nghệ không có logo trong simple-icons.
const OUTLINE: Record<string, React.ReactNode> = {
  bot: (
    <>
      <rect x="4" y="8" width="16" height="12" rx="3" />
      <path d="M12 8V4M9 13v1M15 13v1M2 14h2M20 14h2" />
      <circle cx="12" cy="3" r="1" />
    </>
  ),
  layers: (
    <>
      <path d="m12 2 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 17l9 5 9-5" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="m7 15 4-5 3 3 5-7" />
    </>
  ),
  code: (
    <>
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
    </>
  ),
  // XGBoost — cây quyết định
  tree: (
    <>
      <circle cx="12" cy="4.5" r="2" />
      <circle cx="6" cy="12" r="2" />
      <circle cx="18" cy="12" r="2" />
      <circle cx="3.5" cy="19.5" r="1.5" />
      <circle cx="9" cy="19.5" r="1.5" />
      <path d="M10.7 6 7.3 10.5M13.3 6l3.4 4.5M5.2 13.8 4.2 18M6.8 13.8 8.2 18" />
    </>
  ),
  // LightGBM — chiếc lá (leaf-wise growth)
  leaf: (
    <>
      <path d="M5 19c0-8 5-14 15-15 0 10-6 15-14 15Z" />
      <path d="M5 19 13 11" />
    </>
  ),
  // OpenAI API (simple-icons không có logo OpenAI) — mạng nút kết nối
  openai: (
    <>
      <path d="M12 3 19.8 7.5v9L12 21l-7.8-4.5v-9Z" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M12 3v6.5M19.8 16.5l-5.6-3.2M4.2 16.5l5.6-3.2" />
    </>
  ),
  // OpenAI Codex (simple-icons không có logo OpenAI) — cửa sổ terminal
  codex: (
    <>
      <rect x="2.5" y="4" width="19" height="16" rx="3" />
      <path d="m7 10 3 2.5L7 15M12.5 15h4.5" />
    </>
  ),
};

export function TechIcon({ icon, size = 24 }: { icon?: string; size?: number }) {
  const brand = icon ? BRAND[icon] : undefined;
  if (brand) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d={brand.path} />
      </svg>
    );
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {OUTLINE[icon ?? ""] ?? OUTLINE.code}
    </svg>
  );
}
