import type { Experience } from "@/types/portfolio";

export const experiences: Experience[] = [
  {
    company: "Chunneung IT",
    role: "Software Engineer · SmartDoctor clinic software",
    period: "Aug 2024 to present",
    highlights: [
      "Built SmartDoctor’s scheduling and clinical interfaces and the APIs behind them. Rebuilt three desktop-only screens as standalone web apps that clinics can open inside the existing software.",
      "Improved how clinic call centers import records from Excel. The server now matches phone numbers to customer records as it checks the file, so the app no longer needs a separate request for each number.",
      "Automated daily sales entries in QuickBooks for all five locations of InSpa, a US spa chain. I worked with the accountant to record discounts and refunds in the correct accounts.",
      "Built a tool that reads price lists on clinic websites for Cashdoc, an affiliated company with a clinic directory. Clinic staff can edit procedure prices and choose which ones to publish.",
      "Built a tool that replies in the original Slack thread when a hotfix goes live. I also automated release tagging and version creation in Jira.",
    ],
    techStack: [
      "TypeScript",
      "React",
      "C#",
      ".NET",
      "Kotlin",
      "Spring",
      "Kafka",
      "MSSQL",
      "GitHub Actions",
      "Sentry",
    ],
  },
];
