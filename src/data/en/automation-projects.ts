import type { Project, ProjectDetail } from "@/types/portfolio";

export const automationProjects: Project[] = [
  {
    title: "Automating InSpa’s Daily Sales Entries",
    slug: "inspa-accounting",
    group: "automation",
    context: "US spa chain · Accounting tools",
    description:
      "I built a tool that posts daily sales from five locations to QuickBooks. It replaced a manual import that required the accountant to convert and upload Excel files.",
    techStack: ["Claude Code", "QuickBooks"],
  },
  {
    title: "Tracking Out-of-Pocket Procedure Prices for Cashdoc",
    slug: "clinic-price-review",
    group: "automation",
    context: "Cashdoc, a Chunneung IT affiliate · Clinic directory",
    period: "2026",
    description:
      "I built a tool that reads procedure names and prices from tables and images on clinic websites and adds them to Cashdoc’s directory. Clinic staff can review and correct their own prices in an admin screen.",
    techStack: ["TypeScript", "OpenAI API", "Codex"],
  },
  {
    title: "A Slack Bot for Investigating Bug Reports",
    slug: "slack-issue-bot",
    group: "automation",
    context: "Personal project · Design and development",
    period: "Jul 2026",
    description:
      "When someone mentions a developer in a Slack bug report, the bot uses Claude Code to investigate and sends the developer a DM with a likely cause and a proposed fix. If the developer approves, the bot makes the change and opens a pull request.",
    techStack: ["Python", "Claude Code", "Slack API", "GitHub CLI"],
    githubUrl: "https://github.com/hoorangyee/dev-issue-analyze-bot",
  },
];

export const automationDetails: Record<string, ProjectDetail> = {
  "inspa-accounting": {
    lead: "Every day, the accountant at US spa chain InSpa downloaded sales reports for five locations as Excel files, converted them to CSV, and uploaded them to QuickBooks.",
    sections: [
      {
        heading: "Choosing the accounts for discounts and refunds",
        body: [
          "I built the first version with Claude Code. The day after the request, I sent the accountant the entries for one day of sales at one location. After reviewing them, they asked me to record discounts and refunds in separate accounts. I updated the posting rules accordingly.",
        ],
      },
      {
        heading: "Calculating card deposits from transactions",
        body: [
          "The API didn’t provide a deposit report, so I calculated card deposits from payment transactions. I grouped the transactions by deposit date and posted each day’s total to the ledger.",
        ],
      },
      {
        heading: "Posting historical and daily sales",
        body: [
          "I posted 71 days of historical sales in one batch. The accountant checked the ledger and confirmed there were no duplicates. I then set up daily posting to QuickBooks for all five locations.",
        ],
      },
    ],
  },
  "clinic-price-review": {
    lead: "The product team asked me to collect prices for Cashdoc’s clinic directory, focusing on procedures that Korea’s national health insurance doesn’t cover. Clinics published their prices in different formats and used different units.",
    sections: [
      {
        heading: "Reading price lists in tables and images",
        body: [
          "I parsed the tables on clinic websites and used an OpenAI vision model to read price lists posted as images. I recorded the unit, such as “per session,” alongside each procedure and kept both the minimum and maximum when a clinic quoted a range.",
        ],
      },
      {
        heading: "Checking the source and deciding what to publish",
        body: [
          "The code flagged entries with no numeric price, such as “ask at consultation,” and large changes from the previous price. I used Codex to compare the extracted names and prices with each clinic’s original page and flagged anything whose price or source was still unclear.",
          "I added 6,380 entries from 170 clinics. Of those, 1,445 (22.6%) needed another check, so I kept them out of the public listings. Later imports preserve changes clinic staff make to a price or its visibility.",
        ],
      },
    ],
  },
  "slack-issue-bot": {
    lead: "Whenever I got a bug report in Slack, I first had to read the thread and find the relevant code. I built and published a bot that starts its investigation from the original conversation and sends the developer a proposed fix.",
    sections: [
      {
        heading: "From a Slack mention to a proposed fix",
        body: [
          "When someone mentions the designated developer in a monitored channel, a local Claude Code session reads the conversation and inspects the repositories linked to that channel. The bot sends the developer a DM with the likely cause, a proposed fix, and what the change could affect.",
        ],
      },
      {
        heading: "Opening a pull request after approval",
        body: [
          "The developer can add steps to reproduce the bug in the DM and ask for a revised proposal. Up to that point, the bot has read-only access to the code. Once the developer selects Proceed, the bot edits the code in a separate Git worktree, opens a pull request with the GitHub CLI, and replies with the link.",
        ],
      },
      {
        heading: "A control panel from a contributor",
        body: [
          "I published setup instructions and sample DMs in Korean and English. Another developer contributed a browser-based panel for starting and stopping the bot and choosing which channels to monitor. I merged their pull request.",
        ],
      },
    ],
  },
};
