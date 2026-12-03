import type { Project } from "@/types/portfolio";
import { automationProjects } from "./automation-projects";
import { internalAutomationProject } from "./internal-automation";
import { projects as projectsKo } from "@/data/projects";

const linksOf = (slug: string) => {
  const ko = projectsKo.find((p) => p.slug === slug);
  return {
    githubUrl: ko?.githubUrl,
    demoUrl: ko?.demoUrl,
    demoVideoUrl: ko?.demoVideoUrl,
    paperUrl: ko?.paperUrl,
  };
};

export const projects: Project[] = [
  ...automationProjects,
  internalAutomationProject,
  {
    title: "LRAGE · Evaluating AI Answers to Legal Questions",
    slug: "lrage",
    group: "research",
    context: "University of Seoul NLP Lab · Co-first author",
    period: "Research 2024–2025",
    description:
      "Our team built a tool to compare AI answers to the same legal questions. I built the interface for choosing search methods and models, and the system that grades answers against each question’s criteria. In July 2026, I added a web interface for comparing results across experiments.",
    techStack: ["Python", "lm-evaluation-harness", "Pyserini", "Gradio", "FastAPI", "React"],
    ...linksOf("lrage"),
  },
  {
    title: "Woodshed · A Guitar Practice Notebook",
    slug: "woodshed",
    group: "research",
    context: "Personal project · From idea to deployment",
    period: "2026",
    description:
      "I built Woodshed to keep track of short guitar phrases I learned and play them back. Players can enter notes by hand or import a picture of guitar tab, correct any misread notes, and share the result with other musicians.",
    techStack: ["Next.js", "TypeScript", "Web Audio", "OpenAI API", "Drizzle", "Turso"],
    ...linksOf("woodshed"),
  },
  {
    title: "Inquiry Tracking for Clinic Call Centers",
    slug: "call-center-crm",
    group: "product",
    context: "SmartDoctor clinic software · Interface and API development",
    period: "2026",
    description:
      "I built the screens clinic call center staff use to log inquiries and take notes. When someone gets in touch again, staff can see the notes from earlier conversations on the same screen, even if the person contacted the clinic a different way.",
    techStack: ["React", "TypeScript", "Kotlin", "WebSocket", "MSSQL"],
  },
  {
    title: "Moving the SmartDoctor Desktop App to 64-bit",
    slug: "desktop-x64",
    group: "product",
    context: "Chunneung IT · Migration design and implementation",
    period: "2025",
    description:
      "When we moved SmartDoctor to 64-bit, clinics still depended on 32-bit software to connect their phones and payment terminals. I moved those connections into a separate program that talks to the new app, so clinics could keep using their equipment.",
    techStack: ["C#", ".NET", "WPF", "IPC", "Sentry"],
  },
  {
    title: "Moving SmartDoctor’s Desktop Screens to the Web",
    slug: "crm-web-migration",
    group: "archive",
    context: "Chunneung IT · Scheduling and clinical interfaces and APIs",
    period: "2025–present",
    description:
      "We moved scheduling and clinical records to the web one screen at a time so clinic staff could keep working in the desktop app. I connected the new screens to the app so staff could open them with their existing sign-in and settings.",
    techStack: ["React", "TypeScript", "Zustand", "Kotlin", "C#", "WebView2"],
  },
  {
    title: "Automating Code Signing for Windows Apps",
    slug: "windows-code-signing",
    group: "archive",
    context: "Chunneung IT · Release tools for development teams",
    period: "2026.08–09",
    description:
      "Our developers needed a physical USB token to sign Windows apps for release. I moved signing to the cloud and built a shared tool that teams can use to sign files and verify their signatures as part of a build.",
    techStack: ["GitHub Actions", "PowerShell", "DigiCert KeyLocker"],
  },
  {
    title: "Toss Payment Terminal Integration",
    slug: "payment-terminal",
    group: "archive",
    context: "SmartDoctor · Desktop, web, and server development",
    period: "2026",
    description:
      "I connected the clinic checkout screen to Toss payment terminals. When the two connected to different servers, the terminal appeared offline. I used Kafka to share session information across servers so the checkout screen could reach the terminal.",
    techStack: ["Kafka", "WebSocket", "C#", "React", "Zustand"],
  },
  {
    title: "Korean Architecture: A Prediction Model",
    slug: "architecture-prediction-model",
    group: "archive",
    context: "Joint entry with a teammate studying architecture",
    period: "2026",
    description:
      "We explored how people’s choices might change if spaces were designed around AI predictions of their behavior. I helped trace how behavior in those spaces would feed back into future predictions. My teammate connected the idea to architectural history and created the visuals.",
    impact: "Selected entry, Young Architects Forum architecture competition (2026)",
    techStack: [],
    roles: ["Research question", "Analysis of space and behavior", "Presentation review"],
    bookUrl: "https://a5124-architecture-book.vercel.app",
  },
];
