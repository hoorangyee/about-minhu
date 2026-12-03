import type { Project } from "@/types/portfolio";
import { automationProjects } from "./automation-projects";
import { internalAutomationProject } from "./internal-automation";

export const projects: Project[] = [
  ...automationProjects,
  internalAutomationProject,
  {
    title: "LRAGE · 법률 질의응답 평가 도구",
    slug: "lrage",
    group: "research",
    context: "서울시립대학교 자연어처리 연구실 · 공동 제1저자",
    period: "연구 2024–2025",
    description:
      "연구팀과 함께 같은 법률 질문에 대한 AI 답변을 비교하는 도구를 만들었습니다. 저는 검색 방식과 언어 모델을 선택하는 실험 화면과 문항별 채점 기능을 맡았습니다. 2026년 7월에는 실험 결과를 비교하는 웹 화면을 추가했습니다.",
    techStack: ["Python", "lm-evaluation-harness", "Pyserini", "Gradio", "FastAPI", "React"],
    githubUrl: "https://github.com/hoorangyee/LRAGE",
    demoVideoUrl: "https://youtu.be/5RU4q2eRqQ0",
    paperUrl: "https://arxiv.org/abs/2504.01840",
  },
  {
    title: "Woodshed · 기타 연습 노트",
    slug: "woodshed",
    group: "research",
    context: "개인 프로젝트 · 기획부터 배포까지",
    period: "2026",
    description:
      "기타를 연습하며 배운 짧은 구절을 기록하고 다시 들어보려고 만든 웹 앱입니다. 악보를 직접 입력하거나 타브 악보 이미지를 올려 음을 읽어 올 수 있습니다. 잘못 읽은 음은 고쳐서 저장하고 다른 연주자와 공유할 수 있습니다.",
    techStack: ["Next.js", "TypeScript", "Web Audio", "OpenAI API", "Drizzle", "Turso"],
    githubUrl: "https://github.com/hoorangyee/woodshed",
  },
  {
    title: "콜센터 상담 관리 시스템",
    slug: "call-center-crm",
    group: "product",
    context: "병원용 소프트웨어 스마트닥터 · 화면과 API 개발",
    period: "2026",
    description:
      "병원 콜센터 상담사가 문의를 접수하고 상담 내용을 기록하는 화면을 만들었습니다. 새 문의가 들어오면 같은 고객이 다른 경로로 남긴 상담 기록도 한 화면에서 확인할 수 있습니다.",
    techStack: ["React", "TypeScript", "Kotlin", "WebSocket", "MSSQL"],
  },
  {
    title: "스마트닥터 데스크톱 앱 64비트 전환",
    slug: "desktop-x64",
    group: "product",
    context: "전능아이티 · 전환 방식 제안과 개발",
    period: "2025",
    description:
      "스마트닥터를 64비트로 옮길 때 병원의 전화와 결제 단말기는 32비트 소프트웨어로만 연결할 수 있었습니다. 장비 연결을 별도 프로그램에 맡기고 새 앱과 통신하도록 만들어 병원이 기존 장비를 계속 쓸 수 있게 했습니다.",
    techStack: ["C#", ".NET", "WPF", "IPC", "Sentry"],
  },
  {
    title: "스마트닥터 데스크톱 화면의 웹 전환",
    slug: "crm-web-migration",
    group: "archive",
    context: "전능아이티 · 예약·진료 화면과 API 개발",
    period: "2025–현재",
    description:
      "병원 직원들이 기존 프로그램을 쓰면서 새 기능을 이용할 수 있도록 예약과 진료 화면을 하나씩 웹으로 옮겼습니다. 새 화면을 데스크톱 앱 안에서 열고 기존 로그인 상태와 설정을 이어서 쓰도록 연결했습니다.",
    techStack: ["React", "TypeScript", "Zustand", "Kotlin", "C#", "WebView2"],
  },
  {
    title: "Windows 앱 배포 파일 서명 자동화",
    slug: "windows-code-signing",
    group: "archive",
    context: "전능아이티 · 사내 개발팀용 배포 도구",
    period: "2026.08–09",
    description:
      "사내 개발팀이 Windows 앱에 서명하려면 USB 인증 장치를 연결해야 했습니다. 서명을 클라우드로 옮기고, 여러 앱에서 배포 파일을 빌드할 때 같은 도구로 서명과 검증을 마치도록 했습니다.",
    techStack: ["GitHub Actions", "PowerShell", "DigiCert KeyLocker"],
  },
  {
    title: "토스 결제 단말 연동",
    slug: "payment-terminal",
    group: "archive",
    context: "스마트닥터 · 데스크톱·웹·서버 개발",
    period: "2026",
    description:
      "병원 수납 화면에서 토스 단말기로 결제를 요청하는 기능을 만들었습니다. 화면과 단말기가 서로 다른 서버에 연결되면 단말기가 오프라인으로 표시됐습니다. 서버끼리 Kafka로 연결 정보를 공유해 수납 화면에서 단말기를 찾을 수 있게 했습니다.",
    techStack: ["Kafka", "WebSocket", "C#", "React", "Zustand"],
  },
  {
    title: "한국 건축: 예언 모델",
    slug: "architecture-prediction-model",
    group: "archive",
    context: "건축 전공 팀원과 함께 만든 공모전 출품작",
    period: "2026",
    description:
      "건축가가 AI의 예측에 맞춰 공간을 설계하면 그 안에서 사람들의 선택은 어떻게 달라질지 살펴본 작품입니다. 저는 그곳에서 관찰한 행동이 다시 예측을 강화하는 과정을 정리했고, 팀원은 이 생각을 건축의 역사와 연결해 시각화했습니다.",
    impact: "2026 젊은 건축가포럼 건축상 · 입선",
    techStack: [],
    roles: ["핵심 질문 정리", "공간과 행동의 관계 분석", "발표 검토"],
    bookUrl: "https://a5124-architecture-book.vercel.app",
  },
];
