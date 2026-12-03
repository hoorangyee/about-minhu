import type { Locale } from "@/i18n/config";

/** 데이터(경력·프로젝트 등)가 아닌 UI 고정 문자열의 로케일별 사전 */
export const ui = {
  ko: {
    sections: {
      about: "소개",
      skills: "기술",
      experience: "경력",
      projects: "프로젝트",
      education: "학력",
      contact: "연락처",
    },
    hero: {
      headline: ["복잡한 문제를", "단순한 구조로 풀어냅니다."],
      projectsCta: "대표 프로젝트 보기",
      emailCta: "이메일 보내기",
      github: "GitHub ↗",
      resume: "이력서 ↗",
    },
    projects: {
      automation: "AI · 업무 자동화",
      research: "AI 연구 · 개인 프로젝트",
      product: "제품 개발",
      archive: "기타 프로젝트",
      code: "코드 ↗",
      demo: "데모 페이지 ↗",
      demoVideo: "시연 영상 ↗",
      paper: "논문 ↗",
      book: "작품집 보기 ↗",
      privateNote: "사내 프로젝트 · 코드 비공개",
      detail: "자세히 보기",
      close: "닫기",
    },
    contact: {
      blurb: "프로젝트가 궁금하시거나 함께 일할 기회가 있다면 편하게 연락해 주세요.",
      resume: "이력서 ↗",
    },
    header: {
      navLabel: "섹션 이동",
      menuOpen: "메뉴 열기",
      menuClose: "메뉴 닫기",
      toLight: "라이트 모드로 전환",
      toDark: "다크 모드로 전환",
      langSwitch: "Switch to English",
      langLabel: "EN",
    },
  },
  en: {
    sections: {
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      education: "Education",
      contact: "Contact",
    },
    hero: {
      headline: ["Complex problems,", "simple structures."],
      projectsCta: "View selected projects",
      emailCta: "Email me",
      github: "GitHub ↗",
      resume: "Résumé ↗",
    },
    projects: {
      automation: "AI & workflow automation",
      research: "AI research & personal projects",
      product: "Product engineering",
      archive: "Other projects",
      code: "Code ↗",
      demo: "Demo page ↗",
      demoVideo: "Demo video ↗",
      paper: "Paper ↗",
      book: "View project book ↗",
      privateNote: "Internal project · Private source code",
      detail: "View details",
      close: "Close",
    },
    contact: {
      blurb: "If you’d like to talk about a project or working together, I’d love to hear from you.",
      resume: "Résumé ↗",
    },
    header: {
      navLabel: "Sections",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      toLight: "Switch to light mode",
      toDark: "Switch to dark mode",
      langSwitch: "한국어로 보기",
      langLabel: "KO",
    },
  },
} satisfies Record<Locale, unknown>;

export type UiDict = (typeof ui)[Locale];
