import type { SkillCategory } from "@/types/portfolio";

export const skills: SkillCategory[] = [
  {
    category: "Programming languages",
    items: ["Python", "TypeScript", "C#", "Kotlin", "SQL"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Zustand", "Tailwind CSS", "Feature-Sliced Design"],
  },
  {
    category: "Backend",
    items: ["Spring", "JPA / Hibernate", "Kafka", "WebSocket", "SQL Server", "Amazon S3"],
  },
  {
    category: "Desktop",
    items: [".NET", "WPF", "Windows Forms", "WebView2 integration", "Interprocess communication"],
  },
  {
    category: "Automation & operations",
    items: ["GitHub Actions", "Slack API", "Jira API", "Sentry", "Google Analytics 4"],
  },
  {
    category: "AI tools & evaluation",
    items: ["Claude Code", "Codex", "OpenAI API", "Retrieval-augmented generation (RAG)", "Language model evaluation"],
  },
];
