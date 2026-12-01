import type { WorkCard } from "./experience";

export type Project = {
  name: string;
  // 원본은 "기간 · 설명 · 비고"를 한 줄로 쓴다. 기간이 없는 프로젝트도 있다
  period?: string;
  description: string;
  note?: string;
  link?: string;
  // 개인 프로젝트 Android 앱은 공통 스택 한 줄(PERSONAL_COMMON_STACK)로 대신한다
  stack?: string;
  accent: string;
  group: "recent" | "past";
  cards: WorkCard[];
};

export const PROJECTS: Project[] = [
  // ── Personal Projects ──
  {
    name: "AlterAI",
    period: "2025.07 ~ 현재",
    description: "Gemini API를 이용한 Gemini와의 채팅 앱",
    accent: "#5D18D7",
    group: "recent",
    cards: [
      {
        bullets: [
          "API 키를 앱에 두지 않고 Lambda 프록시 뒤에 두고, DynamoDB로 응답 캐시",
          "모델 목록을 원격 설정으로 관리해 앱 재배포 없이 교체",
          "등장인물 설정, 히스토리 요약, 채팅방별 응답 분량 설정",
        ],
      },
    ],
  },
  {
    name: "Pixaloom",
    period: "2025.12 ~ 현재",
    description: "Gemini API(Nano Banana), GPT Image를 이용한 이미지 생성 앱",
    accent: "#FF6B35",
    group: "recent",
    cards: [
      {
        bullets: [
          "모델을 바꿔도 사용자가 고른 이미지 비율이 유지되도록 구현",
          "모델 목록을 원격 설정으로 관리해 앱 재배포 없이 새 모델 지원",
          "옵션만 골라도 프롬프트 없이 이미지 생성",
        ],
      },
    ],
  },
  {
    name: "Appler - 앱플러 (Application + Butler)",
    period: "2026.06 ~ 현재",
    description: "설치된 각 앱의 출석체크나 혜택 등 해야 할 일을 관리해주는 앱",
    accent: "#34C759",
    group: "recent",
    cards: [
      {
        bullets: [
          "설치된 앱마다 할 일을 만들고, 누르면 그 앱으로 바로 이동",
          "할 일별 알림과 연속 달성 알림, 월간·요일별 완수 리포트",
          "로컬 백업과 복구",
        ],
      },
    ],
  },
  {
    name: "Devy Workspace",
    period: "2025.09 ~ 현재",
    description: "개인 프로젝트 티켓(노션), GitHub 상태 관리 앱",
    accent: "#007AFF",
    group: "recent",
    cards: [
      {
        bullets: [
          "Notion 티켓과 GitHub 상태를 한 앱에서 확인하고 변경",
          "Actions 실행과 상태 확인, PR 병합",
          "푸시 알림에서 해당 화면으로 바로 이동",
        ],
      },
    ],
  },
  {
    name: "Devy Core",
    period: "2025.09 ~ 현재",
    description: "개인 프로젝트 전반에서 사용하는 공통 라이브러리 (Gradle Composite Build로 각 프로젝트에 연동)",
    link: "https://github.com/DevyMobile/devy-core-android",
    accent: "#8E8E93",
    group: "recent",
    cards: [
      {
        bullets: [
          "공통 기능을 역할별 모듈로 나눠 구성: 로그·버전 관리, 네비게이션, 공통 Compose UI, DataStore, 네트워크",
          "개인 앱 전체가 같은 모듈을 공유",
        ],
      },
    ],
  },
  {
    name: "ChipStox",
    description: "모임이 자기만의 포인트를 발행해 주고받는 커뮤니티 서비스",
    stack: "Supabase / React 웹",
    accent: "#EC4899",
    group: "recent",
    cards: [
      {
        title: "그룹 포인트 경제 기능",
        bullets: ["QR/닉네임 송금, 그룹 개설, 마켓, 출석 보너스, 관리자 설정 구현"],
      },
    ],
  },

  // ── Past Projects ──
  {
    name: "코계부 - 암호화폐 가계부",
    period: "2018.04 ~ 2018.07",
    description: "지갑 및 거래소별로 암호화폐를 관리해주는 가계부 앱",
    note: "Play Store 약 2,000회 다운로드",
    stack: "Java, Firebase, PHP",
    accent: "#F59E0B",
    group: "past",
    cards: [
      {
        title: "거래소 통합 API 및 실시간 시세 연동",
        bullets: [
          "각 거래소 API와 통신하기 위한 통합 API 제작",
          "지원 거래소의 현재 가격을 API로 연동해 실시간으로 표시",
          "본 서버 이슈 대비 클라이언트-거래소 API 직접 통신 구현",
        ],
      },
      {
        title: "데이터베이스 구성 및 Chart 구현",
        bullets: [
          "Firebase Realtime Database 연동을 통한 암호화폐 통합 데이터베이스 구성",
          "SQLite를 통한 기기 내부 암호화폐 데이터베이스 관리",
          "오픈소스 라이브러리 코드 분석을 통한 다양한 Chart 구현",
        ],
      },
    ],
  },
  {
    name: "GBiS - 군포시 버스 정보 앱",
    period: "2014.10 ~ 2018.05 (Android) / 2017.01 ~ 2018.03 (iOS)",
    description: "군포시 마을버스 도착 정보 제공 앱",
    note: "Play Store 약 19,000회 다운로드",
    stack: "Java, Objective-C",
    accent: "#10B981",
    group: "past",
    cards: [
      {
        title: "버스 도착 정보 파싱 및 네이티브 UI 제공",
        bullets: [
          "군포시 버스 도착 정보 웹 서비스 파싱 후 네이티브 UI로 제공하는 최초 작업 및 출시",
          "SQLite를 이용해 정류장/버스 정보를 기기 내부에 데이터베이스화",
        ],
      },
      {
        title: "부가 기능 및 수익화",
        bullets: [
          "버스 및 정류장 즐겨찾기 기능 추가",
          "도네이션을 위한 InApp Billing / InApp Purchase 구현",
          "수익 창출을 위한 광고 SDK 연동 및 관리자 페이지 제작",
        ],
      },
    ],
  },
  {
    name: "아마추어 매니저",
    period: "2017.07 ~ 2017.12",
    description: "아마추어 스포츠인을 위한 경기 기록/영상 제공 앱",
    stack: "Java, Swift, PHP",
    accent: "#3B82F6",
    group: "past",
    cards: [
      {
        title: "서비스 기획 및 API 구현",
        bullets: ["Process Flow에 따른 UX 기획 및 요구사항에 따른 API 구현", "대회/팀/선수/경기 데이터베이스 스키마 기획"],
      },
      {
        title: "관리자 페이지 및 동시 출시",
        bullets: ["대회/경기 기록, 팀/선수 관리를 위한 관리자 페이지 작업", "Play Store & App Store 동시 퍼블릭 프로덕션 출시"],
      },
    ],
  },
  {
    name: "Here I Am",
    period: "2013.03 ~ 2013.12",
    description: "분실 스마트폰을 원격 제어할 수 있는 앱",
    stack: "Java, PHP",
    accent: "#8B5CF6",
    group: "past",
    cards: [
      {
        title: "분실폰 원격 제어 기능",
        bullets: [
          "잠금화면 패턴/비밀번호 오류 시 전면 카메라로 촬영 후 지정 메일로 전송",
          "지정 단어 문자 전송을 통한 분실 휴대폰 제어 (벨소리, 화면 잠금, 카메라 촬영, 위치추적 등)",
        ],
      },
      {
        title: "웹 기반 제어 페이지 구현",
        bullets: ["웹에서 로그인하여 제어할 수 있는 홈페이지 및 GCM 구현"],
      },
    ],
  },
];
