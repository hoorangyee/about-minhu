import type { Project, ProjectDetail } from "@/types/portfolio";

export const automationProjects: Project[] = [
  {
    title: "InSpa 매장 매출 자동 등록",
    slug: "inspa-accounting",
    group: "automation",
    context: "미국 스파 체인 · 회계 담당자용 도구",
    description:
      "회계 담당자가 매일 엑셀 파일을 변환해 장부에 올리던 일을 자동화했습니다. 이 도구는 다섯 매장의 하루 매출을 회계 소프트웨어 QuickBooks에 기록합니다.",
    techStack: ["Claude Code", "QuickBooks"],
  },
  {
    title: "캐시닥 비급여 시술 가격 수집",
    slug: "clinic-price-review",
    group: "automation",
    context: "관계사 캐시닥 · 병원 검색 서비스 ‘병원찾기’",
    period: "2026",
    description:
      "병원 홈페이지의 표와 이미지에서 시술명과 가격을 읽어 ‘병원찾기’에 등록하는 도구를 만들었습니다. 병원 담당자는 관리 화면에서 가격을 확인하고 수정할 수 있습니다.",
    techStack: ["TypeScript", "OpenAI API", "Codex"],
  },
  {
    title: "Slack으로 제보한 버그를 조사하는 AI 봇",
    slug: "slack-issue-bot",
    group: "automation",
    context: "개인 프로젝트 · 설계 및 개발",
    period: "2026.07",
    description:
      "Slack에서 담당 개발자를 태그해 버그를 제보하면 봇이 Claude Code로 관련 코드를 조사합니다. 예상 원인과 수정안을 개발자에게 개인 메시지로 보내고, 개발자가 승인하면 코드를 고쳐 검토 요청(PR)을 올립니다.",
    techStack: ["Python", "Claude Code", "Slack API", "GitHub CLI"],
    githubUrl: "https://github.com/hoorangyee/dev-issue-analyze-bot",
  },
];

export const automationDetails: Record<string, ProjectDetail> = {
  "inspa-accounting": {
    lead: "미국 스파 체인 InSpa의 회계 담당자는 매일 다섯 매장의 매출 자료를 엑셀로 내려받고 CSV로 변환해 회계 소프트웨어 QuickBooks에 올렸습니다.",
    sections: [
      {
        heading: "할인과 환불을 기록할 계정",
        body: [
          "Claude Code로 첫 버전을 만들고 요청 다음 날 한 매장의 하루치 매출 처리 결과를 보냈습니다. 회계 담당자가 내역을 검토한 뒤 할인과 환불을 별도 계정에 기록해 달라고 했습니다. 그 기준에 맞춰 등록 규칙을 고쳤습니다.",
        ],
      },
      {
        heading: "결제 내역에서 카드 입금액 계산",
        body: [
          "API에서 입금 보고서를 제공하지 않아 카드 입금액은 결제 내역에서 계산했습니다. 입금일이 같은 결제를 모아 그날의 합계를 장부에 기록했습니다.",
        ],
      },
      {
        heading: "과거 매출과 매일 들어오는 매출",
        body: [
          "과거 71일 치 매출을 한꺼번에 등록한 뒤 회계 담당자가 장부에 중복 내역이 없음을 확인했습니다. 이후 다섯 매장의 매출을 매일 QuickBooks에 자동으로 기록하도록 했습니다.",
        ],
      },
    ],
  },
  "clinic-price-review": {
    lead: "기획팀의 요청으로 캐시닥 ‘병원찾기’에 실을 병원별 비급여 가격을 수집했습니다. 건강보험이 적용되지 않는 시술의 이름과 가격을 찾아야 했는데, 병원마다 가격표의 형식과 가격을 표시하는 단위가 달랐습니다.",
    sections: [
      {
        heading: "표와 이미지에서 시술명과 금액 읽기",
        body: [
          "웹페이지의 표는 코드로 읽고 이미지 가격표는 OpenAI 비전 모델로 읽었습니다. 시술명과 금액에 ‘1회당’ 같은 단위를 함께 기록하고, 가격을 범위로 안내한 곳은 최저·최고 금액을 모두 보관했습니다.",
        ],
      },
      {
        heading: "원문 대조와 공개 여부 결정",
        body: [
          "‘상담 후 안내’처럼 금액이 없거나 이전에 수집한 가격과 차이가 큰 항목은 코드로 표시했습니다. Codex로 시술명과 금액을 병원 홈페이지 원문과 대조한 뒤에도 금액이나 출처가 불분명하면 확인 대상으로 남겼습니다.",
          "병원 170곳에서 수집한 시술 정보 6,380건을 등록했습니다. 이 중 다시 확인할 1,445건(22.6%)은 비공개로 등록했습니다. 병원 담당자가 직접 고친 가격이나 공개 설정은 다음 수집 때도 유지하도록 했습니다.",
        ],
      },
    ],
  },
  "slack-issue-bot": {
    lead: "업무 중 Slack으로 버그 제보를 받을 때마다 대화를 읽고 관련 코드를 찾았습니다. 이 과정을 줄이려고 개인 프로젝트로 봇을 만들어 공개했고, 업무에서도 잠시 사용했습니다.",
    sections: [
      {
        heading: "오류 제보에서 예상 원인과 수정안까지",
        body: [
          "지정한 채널에서 누군가 담당 개발자를 멘션하면 로컬에서 실행하는 Claude Code가 대화와 해당 채널에 연결한 저장소를 읽습니다. 봇이 예상 원인과 수정안, 수정이 영향을 줄 범위를 개발자에게 DM으로 보냅니다.",
        ],
      },
      {
        heading: "개발자가 승인한 수정안으로 PR 생성",
        body: [
          "개발자는 DM에서 오류를 재현하는 조건을 보태 수정안을 다시 받을 수 있습니다. 이때까지 봇은 코드만 읽습니다. 개발자가 ‘진행’을 누르면 봇이 별도 Git 작업 트리에서 코드를 수정하고 GitHub CLI로 PR을 열어 같은 대화에 링크를 남깁니다.",
        ],
      },
      {
        heading: "다른 개발자가 기여한 제어판",
        body: [
          "설치 방법과 DM 예시를 한국어와 영어로 정리해 저장소에 올렸습니다. 이후 다른 개발자가 브라우저에서 봇을 켜고 끄거나 대상 채널을 고를 수 있는 제어판을 추가했고, 그 PR을 병합했습니다.",
        ],
      },
    ],
  },
};
