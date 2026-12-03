import type { Experience } from "@/types/portfolio";

export const experiences: Experience[] = [
  {
    company: "전능아이티",
    role: "소프트웨어 엔지니어 · 병원용 소프트웨어 스마트닥터",
    period: "2024.08 ~ 현재",
    highlights: [
      "스마트닥터의 예약·진료 화면과 서버 API를 개발했습니다. 데스크톱 전용 화면 세 개는 독립 웹 앱으로 만들어 기존 프로그램 안에서 열 수 있게 했습니다.",
      "병원 콜센터의 엑셀 가져오기 기능을 개선했습니다. 파일을 검사할 때 전화번호로 고객을 함께 찾아 상담 화면에서 번호마다 다시 조회하던 단계를 없앴습니다.",
      "미국 스파 체인 InSpa의 회계 담당자와 할인·환불을 기록할 계정을 정하고, 다섯 매장의 매출이 매일 QuickBooks 장부에 올라가도록 자동화했습니다.",
      "관계사 캐시닥의 병원 검색 서비스를 위해 병원 홈페이지의 가격표를 읽는 도구를 만들었습니다. 병원 직원은 관리 화면에서 시술 가격을 고치거나 공개 여부를 선택할 수 있습니다.",
      "긴급 수정을 배포하면 버그를 처음 제보한 Slack 대화에 자동으로 답글을 남기도록 했습니다. 릴리스 태그와 Jira 버전 등록도 자동화했습니다.",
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
