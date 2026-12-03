import type { SkillCategory } from "@/types/portfolio";

export const skills: SkillCategory[] = [
  {
    category: "프로그래밍 언어",
    items: ["Python", "TypeScript", "C#", "Kotlin", "SQL"],
  },
  {
    category: "프론트엔드",
    items: ["React", "Next.js", "Zustand", "Tailwind CSS", "Feature-Sliced Design"],
  },
  {
    category: "백엔드",
    items: ["Spring", "JPA / Hibernate", "Kafka", "WebSocket", "SQL Server", "Amazon S3"],
  },
  {
    category: "데스크톱",
    items: [".NET", "WPF", "Windows Forms", "WebView2 연동", "프로세스 간 통신"],
  },
  {
    category: "자동화 · 운영",
    items: ["GitHub Actions", "Slack API", "Jira API", "Sentry", "Google Analytics 4"],
  },
  {
    category: "AI 도구 · 평가",
    items: ["Claude Code", "Codex", "OpenAI API", "검색 증강 생성(RAG)", "언어 모델 평가"],
  },
];
