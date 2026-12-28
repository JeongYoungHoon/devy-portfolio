// 포트폴리오(12/28 개편본) — Notion 원본의 문장을 그대로 옮긴다. 문구·숫자를 더하거나 바꾸지 않는다.

export const PORTFOLIO_INTRO = {
  headline: "Android를 중심으로 설계부터 배포까지 직접 구축해 온 개발자",
  lead: "이력서는 무엇을 했는지, 이 문서는 어떻게 일하고 왜 그렇게 판단했는지를 사례로 정리.",
  // **굵게** 표시는 Emphasized 가 처리한다
  points: [
    "**대표 사례**: 문제, 내가 한 판단, 결과",
    "**AI 활용 방식**: AI에 무엇을 맡기고 무엇을 직접 하는지",
    "**경력별 상세**: 회사별로 한 일",
    "**개인 프로젝트**와 **이전 프로젝트**",
  ],
};

export type PortfolioCase = {
  title: string;
  company: string;
  problem: string;
  decision: string;
  result: string;
  figure?: { src: string; width: number; height: number; alt: string };
};

export const PORTFOLIO_CASES = {
  title: "문제 → 판단 → 결과",
  cases: [
    {
      title: "수면 측정 안정성",
      company: "카카오헬스케어",
      problem: "밤새 돌아야 하는 수면 측정은 중간에 끊기거나 측정 화면에서 벗어나면 안 됨",
      decision: "측정 Foreground Service를 별도 프로세스로 분리하고, 측정 중 화면 이동과 앱 재실행을 따로 처리",
      result: "측정 중 다른 화면으로 벗어나지 않고, 앱을 다시 켜도 측정 화면으로 복귀",
    },
    {
      title: "푸드샷 이미지 처리 병렬화",
      company: "카카오헬스케어",
      problem: "여러 장을 고르면 이미지 처리가 오래 걸림",
      decision: "처리를 병렬로 바꾸되, 메모리 부족을 막으려고 동시에 처리하는 개수를 제한",
      result: "처리 속도 최대 3배 개선",
    },
    {
      title: "릴리스 빌드에서만 빠지던 광고 ID",
      company: "아몬즈랩",
      problem: "Meta 광고 이벤트 연동 뒤, Android 릴리스 빌드에서만 광고 ID가 빠짐",
      decision: "릴리스 빌드에만 적용되는 난독화를 원인으로 보고, SDK가 찾는 클래스가 빌드에서 지워지는 것을 확인",
      result: "릴리스 QA에서 발견해 출시 전에 수정",
    },
    {
      title: "새 웹 배포 뒤 깨지는 앱 웹뷰",
      company: "아몬즈랩",
      problem: "오래 켜 둔 앱 웹뷰가 새 웹 배포 뒤 옛 파일을 요청해 화면 일부가 실패",
      decision:
        "웹이 스스로 새로고침하면 앱이 첫 요청에만 싣는 값이 빠지므로, 다시 불러오기는 앱이 처음 요청 그대로 하도록 정함",
      result: "웹·Android·iOS에 구현. 웹뷰 프로세스가 죽으면 Android 앱이 함께 종료되던 문제도 같이 수정",
      figure: {
        src: "/portfolio/webview-reload.png",
        width: 1920,
        height: 601,
        alt: "웹이 스스로 새로고침하면 앱이 첫 요청에만 싣는 값이 빠지고, 앱이 다시 불러오면 처음 요청 그대로 다시 불러옴",
      },
    },
    {
      title: "앱과 웹의 웹뷰 브리지 규약",
      company: "아몬즈랩",
      problem: "웹뷰로 옮기는 화면이 늘면서 앱과 웹 사이 약속이 화면마다 따로 필요했고, 두 앱의 동작도 서로 달랐음",
      decision:
        "화면보다 규약을 먼저 정함. 브리지 기능에 버전을 매겨, 웹이 앱보다 먼저 배포돼도 안전하게 분기하도록 설계. 상품 상세는 웹·Android·iOS 화면을 항목별로 비교한 뒤 전환 범위를 정함",
      result:
        "이 규약 위에 상품 상세 웹뷰 전환을 웹·Android·iOS에 구현하고, 필요한 서버 API도 구현. 이후 웹뷰 작업도 같은 규약에 기능을 더하는 방식으로 진행",
    },
    {
      title: "본인인증 가입·로그인",
      company: "아몬즈랩",
      problem: "본인인증 벤더 계약이 끝나야 실제 연동을 할 수 있어, 기다리면 서버·웹·앱 개발이 함께 늦어지는 상황",
      decision: "계약 전에 할 수 있는 일과 뒤에 할 일을 나누고, 목업 인증으로 먼저 끝까지 개발. 본인인증 값은 원본을 저장하지 않도록 설계",
      result: "계약을 기다리지 않고 서버 API, 웹 화면, Android·iOS 앱을 이어서 개발",
    },
    {
      title: "MD가 직접 바꾸는 기획전 노출 설정",
      company: "아몬즈랩",
      problem: "기획전 노출 값을 MD가 요청하면 개발자가 대신 넣어, 원하는 시각에 바로 바꾸기 어려움",
      decision:
        "앱이 이미 읽고 있는 원격 설정에 어드민이 게시하는 방식을 먼저 만들고, DB와 조회 API로 옮기는 일은 다음 단계로 나눔. 정해진 값만 바꾸고 다른 설정은 건드리지 않도록 설계",
      result: "기획·디자인부터 서버 API, 어드민 화면까지 구현. 게시 이력과 되돌리기도 함께 구현",
    },
  ] satisfies PortfolioCase[],
};

