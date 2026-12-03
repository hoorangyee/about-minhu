import type { Project, ProjectDetail } from "@/types/portfolio";

export const internalAutomationProject: Project = {
  title: "Slack Notifications and Tools for Colleagues",
  slug: "deploy-notifier",
  group: "automation",
  context: "Chunneung IT · Internal workflow automation",
  period: "2026",
  description:
    "I built Slack alerts that send approvers a document link and reply to the original bug report when a hotfix goes live. I also shared tools for passing along customer inquiries and addressing code review feedback.",
  techStack: ["AWS Lambda", "Slack API", "Jira API", "GitHub Actions", "Claude Code", "Codex"],
};

export const internalAutomationDetail: ProjectDetail = {
  lead: "A colleague’s request led me to build the document approval notification. I built the release notification after noticing that people who reported bugs had to ask when they could start using a fix.",
  sections: [
    {
      heading: "Opening the right approval document from Slack",
      body: [
        "A colleague wanted to approve documents in Slack, but the Hiworks API didn’t support approvals at the time. I proposed sending each approver a direct link when it was their turn and deployed the notification to AWS Lambda within a day. The approver opens the link and approves the document in Hiworks.",
      ],
    },
    {
      heading: "Following up in the thread where a bug was reported",
      showDiagram: true,
      body: [
        "I set up GitHub Actions to register a release in Jira when a version branch is created. When a hotfix ships, a Vercel function verifies the deployment webhook signature and uses the GitHub API to find commits since the previous production release. It uses the Jira issue keys in those commits to find and reply to the original Slack threads.",
        "The tool initially announced every production deployment. Routine releases didn’t need a reply in each thread, so I narrowed the notifications to hotfixes, identified by branch, version, and commit message. The tool logs a warning when it can’t identify the release and skips a notification if the same commit ships again or the thread already has a completion reply.",
        "I added a way to replay a webhook and check which threads would receive a reply without sending any messages. I then rolled the notifications out to five projects used by the team.",
      ],
    },
    {
      heading: "Development tools shared with the team",
      body: [
        "I packaged two team procedures as skills for Claude Code and Codex. One covers sharing customer inquiries, and the other covers applying code review feedback. A teammate used the review skill to address comments on a pull request.",
      ],
    },
  ],
};
