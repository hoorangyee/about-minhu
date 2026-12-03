import type { Diagram } from "@/types/portfolio";

/** 로케일 공용. 기하는 한 벌만 두고 라벨만 이중어를 갖습니다 */
export const diagrams: Record<string, Diagram> = {
  lrage: {
    nodes: [
      { id: "retrieve", col: 0, row: 0, tone: "accent", label: { ko: "문서 검색", en: "Find documents" }, sublabel: { ko: "문서 모음 · 검색기", en: "Corpus · Search method" } },
      { id: "rerank", col: 1, row: 0, tone: "accent", label: { ko: "검색 순위 조정", en: "Rerank results" } },
      { id: "generate", col: 2, row: 0, tone: "accent", label: { ko: "답변 생성", en: "Generate answer" }, sublabel: { ko: "언어 모델", en: "Language model" } },
      { id: "evaluate", col: 2, row: 1, tone: "accent", label: { ko: "답변 채점", en: "Score answer" }, sublabel: { ko: "지표 · 문항별 기준", en: "Metrics · Rubrics" } },
      { id: "analyze", col: 1, row: 1, tone: "accent", label: { ko: "결과 비교", en: "Compare results" }, sublabel: { ko: "실험별 · 문항별", en: "By run · By question" } },
    ],
    edges: [
      { from: "retrieve", to: "rerank" },
      { from: "rerank", to: "generate" },
      { from: "generate", to: "evaluate" },
      { from: "evaluate", to: "analyze" },
    ],
    caption: {
      ko: "연구자는 문서 검색 방식과 언어 모델, 채점 기준을 바꿔 가며 실험합니다. 필요하면 검색한 문서의 순위를 조정한 뒤 모델에 전달합니다. 실험이 끝나면 웹 화면에서 전체 점수와 문항별 답변을 비교합니다.",
      en: "Researchers choose how to search for documents, which model answers the questions, and how to score the answers. They can also reorder the documents before passing them to the model. The web interface lets them compare scores and individual answers across runs.",
    },
  },
  woodshed: {
    nodes: [
      { id: "input", col: 0, row: 1, label: { ko: "악보 편집기", en: "Tab editor" }, sublabel: { ko: "입력 · 이동 · 조옮김", en: "Enter · Move · Transpose" } },
      { id: "tab", col: 1, row: 1, tone: "accent", label: { ko: "음표 데이터", en: "Note data" }, sublabel: { ko: "줄 · 프렛 · 연주 기법", en: "String · Fret · Technique" } },
      { id: "staff", col: 2, row: 0, label: { ko: "악보 미리 보기", en: "Notation preview" } },
      { id: "ascii", col: 2, row: 1, label: { ko: "텍스트 악보", en: "Plain-text tab" } },
      { id: "audio", col: 2, row: 2, label: { ko: "소리 재생", en: "Audio playback" }, sublabel: { ko: "Web Audio", en: "Web Audio" } },
    ],
    edges: [
      { from: "input", to: "tab" },
      { from: "tab", to: "staff" },
      { from: "tab", to: "ascii" },
      { from: "tab", to: "audio" },
    ],
    caption: {
      ko: "악보 미리 보기와 텍스트 악보, 소리 재생은 같은 음표 데이터를 사용합니다. 편집기에서 조를 바꾸면 악보에 적힌 음과 재생하는 소리가 함께 바뀝니다.",
      en: "The notation preview, plain-text tab, and audio all use the same notes. Changing the key in the editor updates both the written music and the sound.",
    },
  },
  "crm-web-migration": {
    nodes: [
      { id: "native", col: 0, row: 0, label: { ko: "데스크톱 앱", en: "Desktop app" }, sublabel: { ko: "C# · WPF", en: "C# · WPF" } },
      { id: "host", col: 1, row: 0, label: { ko: "내장 브라우저", en: "Embedded browser" }, sublabel: { ko: "WebView2", en: "WebView2" } },
      { id: "web", col: 2, row: 0, tone: "accent", label: { ko: "웹 앱", en: "Web app" }, sublabel: { ko: "React", en: "React" } },
      { id: "api", col: 3, row: 0, tone: "accent", label: { ko: "API", en: "API" }, sublabel: { ko: "Kotlin · Spring", en: "Kotlin · Spring" } },
      { id: "db", col: 3, row: 1, label: { ko: "MSSQL", en: "MSSQL" } },
    ],
    edges: [
      { from: "native", to: "host", label: { ko: "내장", en: "embeds" } },
      { from: "host", to: "web", label: { ko: "연결", en: "bridge" } },
      { from: "web", to: "api", label: { ko: "REST", en: "REST" } },
      { from: "api", to: "db" },
    ],
    groups: [
      { members: ["web", "api"], tone: "accent", label: { ko: "직접 개발", en: "My contributions" } },
    ],
    caption: {
      ko: "데스크톱 앱은 내장 브라우저로 새 웹 화면을 엽니다. 저는 그 화면과 병원 데이터를 읽고 쓰는 서버 API를 개발했습니다.",
      en: "The desktop app opens each new web screen in an embedded browser. I built the screens and the server APIs they use to read and write clinic data.",
    },
  },

  "call-center-crm": {
    nodes: [
      { id: "cti", col: 0, row: 0, label: { ko: "전화 연동 프로그램", en: "Phone integration" }, sublabel: { ko: "CTI", en: "CTI" } },
      { id: "ws", col: 1, row: 0, label: { ko: "WebSocket", en: "WebSocket" }, sublabel: { ko: "자동 재연결", en: "Auto-reconnect" } },
      { id: "web", col: 2, row: 0, tone: "accent", label: { ko: "상담 화면", en: "Agent workspace" }, sublabel: { ko: "React", en: "React" } },
      { id: "api", col: 3, row: 0, tone: "accent", label: { ko: "상담 API", en: "Call center API" }, sublabel: { ko: "Kotlin", en: "Kotlin" } },
      /*
       * excel·manual을 col1에 세로로 두는 이유: col0에 두면 web으로 가는 간선의
       * 수평 구간이 col1의 상자를 관통합니다. col1↔col2 사이 빈 통로로 올려보냅니다.
       */
      { id: "excel", col: 1, row: 1, label: { ko: "엑셀 파일 등록", en: "Excel import" } },
      { id: "manual", col: 1, row: 2, label: { ko: "직접 입력", en: "Manual entry" } },
      { id: "db", col: 3, row: 1, label: { ko: "MSSQL", en: "MSSQL" } },
    ],
    edges: [
      { from: "cti", to: "ws", label: { ko: "전화 수신", en: "incoming call" } },
      { from: "ws", to: "web" },
      { from: "web", to: "api" },
      { from: "api", to: "db" },
      { from: "excel", to: "web" },
      { from: "manual", to: "web" },
    ],
    groups: [
      { members: ["web", "api"], tone: "accent", label: { ko: "직접 개발", en: "My contributions" } },
    ],
    caption: {
      ko: "전화가 오면 연동 프로그램이 상담 화면에 알립니다. 상담사는 같은 화면에서 엑셀 파일에 있는 문의를 불러오거나 새 문의를 직접 입력할 수 있습니다.",
      en: "The phone integration alerts staff to incoming calls. Staff can also import inquiries from Excel or enter them by hand in the same workspace.",
    },
  },

  "payment-terminal": {
    nodes: [
      { id: "crm", col: 0, row: 0, label: { ko: "병원 수납 화면", en: "Clinic checkout" } },
      { id: "plugin", col: 0, row: 1, label: { ko: "토스 결제 플러그인", en: "Toss plugin" }, sublabel: { ko: "결제 단말", en: "terminal" } },
      { id: "podA", col: 1, row: 0, label: { ko: "API 파드 A", en: "API pod A" } },
      { id: "podB", col: 1, row: 1, label: { ko: "API 파드 B", en: "API pod B" } },
      { id: "kafka", col: 2, row: 0, tone: "accent", label: { ko: "Kafka", en: "Kafka" }, sublabel: { ko: "결제 상태 전달", en: "Payment status relay" } },
    ],
    edges: [
      { from: "crm", to: "podA", label: { ko: "WebSocket", en: "WebSocket" } },
      { from: "plugin", to: "podB", label: { ko: "WebSocket", en: "WebSocket" } },
      { from: "podA", to: "kafka", dir: "both" },
      { from: "podB", to: "kafka", dir: "both" },
    ],
    groups: [
      { members: ["podA", "podB"], label: { ko: "결제 서버", en: "Payment service" } },
    ],
    caption: {
      ko: "수납 화면과 결제 단말기는 같은 서버 프로그램의 서로 다른 복제본(파드)에 연결될 수 있습니다. 각 파드가 Kafka로 결제 상태를 공유해 다른 파드에 연결된 단말기에도 요청을 전달합니다.",
      en: "The checkout screen and terminal can connect to different copies of the payment service, called pods. The pods share payment status through Kafka so a request can reach a terminal connected to another pod.",
    },
  },

  "desktop-x64": {
    nodes: [
      { id: "crm", col: 0, row: 0, tone: "accent", label: { ko: "스마트닥터 앱", en: "SmartDoctor app" }, sublabel: { ko: "64비트", en: "64-bit" } },
      { id: "ipc", col: 1, row: 0, tone: "accent", label: { ko: "프로세스 간 통신", en: "Process link" }, sublabel: { ko: "IPC", en: "IPC" } },
      { id: "srv", col: 2, row: 0, tone: "accent", label: { ko: "장비 연결 프로그램", en: "Device connector" }, sublabel: { ko: "32비트", en: "32-bit" } },
      { id: "tel", col: 3, row: 0, label: { ko: "전화 연동 DLL", en: "Telephony DLL" } },
      { id: "pay", col: 3, row: 1, label: { ko: "결제 단말 DLL", en: "Terminal DLL" } },
    ],
    edges: [
      { from: "crm", to: "ipc", dir: "both" },
      { from: "ipc", to: "srv", dir: "both" },
      { from: "srv", to: "tel" },
      { from: "srv", to: "pay" },
    ],
    groups: [
      { members: ["tel", "pay"], label: { ko: "제조사 제공 32비트 모듈", en: "32-bit vendor modules" } },
    ],
    caption: {
      ko: "64비트 앱은 장비 제조사가 제공한 32비트 모듈을 직접 실행할 수 없습니다. 별도의 32비트 프로그램에서 모듈을 실행하고, 앱이 전화나 결제 요청을 그 프로그램으로 보내도록 했습니다.",
      en: "The 64-bit app can’t load the 32-bit modules supplied by the equipment vendors. A separate 32-bit program runs those modules and handles phone and payment requests from the app.",
    },
  },

  "deploy-notifier": {
    nodes: [
      { id: "deploy", col: 0, row: 0, label: { ko: "배포 플랫폼", en: "Deploy platform" }, sublabel: { ko: "웹훅", en: "webhook" } },
      { id: "relay", col: 1, row: 0, tone: "accent", label: { ko: "배포 알림 도구", en: "Deploy notifier" }, sublabel: { ko: "핫픽스 판별", en: "hotfix filter" } },
      /*
       * git·jira·slack을 col2에 세로로 쌓는 이유: 가로로 펼치면 relay에서 뒤쪽 상자로 가는
       * 간선이 앞쪽 상자를 관통합니다. col1·col2 사이 빈 통로로 세 간선 모두 수직 우회시킵니다.
       */
      { id: "git", col: 2, row: 0, label: { ko: "배포한 변경 사항", en: "Deployed changes" } },
      { id: "jira", col: 2, row: 1, label: { ko: "Jira 이슈", en: "Jira issue" }, sublabel: { ko: "Slack 스레드 주소", en: "Slack thread link" } },
      { id: "slack", col: 2, row: 2, label: { ko: "Slack 스레드", en: "Slack thread" }, sublabel: { ko: "완료 답글", en: "reply" } },
    ],
    edges: [
      { from: "deploy", to: "relay", label: { ko: "배포 이벤트", en: "deploy event" } },
      { from: "relay", to: "git", dir: "both" },
      { from: "relay", to: "jira", dir: "both" },
      { from: "relay", to: "slack" },
    ],
    groups: [
      { members: ["git", "jira", "slack"], label: { ko: "연결한 서비스", en: "Connected services" } },
    ],
    caption: {
      ko: "배포가 끝나면 GitHub의 변경 기록에서 관련 Jira 이슈를 찾습니다. 긴급 수정임을 확인하면 이슈에 연결된 Slack 스레드에 완료 답글을 남깁니다. 확인에 필요한 정보가 부족하면 로그만 남깁니다.",
      en: "After a release, the tool finds Jira issues referenced in the code changes. For a confirmed hotfix, it replies in each issue’s original Slack thread. If it can’t confirm the release was a hotfix, it logs the event.",
    },
  },

};
