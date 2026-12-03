import type { Project, ProjectDetail } from "@/types/portfolio";

export const internalAutomationProject: Project = {
  title: "사내 결재·배포 알림과 개발 도구",
  slug: "deploy-notifier",
  group: "automation",
  context: "전능아이티 · 사내 업무 자동화",
  period: "2026",
  description:
    "결재할 차례가 오면 문서 링크를 보내고, 긴급 수정을 배포하면 버그를 제보한 대화에 답글을 남기는 Slack 알림을 만들었습니다. 고객 문의 공유와 코드 리뷰에 쓰는 도구도 팀에 배포했습니다.",
  techStack: ["AWS Lambda", "Slack API", "Jira API", "GitHub Actions", "Claude Code", "Codex"],
};

export const internalAutomationDetail: ProjectDetail = {
  lead: "전자결재 알림은 동료의 요청으로 만들었습니다. 배포 알림은 오류를 제보한 동료가 수정 사항을 언제부터 쓸 수 있는지 따로 확인하는 모습을 보고 시작했습니다.",
  sections: [
    {
      heading: "결재할 문서를 Slack에서 열기",
      body: [
        "동료는 Slack에서 바로 결재하고 싶어 했지만 당시 하이웍스 API는 문서 승인을 지원하지 않았습니다. 결재할 차례에 문서 링크를 DM으로 보내는 방식을 제안해 착수 하루 만에 AWS Lambda에 배포했습니다. 담당자는 링크로 문서를 열고 하이웍스에서 승인합니다.",
      ],
    },
    {
      heading: "오류를 제보한 대화에 배포 소식 전달",
      showDiagram: true,
      body: [
        "버전 브랜치를 만들면 GitHub Actions가 Jira에 릴리스를 등록하도록 했습니다. 긴급 수정을 배포하면 Vercel 함수가 배포 웹훅의 서명을 확인하고 GitHub API로 직전 운영 배포 이후의 커밋을 조회합니다. 커밋에 적힌 Jira 이슈 키로 오류를 제보한 Slack 스레드를 찾아 답글을 남깁니다.",
        "처음에는 모든 운영 배포를 알렸지만 정기 릴리스 때마다 답글을 남길 필요는 없었습니다. 브랜치와 버전, 커밋 메시지로 긴급 수정을 구분하고 정보가 부족하면 경고만 기록하도록 했습니다. 같은 커밋을 다시 배포하거나 스레드에 이미 완료 답글이 있으면 알림을 생략합니다.",
        "실제 메시지를 보내지 않고 웹훅을 다시 실행해 어느 스레드에 답글을 남길지 확인할 수 있도록 했습니다. 이후 팀에서 쓰는 프로젝트 다섯 개에 적용했습니다.",
      ],
    },
    {
      heading: "동료와 함께 쓰는 개발 도구",
      body: [
        "고객 문의를 팀에 공유하는 절차와 PR 리뷰 의견을 코드에 반영하는 절차를 Claude Code·Codex용 스킬로 만들어 팀에 배포했습니다. 동료는 이 스킬로 실제 PR에 달린 리뷰 의견을 반영했습니다.",
      ],
    },
  ],
};
