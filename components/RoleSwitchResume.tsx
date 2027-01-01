import React from 'react';
import { motion } from 'motion/react';

interface ResumeProps {
  locale: 'en' | 'ko';
  theme: 'light' | 'dark';
}

export const RESUME_DATA = {
  header: {
    name: "JASON BENJAMIN",
    title: {
      en: "AI Product Engineer — Full-stack · LLM applications · EdTech",
      ko: "AI 프로덕트 엔지니어 — 풀스택 · LLM 애플리케이션 · 에듀테크"
    },
    contact: {
      email: "jsn.benjamin@gmail.com",
      phone: "+82 10-5371-9266",
      github: "github.com/Jay02510",
      location: {
        en: "Seoul, Korea (Remote OK)",
        ko: "대한민국 서울 (원격 근무 가능)"
      },
      website: "www.jason-portfolio.com"
    }
  },
  profile: {
    en: "AI product engineer: turns problems Korean teachers and parents describe into AI products, from the first interview to the App Store. 10+ years in Korean English academies and six AI products and tools built; Chekki AI is live on the App Store and Google Play, and Chekki Schools is in final testing.\n\nAt VODABI, builds the frontend, backend and database of VODATalk, a voice-AI sales training platform rolling out to enterprise clients. Works daily in English and Korean.",
    ko: "한국 교사와 학부모가 말하는 문제를 첫 인터뷰부터 앱 출시까지 AI 제품으로 만드는 AI 프로덕트 엔지니어. 한국 영어 학원에서 10년 넘게 가르쳤고 AI 제품과 도구 6개를 만듦. Chekki AI는 App Store와 Google Play에 출시했고, Chekki Schools는 최종 테스트 중.\n\nVODABI에서 기업 고객사로 도입이 확대되고 있는 음성 AI 영업 훈련 플랫폼의 프론트엔드, 백엔드, 데이터베이스를 개발함. 매일 한국어와 영어로 일함."
  },
  skills: {
    aiVoice: {
      label: { en: "AI & Voice Systems", ko: "AI & 음성 시스템" },
      items: [
        "OpenAI Realtime API (WebRTC, ephemeral tokens)", "GPT-4o", "Gemini 3.8 Flash / Gemini 2.5 Pro (fallback) (multimodal/vision)",
        "LLM Judge Architecture", "Prompt Engineering",
        "Structured JSON Outputs (constrained responseSchema)", "Hallucination Mitigation",
        "Model Context Protocol (MCP)", "Grounding Evals"
      ]
    },
    engineeringInfra: {
      label: { en: "Engineering & Infra", ko: "엔지니어링 & 인프라" },
      items: [
        "React 19", "TypeScript", "Vite", "NestJS 11", "Node.js 24", "Prisma 7", "MariaDB",
        "Firebase/Firestore", "Capacitor (iOS/Android)", "RevenueCat",
        "Docker/Compose", "Caddy", "AWS EC2", "GitHub Actions", "Vitest",
        "Sentry", "Vercel Serverless", "Python", "pytest", "Google Cloud Run"
      ]
    },
    productMgmt: {
      label: { en: "Product & AI Management", ko: "프로덕트 & AI 매니지먼트" },
      items: [
        "PRD Authorship", "0-to-1 Product Development", "Customer Discovery", "User Research",
        "Documented Decision-Making", "Prompt Experimentation", "Go-to-Market",
        "Cross-Functional Collaboration", "B2B SaaS", "RBAC", "Bilingual Product Design (EN/KR)"
      ]
    },
    otherTools: {
      label: { en: "Other Tools", ko: "기타 도구" },
      items: ["Make.com", "Airtable"]
    }
  },
  experience: {
    vodabi: {
      title: {
        en: "Full-Stack Engineer",
        ko: "풀스택 엔지니어"
      },
      company: {
        en: "VODABI",
        ko: "VODABI"
      },
      period: {
        en: "Jul 2026 – Present",
        ko: "2026년 7월 – 현재"
      },
      sub: {
        en: "Voice-AI sales training and testing platform · In production",
        ko: "음성 AI 영업 훈련 및 테스트 플랫폼 · 프로덕션 운영 중"
      },
      bullets: [
        {
          tag: { en: "Platform Revamp", ko: "플랫폼 개편" },
          text: {
            en: "Sole engineer: revamped the voice-testing platform end to end from a designer's Figma (live roleplay, gamified reports, training, dashboards, coaching), live in about 3 weeks.",
            ko: "단독 엔지니어로 디자이너의 Figma 스펙을 바탕으로 기존 음성 테스트 플랫폼을 전면 개편함(실시간 롤플레이, 게이미피케이션 리포트, 직원 훈련, 매니저 대시보드, 코칭 레이어). 약 3주 만에 프로덕션에 배포함."
          }
        },
        {
          tag: { en: "Voice Pipeline", ko: "음성 파이프라인" },
          text: {
            en: "Moved live voice roleplay to a direct browser-to-OpenAI WebRTC connection (Realtime API, ephemeral tokens), so the server never relays or stores candidate audio.",
            ko: "실시간 음성 롤플레이를 브라우저-OpenAI 직접 WebRTC 연결(Realtime API, 임시 토큰)로 전환해 서버를 음성 경로에서 제외하고, 후보자 음성을 중계하거나 저장하지 않도록 함."
          }
        },
        {
          tag: { en: "Two-Step LLM Grading", ko: "2단계 LLM 채점" },
          text: {
            en: "Split rubric grading into a strict-JSON scoring call, with totals computed in code, and a feedback call written from those fixed scores, so feedback never contradicts the score.",
            ko: "루브릭 채점을 엄격한 JSON 스키마 기반 점수 호출(총점은 코드로 계산)과, 확정된 점수를 바탕으로 쓰는 피드백 호출로 나눠 피드백이 점수와 어긋나지 않도록 함."
          }
        },
        {
          tag: { en: "AI Evaluation Testing", ko: "AI 평가 테스트" },
          text: {
            en: "Built a voice-latency benchmark and an LLM grading-consistency test that run the real pipeline on staging with synthetic speech, so no candidate data is used; replaced an unmeasured latency claim with a measured one and found that scores near a grade cutoff could flip, then proposed a fix.",
            ko: "실제 파이프라인을 스테이징에서 합성 음성으로 돌리는 음성 지연 벤치마크와 LLM 채점 일관성 테스트를 구축해 후보자 데이터 없이 검증함. 측정된 적 없던 지연 시간 문구를 실측값으로 바꾸고, 등급 경계 근처 점수는 등급이 바뀔 수 있음을 발견해 개선안을 제안함."
          }
        },
        {
          tag: { en: "Call-Quality Evaluation", ko: "통화 품질 평가" },
          text: {
            en: "Built an evaluation tool that scores an LLM call-quality grader against human QA labels for an enterprise pilot. Compared prompt variants and rule-based keyword guards, raising agreement with human graders. Added speaker-diarization correction and STT error handling, tested robustness across STT error-rate scenarios, and improved the accuracy of evidence quotes cited for each score.",
            ko: "기업 파일럿을 위해 LLM 기반 통화 품질 채점을 사람이 매긴 QA 라벨과 대조하는 평가 도구를 구축함. 여러 프롬프트 변형과 규칙 기반 키워드 가드를 비교해 사람 채점자와의 일치도를 높임. 화자 분리 보정과 STT 오류 처리를 추가해 STT 오류율 시나리오별로 검증하고, 모델이 점수 근거로 인용하는 발췌의 정확도를 개선함."
          }
        },
        {
          tag: { en: "Mobile & Pilot Readiness", ko: "모바일 & 파일럿 준비" },
          text: {
            en: "Ahead of the enterprise rollout, made the voice test work end to end on phones: phone layouts from sign-up to report, calls kept alive on mobile, recovery from mic loss, silence and double starts.",
            ko: "기업 고객사 도입을 앞두고 음성 테스트를 휴대폰에서 처음부터 끝까지 동작하게 함: 등록부터 리포트까지 모바일 레이아웃, 모바일 통화 유지, 마이크 끊김·무음·동시 시작 복구."
          }
        },
        {
          tag: { en: "Test Automation", ko: "테스트 자동화" },
          text: {
            en: "Added CI end-to-end tests of the hiring flow and its edge cases, browser tests of the live voice call against stubbed AI servers, and a scheduled uptime check.",
            ko: "채용 플로우와 엣지 케이스 E2E 테스트, AI 서버를 대체한 실시간 음성 통화 브라우저 테스트, 정기 가동 점검을 CI에 추가함."
          }
        },
        {
          tag: { en: "Performance", ko: "성능" },
          text: {
            en: "Profiled the app with Lighthouse and a custom read-only API benchmark; shrank an oversized login image and stripped unused prompts from list responses for a faster phone first load.",
            ko: "Lighthouse와 자체 제작한 읽기 전용 API 벤치마크로 앱을 분석하고, 과도하게 큰 로그인 이미지를 재인코딩하고 목록 응답에서 쓰지 않는 프롬프트를 제거해 휴대폰 첫 화면 로딩을 빠르게 함."
          }
        },
        {
          tag: { en: "Security", ko: "보안" },
          text: {
            en: "Ran three security audits on a system handling candidate PII: field-level AES-256-GCM encryption, token hardening, role checks, and a regression test across every controller.",
            ko: "후보자 개인정보를 다루는 시스템에 3회 보안 감사를 수행함: 필드 단위 AES-256-GCM 암호화, 토큰 강화, 권한 검사, 전체 컨트롤러 회귀 테스트."
          }
        },
        {
          tag: { en: "Admin Console", ko: "어드민 콘솔" },
          text: {
            en: "Built a backoffice where non-engineers create personas, scenarios and scoring tiers without code; it now runs 8 scenarios across 3 difficulty tiers. Later cut its navigation from 10 items to 6.",
            ko: "비개발자가 코드 없이 페르소나, 시나리오, 채점 티어를 만드는 백오피스를 구축함. 현재 3개 난이도 티어에서 시나리오 8개를 운영함. 이후 메뉴를 10개에서 6개로 줄임."
          }
        },
        {
          tag: { en: "Launch & Feedback Loop", ko: "출시 & 피드백 루프" },
          text: {
            en: "Built the product landing page from Figma (mobile-first, WebP assets, accessibility fixes, GA4 trial tracking) and a feedback-campaign system with capped tester links and end-of-test surveys.",
            ko: "Figma를 바탕으로 제품 랜딩 페이지를 구축하고(모바일 우선, WebP 이미지, 접근성 개선, GA4 체험 클릭 추적), 인원 제한이 있는 테스터 링크를 발급하고 모든 테스트 종료 시 설문을 받는 피드백 캠페인 시스템을 만듦."
          }
        },
        {
          tag: { en: "Deployment & Handover", ko: "배포 & 인수인계" },
          text: {
            en: "Set up arm64 staging beside amd64 production on one CI/CD pipeline; wrote architecture, decision and runbook docs.",
            ko: "amd64 프로덕션과 별도로 arm64 스테이징을 구축해 하나의 CI/CD 파이프라인으로 두 환경을 빌드하고, 다른 엔지니어가 운영할 수 있도록 아키텍처·의사결정·런북 문서를 작성함."
          }
        }
      ]
    },
    chekki: {
      title: {
        en: "Founder & Product Engineer",
        ko: "창업자 & 프로덕트 엔지니어"
      },
      company: {
        en: "Chekki EdTech Solutions",
        ko: "Chekki EdTech Solutions"
      },
      period: {
        en: "Jan 2024 – Present",
        ko: "2024년 1월 – 현재"
      },
      sub: {
        en: "AI homework grading and parent reports for Korean English academies · Web · iOS · Android",
        ko: "한국 영어학원을 위한 AI 숙제 채점과 학부모 리포트 · Web · iOS · Android"
      },
      bullets: [
        {
          tag: { en: "Core Loop", ko: "핵심 루프" },
          text: {
            en: "Designed a parent → teacher → director loop: parents scan homework and get bilingual grading in ~17 s, and mistakes roll up to a class view for the teacher.",
            ko: "학부모 → 교사 → 원장 루프를 설계함: 학부모가 숙제를 스캔하면 약 17초 만에 이중언어 채점을 받고, 오답은 교사의 학급 뷰로 모이도록 함."
          }
        },
        {
          tag: { en: "Grounded Grading", ko: "정답지 기반 채점" },
          text: {
            en: "Built Gemini vision grading (3.8 Flash, 2.5 Pro fallback) that checks every answer against the teacher's uploaded answer key instead of the model's own guess. With the key, mistakes caught rose from 88.9% (2.5 Flash) to 100% (3.8 Flash), which set the production model; on 105 synthetic pages, including tilted and shadowed photos, it caught 98–100% of mistakes and marked at most 2 of 226 right answers wrong in any run.",
            ko: "모델의 추측이 아니라 교사가 올린 정답지와 모든 답을 대조하는 Gemini 비전 채점(3.8 Flash, 2.5 Pro 폴백)을 구축함. 정답지 사용 시 오답 검출률이 88.9%(2.5 Flash)에서 100%(3.8 Flash)로 올라 프로덕션 모델을 결정함. 합성 학습지 105장(35장은 기울어짐·그림자·취소선 포함)에서 오답의 98–100%를 잡고, 어떤 회차에서도 정답 226개 중 오답 처리는 2개 이하로 유지함."
          }
        },
        {
          tag: { en: "Chekki Schools (in final testing)", ko: "Chekki Schools (최종 테스트 중)" },
          text: {
            en: "Foreign teachers record one voice note per class; it becomes a Korean parent report that a Korean teacher reviews before families receive it. Rewrote the report prompts after native Korean readers said drafts sounded machine-written; in our tests, voice notes in 6 English accents filled every log correctly (60/60). Two-school pilot planned.",
            ko: "원어민 교사가 수업마다 남긴 음성 메모 하나를 한국어 학부모 리포트로 만들고, 한국인 교사가 검토한 뒤 가정에 전달하도록 함. 한국어 원어민 독자가 초안이 기계가 쓴 글 같다고 지적해 리포트 프롬프트를 다시 작성함. 자체 테스트에서 6가지 영어 억양의 음성 메모 60개를 모두 정확히 기록함. 2개 학교 파일럿 예정."
          }
        },
        {
          tag: { en: "Security", ko: "보안" },
          text: {
            en: "Hardened access control: closed 7+ authorization gaps; added Firestore rules tests to CI.",
            ko: "접근 제어를 강화함: 7건 이상의 권한 취약점을 해결하고 Firestore 보안 규칙 테스트를 CI에 추가함."
          }
        },
        {
          tag: { en: "Product Decisions", ko: "프로덕트 의사결정" },
          text: {
            en: "Kept a decision log of 35+ entries, including cutting five scope-creep features and a feed filled with placeholder posts.",
            ko: "35건 이상의 의사결정 로그를 관리함: 불필요한 기능 5개와 임시 게시물로 채워진 피드 삭제 포함."
          }
        },
        {
          tag: { en: "Refactor & CI", ko: "리팩토링 & CI" },
          text: {
            en: "Split a 4,678-line page into role-scoped modules, no regressions; added the first CI.",
            ko: "4,678줄 페이지를 역할별 모듈로 회귀 없이 분리하고, 첫 CI 파이프라인과 테스트 스위트를 도입함."
          }
        },
        {
          tag: { en: "Web Performance", ko: "웹 성능" },
          text: {
            en: "Raised mobile Lighthouse performance from 71 to 95 and cut LCP by 57% (5.95s → 2.53s) by prerendering landing pages, inlining critical CSS, code-splitting and deferring third-party scripts.",
            ko: "React 랜딩 페이지 빌드 시 사전 렌더링, 핵심 CSS 인라인, 코드 분할, 서드파티 스크립트 지연 로딩으로 모바일 Lighthouse 성능을 71에서 95로 올리고 LCP를 57%(5.95초 → 2.53초) 단축함."
          }
        },
        {
          tag: { en: "Cross-Platform", ko: "크로스 플랫폼" },
          text: {
            en: "Shipped web, iOS and Android from one codebase (React 19 + Capacitor) with Korean/English parity, subscriptions, and Apple, Google and Kakao sign-in.",
            ko: "하나의 코드베이스(React 19 + Capacitor)로 웹·iOS·안드로이드를 출시함: 한/영 동등 지원, 구독 결제, 애플·구글·카카오 로그인."
          }
        }
      ]
    },
    blend: {
      title: {
        en: "Curriculum Lead & Senior Educator",
        ko: "커리큘럼 리드 & 수석 강사"
      },
      company: {
        en: "Blend ENG Academy · Seoul",
        ko: "Blend ENG Academy · 서울"
      },
      period: {
        en: "Feb 2023 – Feb 2026",
        ko: "2023년 2월 – 2026년 2월"
      },
      sub: {
        en: "Private English academy · Kindergarten and elementary",
        ko: "영어학원 · 유치부 및 초등부"
      },
      bullets: [
        {
          tag: { en: "Commercial Curriculum Series", ko: "상용 교재 시리즈" },
          text: {
            en: "Designed a 20-volume English curriculum series with AI tools and Canva, used by ~200 students from age 5 through elementary and sold commercially.",
            ko: "AI 도구와 Canva로 20권 분량 영어 교재 시리즈를 제작함. 5세부터 초등부까지 약 200명이 사용하며 상용 판매됨."
          }
        },
        {
          tag: { en: "Diagnostic Benchmark System", ko: "진단 벤치마크 평가" },
          text: {
            en: "Built a school-wide diagnostic benchmark to find learning gaps and target intervention; the basis for Chekki's Benchmark AI.",
            ko: "학습 결손을 찾고 맞춤 지도를 돕는 원내 진단 벤치마크를 구축함. Chekki Benchmark AI의 기반이 됨."
          }
        },
        {
          tag: { en: "Bilingual Operations", ko: "이중언어 소통 & 운영" },
          text: {
            en: "Ran bilingual parent communication, progress reports and homeroom operations.",
            ko: "한/영 학부모 소통, 성취도 리포트, 담임 학급 운영을 담당함."
          }
        }
      ]
    },
    ybm: {
      title: {
        en: "Homeroom Educator",
        ko: "담임 교사 (Homeroom Educator)"
      },
      company: {
        en: "YBM PSA Seocho · Seoul",
        ko: "YBM PSA 서초 · 서울"
      },
      period: {
        en: "Feb 2019 – Feb 2023",
        ko: "2019년 2월 – 2023년 2월"
      },
      sub: {
        en: "Full-immersion EFL instruction · One of Seoul's largest English kindergartens",
        ko: "몰입형 영어 교육 · 서울 최대 규모 영어 유치부 중 한 곳"
      },
      bullets: [
        {
          tag: { en: "Immersive Instruction", ko: "몰입형 교육" },
          text: {
            en: "Four years of full-immersion EFL homeroom teaching.",
            ko: "서울 최대 규모 영어 유치부 중 한 곳에서 4년간 몰입형 영어 교육을 담당함."
          }
        }
      ]
    },
    early: {
      title: { en: "English Teacher", ko: "영어 강사" },
      company: { en: "English academies (hagwons) · Korea", ko: "영어 학원 · 대한민국" },
      period: { en: "2015 – 2019", ko: "2015년 – 2019년" },
      sub: { en: "EFL instruction · Kindergarten and elementary", ko: "영어(EFL) 교육 · 유치부 및 초등부" },
      bullets: [] as { tag: { en: string; ko: string }; text: { en: string; ko: string } }[]
    }
  },
  projects: [
    {
      title: { en: "Seoul Commute MCP", ko: "Seoul Commute MCP" },
      company: { en: "Open-source side project", ko: "오픈 소스 사이드 프로젝트" },
      period: { en: "Nov 2026", ko: "2026년 11월" },
      sub: {
        en: "MCP server giving Claude live Seoul transit, weather and air data · github.com/Jay02510/seoul-commute-mcp",
        ko: "Claude에 서울 실시간 교통·날씨·대기 데이터를 제공하는 MCP 서버 · github.com/Jay02510/seoul-commute-mcp"
      },
      bullets: [
        {
          tag: { en: "MCP Server", ko: "MCP 서버" },
          text: {
            en: "Built 6 MCP tools on 4 Korean public APIs, served over stdio and as a token-protected Claude.ai connector on Cloud Run in Seoul.",
            ko: "한국 공공 API 4종 위에 MCP 도구 6개를 구축해 stdio와, 서울 리전 Cloud Run의 토큰 보호 Claude.ai 커넥터로 제공함."
          }
        },
        {
          tag: { en: "Grounding Evals", ko: "근거 평가" },
          text: {
            en: "Wrote a 33-case eval set whose grader fails any stop count, minute or fare not found in a tool result. The grader caught stop counts the model gave from memory, so I rewrote the tool descriptions. The 33-case set now passes 30/33; the other 3 were Gemini outages that couldn't be graded.",
            ko: "도구 결과에 없는 정거장 수·소요 시간·요금을 실패로 처리하는 33문항 평가 세트를 만듦. 모델이 기억으로 답한 정거장 수를 채점기가 잡아내 도구 설명을 다시 작성함. 현재 33문항 중 30개를 통과하며, 나머지 3개는 Gemini 장애로 채점하지 못함."
          }
        },
        {
          tag: { en: "Automation", ko: "자동화" },
          text: {
            en: "Daily Telegram commute briefings on the same data layer; 153 offline tests on recorded fixtures.",
            ko: "같은 데이터 계층 위에 매일 텔레그램 출퇴근 브리핑을 구축하고, 녹화된 API 응답으로 오프라인 테스트 153개를 실행함."
          }
        }
      ]
    },
    {
      title: { en: "Hagwon AI Readiness Index", ko: "Hagwon AI Readiness Index" },
      company: { en: "Live lead-gen tool", ko: "운영 중인 리드 생성 도구" },
      period: { en: "Sep 2026", ko: "2026년 9월" },
      sub: {
        en: "Bilingual 17-question quiz that scores academies on 7 areas, emails a report and sends lead alerts · Next.js",
        ko: "학원을 7개 영역으로 진단하는 17문항 한/영 퀴즈. 이메일 리포트와 리드 알림 발송 · Next.js"
      },
      bullets: [] as { tag: { en: string; ko: string }; text: { en: string; ko: string } }[]
    }
  ],
  education: [
    {
      degree: {
        en: "Master of Education (M.Ed.) — Educational Management",
        ko: "교육학 석사 (M.Ed.) — 교육경영학"
      },
      school: {
        en: "University of Essex",
        ko: "University of Essex (영국 에식스 대학교)"
      },
      year: "2022"
    },
    {
      degree: {
        en: "Bachelor of Commercial Law (LL.B.)",
        ko: "상법 학사 (LL.B.)"
      },
      school: {
        en: "University of the Western Cape",
        ko: "University of the Western Cape"
      },
      year: "2013"
    }
  ]
};