export type AiCard = { title: string; lines: string[] };

export const PORTFOLIO_AI = {
  title: "모든 업무를 AI와 함께 하되, 판단과 승인은 직접",
  sessions: {
    title: "세션을 나눠 지휘",
    lines: [
      "저장소·역할마다 Claude Code 세션을 하나씩 두고, 어느 저장소에도 속하지 않는 총괄 세션이 지시를 전달하고 결과를 모음",
      "세션은 자기 저장소만 알기 때문에, 각자 맞는 말이 합치면 어긋나는 일을 총괄 세션에서 잡음",
    ],
    figure: {
      src: "/portfolio/ai-sessions.png",
      width: 1920,
      height: 758,
      alt: "나(우선순위·설계 결정·병합과 출시 승인) → 총괄 세션 → Android·iOS·웹·백엔드·문서 세션",
    },
  },
  pair: [
    {
      title: "맡기는 일과 직접 하는 일",
      lines: [
        "맡기는 일: 코드 작성과 테스트 실행, 조사와 선택지 비교, 문서와 답글 초안",
        "직접 하는 일: 우선순위와 범위, 설계·정책 결정, 병합과 출시 승인, 다른 사람에게 가는 글의 최종 확인",
      ],
    },
    {
      title: "보고는 다시 확인, 리뷰는 따로",
      lines: [
        "AI의 보고는 받는 순간부터 낡기 때문에 git·PR·티켓에서 다시 확인",
        "사람 리뷰 전에 작성 세션과 별개인 리뷰로 실패 경로와 누락을 먼저 확인",
      ],
    },
  ] satisfies AiCard[],
  rest: [
    {
      title: "한계와 공유",
      lines: ["같은 자료를 보면 AI끼리 같이 틀림. 그때는 사람의 확인이 마지막", "이 방식을 팀원에게 공유해 팀원도 같은 방식으로 쓰기 시작함"],
    },
    {
      title: "시행착오를 규칙으로",
      lines: [
        "\"남은 변경 없음\"이라는 보고가 실제와 달랐음 → 보고는 저장소에서 다시 확인",
        "지시를 요약해 넘기자 원문에 없던 조건이 섞임 → 지시는 원문 그대로 전달",
      ],
    },
  ] satisfies AiCard[],
};

// 개인 프로젝트 Android 앱들이 함께 쓰는 스택 — 원본은 프로젝트마다 반복하지 않고 한 줄로 둔다
export const PERSONAL_COMMON_STACK =
  "Android 앱 공통: Kotlin, Compose, MVVM, Retrofit2, Room, DataStore, Multi-module / Figma / Notion";
