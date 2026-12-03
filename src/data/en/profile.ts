import type { Profile } from "@/types/portfolio";
import { profile as profileKo } from "@/data/profile";

// 영어판 프로필 — 연락처·URL은 한국어판과 공유
export const profile: Profile = {
  name: "Minhu Park",
  role: "Software Engineer",
  summary:
    "I build software that clinic staff use to check in patients and clinicians use to document care. My other work includes automating daily sales entries for an accountant and extracting procedure names and prices from clinic websites.",
  about: [
    "I’m Minhu Park, a software engineer at Chunneung IT, where I work on SmartDoctor, our clinic management software. I started by maintaining the desktop app used at the front desk. As we moved reception and clinical work to the web, I designed and built the interfaces. I now develop the APIs behind them as well.",
    "When I’m learning how someone does their job, I like to start with an example we can look at together. While automating sales entries for a spa chain, I sent the accountant one day’s entries from a single location. They explained that discounts and refunds belonged in separate accounts, so I changed how the tool recorded them. It now posts daily sales for all five locations.",
  ],
  email: profileKo.email,
  github: profileKo.github,
  linkedin: profileKo.linkedin,
  resumeUrl: profileKo.resumeUrl,
  siteUrl: profileKo.siteUrl,
};