// Export ActiveRole and ROLE_TITLES for any backwards-compatibility
export type ActiveRole = 'pm';
export const ROLE_TITLES: Record<string, { en: string; ko: string }> = {
  pm: RESUME_DATA.header.title
};

export default function UnifiedResume({ locale, theme }: ResumeProps) {
  const isDark = theme === 'dark';
  const data = RESUME_DATA;

  const labels = {
    en: {
      profile: "PROFILE",
      experience: "EXPERIENCE",
      projects: "PROJECTS",
      skills: "TECHNICAL SKILLS",
      education: "EDUCATION",
      badge: "UNIFIED CAREER RESUME",
      productAiLabel: "Product & AI",
      toolsInfraLabel: "Tools & Infra"
    },
    ko: {
      profile: "프로필 요약 (PROFILE)",
      experience: "경력 사항 (EXPERIENCE)",
      projects: "프로젝트 (PROJECTS)",
      skills: "직무 핵심 역량 & 기술 스택 (TECHNICAL SKILLS)",
      education: "학력 사항 (EDUCATION)",
      badge: "통합 경력 명세서",
      productAiLabel: "프로덕트 & AI",
      toolsInfraLabel: "도구 & 인프라"
    }
  }[locale];

  return (
    <div id="unified-resume-root" className="space-y-8">
      {/* SCREEN VIEW */}
      <div className="print:hidden space-y-8">
        
        {/* RESUME HEADER CARD */}
        <div className={`p-6 sm:p-8 rounded-2xl border bg-ink/[0.02] border-ink/10 shadow-sm`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-6 border-accent-gold/20">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-accent-gold/15 text-accent-gold border border-accent-gold/30">
                  {labels.badge}
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-accent-gold">
                {data.header.name}
              </h1>
              <h2 className={`text-sm sm:text-base font-semibold mt-1 text-ink/90`}>
                {data.header.title[locale]}
              </h2>
            </div>
            
            <div className={`text-xs space-y-1 sm:text-right font-mono text-ink/70`}>
              <div>
                <a href={`mailto:${data.header.contact.email}`} className="hover:underline hover:text-accent-gold">
                  {data.header.contact.email}
                </a>
              </div>
              <div>
                <a href="tel:+821053719266" className="hover:underline hover:text-accent-gold">
                  {data.header.contact.phone}
                </a>
              </div>
              <div>{data.header.contact.location[locale]}</div>
              <div>{data.header.contact.github}</div>
              <div className="text-accent-gold font-bold">{data.header.contact.website}</div>
            </div>
          </div>

          {/* PROFILE SUMMARY */}
          <div className="pt-6 space-y-3">
            <h3 className="text-xs font-black uppercase tracking-widest text-accent-gold font-mono flex items-center gap-2">
              <span>✦</span> {labels.profile}
            </h3>
            <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line font-light text-ink/85`}>
              {data.profile[locale]}
            </p>
          </div>
        </div>

        {/* EXPERIENCE SECTION */}
        <div className="space-y-6">
          <h3 className="text-xs font-black uppercase tracking-widest text-accent-gold font-mono flex items-center gap-2">
            <span>💼</span> {labels.experience}
          </h3>

          {/* 1. VODABI */}
          <div className={`p-5 sm:p-7 rounded-2xl border space-y-4 bg-ink/[0.02] border-accent-gold/30 shadow-sm`}>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b pb-3 border-accent-gold/20">
              <div>
                <h4 className="text-base font-bold text-accent-gold font-display">
                  {data.experience.vodabi.title[locale]}
                </h4>
                <span className={`text-xs sm:text-sm font-semibold block text-ink/90`}>
                  {data.experience.vodabi.company[locale]}
                </span>
              </div>
              <span className="text-xs font-mono shrink-0 text-accent-gold font-bold">
                {data.experience.vodabi.period[locale]}
              </span>
            </div>

            <p className={`text-xs font-medium italic text-ink/70`}>
              {data.experience.vodabi.sub[locale]}
            </p>

            <ul className="space-y-3 pt-1">
              {data.experience.vodabi.bullets.map((b, idx) => (
                <li key={idx} className="space-y-1">
                  <div className="text-xs font-bold text-accent-gold font-mono flex items-center gap-1.5">
                    <span>–</span> <span>{b.tag[locale]}:</span>
                  </div>
                  <p className={`text-xs sm:text-[13px] leading-relaxed pl-4 font-light text-ink/80`}>
                    {b.text[locale]}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* 2. CHEKKI */}
          <div className={`p-5 sm:p-7 rounded-2xl border space-y-4 bg-ink/[0.02] border-ink/10 shadow-sm`}>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b pb-3 border-white/10">
              <div>
                <h4 className="text-base font-bold text-accent-gold font-display">
                  {data.experience.chekki.title[locale]}
                </h4>
                <span className={`text-xs sm:text-sm font-semibold block text-ink/90`}>
                  {data.experience.chekki.company[locale]}
                </span>
              </div>
              <span className="text-xs font-mono shrink-0 text-accent-gold font-bold">
                {data.experience.chekki.period[locale]}
              </span>
            </div>

            <p className={`text-xs font-medium italic text-ink/70`}>
              {data.experience.chekki.sub[locale]}
            </p>

            <ul className="space-y-3 pt-1">
              {data.experience.chekki.bullets.map((b, idx) => (
                <li key={idx} className="space-y-1">
                  <div className="text-xs font-bold text-accent-gold font-mono flex items-center gap-1.5">
                    <span>–</span> <span>{b.tag[locale]}:</span>
                  </div>
                  <p className={`text-xs sm:text-[13px] leading-relaxed pl-4 font-light text-ink/80`}>
                    {b.text[locale]}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. BLEND ENG ACADEMY */}
          <div className={`p-5 sm:p-7 rounded-2xl border space-y-4 bg-ink/[0.02] border-ink/10 shadow-sm`}>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b pb-3 border-white/10">
              <div>
                <h4 className="text-base font-bold text-accent-gold font-display">
                  {data.experience.blend.title[locale]}
                </h4>
                <span className={`text-xs sm:text-sm font-semibold block text-ink/90`}>
                  {data.experience.blend.company[locale]}
                </span>
              </div>
              <span className="text-xs font-mono shrink-0 text-accent-gold font-bold">
                {data.experience.blend.period[locale]}
              </span>
            </div>

            <p className={`text-xs font-medium italic text-ink/70`}>
              {data.experience.blend.sub[locale]}
            </p>

            <ul className="space-y-3 pt-1">
              {data.experience.blend.bullets.map((b, idx) => (
                <li key={idx} className="space-y-1">
                  <div className="text-xs font-bold text-accent-gold font-mono flex items-center gap-1.5">
                    <span>–</span> <span>{b.tag[locale]}:</span>
                  </div>
                  <p className={`text-xs sm:text-[13px] leading-relaxed pl-4 font-light text-ink/80`}>
                    {b.text[locale]}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* 4–5. YBM PSA SEOCHO, earlier academies */}
          {[data.experience.ybm, data.experience.early].map((job, i) => (
          <div key={i} className={`p-5 sm:p-7 rounded-2xl border space-y-4 bg-ink/[0.02] border-ink/10 shadow-sm`}>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b pb-3 border-white/10">
              <div>
                <h4 className="text-base font-bold text-accent-gold font-display">
                  {job.title[locale]}
                </h4>
                <span className={`text-xs sm:text-sm font-semibold block text-ink/90`}>
                  {job.company[locale]}
                </span>
              </div>
              <span className="text-xs font-mono shrink-0 text-accent-gold font-bold">
                {job.period[locale]}
              </span>
            </div>

            <p className={`text-xs font-medium italic text-ink/70`}>
              {job.sub[locale]}
            </p>

            <ul className="space-y-3 pt-1">
              {job.bullets.map((b, idx) => (
                <li key={idx} className="space-y-1">
                  <div className="text-xs font-bold text-accent-gold font-mono flex items-center gap-1.5">
                    <span>–</span> <span>{b.tag[locale]}:</span>
                  </div>
                  <p className={`text-xs sm:text-[13px] leading-relaxed pl-4 font-light text-ink/80`}>
                    {b.text[locale]}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          ))}

        </div>

        {/* PROJECTS SECTION */}
        <div className="space-y-6">
          <h3 className="text-xs font-black uppercase tracking-widest text-accent-gold font-mono flex items-center gap-2">
            <span>🛠️</span> {labels.projects}
          </h3>
          {data.projects.map((job, i) => (
          <div key={i} className={`p-5 sm:p-7 rounded-2xl border space-y-4 bg-ink/[0.02] border-ink/10 shadow-sm`}>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b pb-3 border-white/10">
              <div>
                <h4 className="text-base font-bold text-accent-gold font-display">
                  {job.title[locale]}
                </h4>
                <span className={`text-xs sm:text-sm font-semibold block text-ink/90`}>
                  {job.company[locale]}
                </span>
              </div>
              <span className="text-xs font-mono shrink-0 text-accent-gold font-bold">
                {job.period[locale]}
              </span>
            </div>

            <p className={`text-xs font-medium italic text-ink/70`}>
              {job.sub[locale]}
            </p>

            <ul className="space-y-3 pt-1">
              {job.bullets.map((b, idx) => (
                <li key={idx} className="space-y-1">
                  <div className="text-xs font-bold text-accent-gold font-mono flex items-center gap-1.5">
                    <span>–</span> <span>{b.tag[locale]}:</span>
                  </div>
                  <p className={`text-xs sm:text-[13px] leading-relaxed pl-4 font-light text-ink/80`}>
                    {b.text[locale]}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          ))}
        </div>

        {/* TECHNICAL SKILLS SECTION */}
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-accent-gold font-mono flex items-center gap-2">
            <span>⚙️</span> {labels.skills}
          </h3>

          <div className="space-y-3">
            <div className={`p-4 sm:p-5 rounded-xl border space-y-2 bg-ink/[0.02] border-ink/10 shadow-sm`}>
              <span className="text-xs font-bold text-accent-gold font-mono uppercase block">
                {data.skills.aiVoice.label[locale]}
              </span>
              <p className={`text-xs sm:text-[13px] font-light leading-relaxed text-ink/85`}>
                {data.skills.aiVoice.items.join(' · ')}
              </p>
            </div>

            <div className={`p-4 sm:p-5 rounded-xl border space-y-2 bg-ink/[0.02] border-ink/10 shadow-sm`}>
              <span className="text-xs font-bold text-accent-gold font-mono uppercase block">
                {data.skills.engineeringInfra.label[locale]}
              </span>
              <p className={`text-xs sm:text-[13px] font-light leading-relaxed text-ink/85`}>
                {data.skills.engineeringInfra.items.join(' · ')}
              </p>
            </div>

            <div className={`p-4 sm:p-5 rounded-xl border space-y-2 bg-ink/[0.02] border-ink/10 shadow-sm`}>
              <span className="text-xs font-bold text-accent-gold font-mono uppercase block">
                {data.skills.productMgmt.label[locale]}
              </span>
              <p className={`text-xs sm:text-[13px] font-light leading-relaxed text-ink/85`}>
                {data.skills.productMgmt.items.join(' · ')}
              </p>
            </div>

            <div className={`p-4 sm:p-5 rounded-xl border space-y-2 bg-ink/[0.02] border-ink/10 shadow-sm`}>
              <span className="text-xs font-bold text-accent-gold font-mono uppercase block">
                {data.skills.otherTools.label[locale]}
              </span>
              <p className={`text-xs sm:text-[13px] font-light leading-relaxed text-ink/85`}>
                {data.skills.otherTools.items.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* EDUCATION SECTION */}
        <div className="space-y-4">
          <h3 className="text-xs font-black uppercase tracking-widest text-accent-gold font-mono flex items-center gap-2">
            <span>🎓</span> {labels.education}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.education.map((edu, idx) => (
              <div key={idx} className={`p-4 sm:p-5 rounded-xl border space-y-1 bg-ink/[0.02] border-ink/10 shadow-sm`}>
                <div className="flex items-center justify-between gap-2">
                  <div className="text-xs sm:text-sm font-bold text-accent-gold">
                    {edu.degree[locale]}
                  </div>
                  <span className="text-xs font-mono text-accent-gold shrink-0 font-bold">
                    {edu.year}
                  </span>
                </div>
                <div className={`text-xs font-mono text-ink/70`}>
                  {edu.school[locale]}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* SINGLE-COLUMN ATS-COMPLIANT PRINT / PDF LAYOUT */}
      <div className="hidden print:block print-document text-[#222222] font-sans" style={{ fontSize: '9.5pt', lineHeight: '1.45' }}>
        <style dangerouslySetInnerHTML={{ __html: `
          @media print {
            @page {
              size: portrait;
              margin: 14mm 16mm 14mm 16mm !important;
            }
            body {
              background: white !important;
              color: #222222 !important;
              font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif !important;
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }
            .print-document {
              display: block !important;
              width: 100% !important;
            }
            .print-document h1 {
              font-size: 22pt !important;
              font-weight: 800 !important;
              color: #111827 !important;
              margin: 0 0 2pt 0 !important;
              letter-spacing: -0.5px !important;
              text-align: center !important;
            }
            .print-document .print-headline {
              font-size: 11pt !important;
              font-weight: 700 !important;
              color: #1D4ED8 !important;
              margin: 0 0 4pt 0 !important;
              text-align: center !important;
            }
            .print-document .print-contact {
              font-size: 8.5pt !important;
              color: #4B5563 !important;
              margin: 0 0 8pt 0 !important;
              padding-bottom: 5pt !important;
              border-bottom: 1.5px solid #E5E7EB !important;
              text-align: center !important;
            }
            .print-document h2 {
              font-size: 9.5pt !important;
              font-weight: 800 !important;
              color: #111827 !important;
              text-transform: uppercase !important;
              letter-spacing: 0.8px !important;
              border-bottom: 1.5px solid #1D4ED8 !important;
              padding-bottom: 2pt !important;
              margin-top: 8pt !important;
              margin-bottom: 4pt !important;
            }
            .print-document p {
              font-size: 8.8pt !important;
              color: #374151 !important;
              line-height: 1.4 !important;
              margin: 0 0 4pt 0 !important;
            }
            .print-document ul {
              margin-top: 2pt !important;
              margin-bottom: 4pt !important;
              padding-left: 0 !important;
              list-style: none !important;
            }
            .print-document li {
              font-size: 8.8pt !important;
              color: #374151 !important;
              line-height: 1.38 !important;
              margin-bottom: 1.5pt !important;
              padding-left: 10pt !important;
              text-indent: -10pt !important;
            }
            .print-document .print-exp-block {
              margin-bottom: 6pt !important;
            }
            .print-document .print-exp-header {
              display: flex !important;
              justify-content: space-between !important;
              align-items: baseline !important;
              margin-bottom: 1pt !important;
            }
            .print-document .print-title {
              font-size: 9.5pt !important;
              font-weight: 700 !important;
              color: #111827 !important;
            }
            .print-document .print-company {
              font-size: 9.5pt !important;
              font-weight: 700 !important;
              color: #1D4ED8 !important;
            }
            .print-document .print-dates {
              font-size: 8.5pt !important;
              color: #6B7280 !important;
              font-style: italic !important;
            }
            .print-document .print-subtitle {
              font-size: 8.5pt !important;
              font-weight: 500 !important;
              font-style: italic !important;
              color: #4B5563 !important;
              margin-bottom: 3pt !important;
            }
            .print-document .print-skill-row {
              margin-bottom: 3pt !important;
              font-size: 8.8pt !important;
              line-height: 1.38 !important;
            }
            .print-document .print-skill-label {
              font-weight: 700 !important;
              color: #111827 !important;
            }
          }
        ` }} />

        {/* HEADER */}
        <h1>{data.header.name}</h1>
        <div className="print-headline">{data.header.title[locale]}</div>
        <div className="print-contact">
          {data.header.contact.email} · {data.header.contact.phone} · {data.header.contact.location[locale]} · {data.header.contact.website} · {data.header.contact.github}
        </div>

        {/* PROFILE */}
        <h2>{labels.profile}</h2>
        <p>{data.profile[locale]}</p>

        {/* EXPERIENCE */}
        <h2>{labels.experience}</h2>

        {/* VODABI */}
        <div className="print-exp-block">
          <div className="print-exp-header">
            <div>
              <span className="print-title">{data.experience.vodabi.title[locale]}</span>
              <span style={{ color: '#1D4ED8', fontWeight: 700 }}> · </span>
              <span className="print-company">{data.experience.vodabi.company[locale]}</span>
            </div>
            <span className="print-dates">{data.experience.vodabi.period[locale]}</span>
          </div>
          <div className="print-subtitle">{data.experience.vodabi.sub[locale]}</div>
          <ul>
            {data.experience.vodabi.bullets.map((b, idx) => (
              <li key={idx}>
                – <strong>{b.tag[locale]}:</strong> {b.text[locale]}
              </li>
            ))}
          </ul>
        </div>

        {/* CHEKKI */}
        <div className="print-exp-block">
          <div className="print-exp-header">
            <div>
              <span className="print-title">{data.experience.chekki.title[locale]}</span>
              <span style={{ color: '#1D4ED8', fontWeight: 700 }}> · </span>
              <span className="print-company">{data.experience.chekki.company[locale]}</span>
            </div>
            <span className="print-dates">{data.experience.chekki.period[locale]}</span>
          </div>
          <div className="print-subtitle">{data.experience.chekki.sub[locale]}</div>
          <ul>
            {data.experience.chekki.bullets.map((b, idx) => (
              <li key={idx}>
                – <strong>{b.tag[locale]}:</strong> {b.text[locale]}
              </li>
            ))}
          </ul>
        </div>

        {/* BLEND ENG ACADEMY */}
        <div className="print-exp-block">
          <div className="print-exp-header">
            <div>
              <span className="print-title">{data.experience.blend.title[locale]}</span>
              <span style={{ color: '#1D4ED8', fontWeight: 700 }}> · </span>
              <span className="print-company">{data.experience.blend.company[locale]}</span>
            </div>
            <span className="print-dates">{data.experience.blend.period[locale]}</span>
          </div>
          <div className="print-subtitle">{data.experience.blend.sub[locale]}</div>
          <ul>
            {data.experience.blend.bullets.map((b, idx) => (
              <li key={idx}>
                – <strong>{b.tag[locale]}:</strong> {b.text[locale]}
              </li>
            ))}
          </ul>
        </div>

        {/* YBM PSA SEOCHO, earlier academies */}
        {[data.experience.ybm, data.experience.early].map((job, i) => (
        <div key={i} className="print-exp-block">
          <div className="print-exp-header">
            <div>
              <span className="print-title">{job.title[locale]}</span>
              <span style={{ color: '#1D4ED8', fontWeight: 700 }}> · </span>
              <span className="print-company">{job.company[locale]}</span>
            </div>
            <span className="print-dates">{job.period[locale]}</span>
          </div>
          <div className="print-subtitle">{job.sub[locale]}</div>
          {job.bullets.length > 0 && <ul>
            {job.bullets.map((b, idx) => (
              <li key={idx}>
                – <strong>{b.tag[locale]}:</strong> {b.text[locale]}
              </li>
            ))}
          </ul>}
        </div>
        ))}

        {/* PROJECTS */}
        <h2>{labels.projects}</h2>
        {data.projects.map((job, i) => (
        <div key={i} className="print-exp-block">
          <div className="print-exp-header">
            <div>
              <span className="print-title">{job.title[locale]}</span>
              <span style={{ color: '#1D4ED8', fontWeight: 700 }}> · </span>
              <span className="print-company">{job.company[locale]}</span>
            </div>
            <span className="print-dates">{job.period[locale]}</span>
          </div>
          <div className="print-subtitle">{job.sub[locale]}</div>
          {job.bullets.length > 0 && <ul>
            {job.bullets.map((b, idx) => (
              <li key={idx}>
                – <strong>{b.tag[locale]}:</strong> {b.text[locale]}
              </li>
            ))}
          </ul>}
        </div>
        ))}

        {/* TECHNICAL SKILLS */}
        <h2>{labels.skills}</h2>
        <div className="print-skill-row">
          <span className="print-skill-label">{data.skills.aiVoice.label[locale]}: </span>
          <span>{data.skills.aiVoice.items.join(', ')}</span>
        </div>
        <div className="print-skill-row">
          <span className="print-skill-label">{data.skills.engineeringInfra.label[locale]}: </span>
          <span>{data.skills.engineeringInfra.items.join(', ')}</span>
        </div>
        <div className="print-skill-row">
          <span className="print-skill-label">{data.skills.productMgmt.label[locale]}: </span>
          <span>{data.skills.productMgmt.items.join(', ')}</span>
        </div>

        {/* EDUCATION */}
        <h2>{labels.education}</h2>
        {data.education.map((edu, idx) => (
          <div key={idx} className="print-exp-block" style={{ marginBottom: '2pt' }}>
            <div className="print-exp-header">
              <span><span className="print-title">{edu.degree[locale]}</span> · {edu.school[locale]}</span>
              <span className="print-dates">{edu.year}</span>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
