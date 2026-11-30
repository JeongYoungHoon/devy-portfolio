export type TimelineRow = {
  period: string;
  company: string;
  role: string;
};

export const RESUME_TIMELINE: TimelineRow[] = [
  { period: "2026.09 ~ 현재", company: "아몬즈랩", role: "Android · iOS · Web 개발 (백엔드 일부 포함)" },
  { period: "2023.11 ~ 2026.08", company: "카카오헬스케어", role: "파스타 Android 개발 · MoodTake Android 파트 리더" },
  { period: "2021.11 ~ 2023.10", company: "넛지헬스케어", role: "타임스프레드 Android 개발 리딩" },
  { period: "2018.06 ~ 2021.10", company: "어디나", role: "아디나 Development Lead / 모바일 개발" },
  { period: "2014.01 ~ 2018.06", company: "개인 사업자 (제이)", role: "앱 다수 개발·출시" },
];

export const PORTFOLIO_TIMELINE: TimelineRow[] = RESUME_TIMELINE.slice(0, 4);

export type HighlightCard = {
  title: string;
  body: string;
};

export const RESUME_HIGHLIGHTS: HighlightCard[] = [
  {
    title: "푸드샷 이미지 처리 병렬화",
    body: "다중 이미지 처리(캐싱 등)를 병렬 로직으로 바꿔 속도 최대 3배 개선, 병렬 최대 개수를 제한해 OOM 방지 (카카오헬스케어)",
  },
  {
    title: "수면 측정 안정성",
    body: "수면 측정 Foreground Service를 멀티 프로세스로 분리, 딥링크 이탈 방지와 재실행 시 측정 화면 복귀 로직 구현 (카카오헬스케어)",
  },
  {
    title: "제로베이스 구축 2건",
    body: "아디나: 기획, DB·API 설계, AWS 인프라, 모바일 앱\nMoodTake: Android 파트 리딩, CI/CD 구축, Clean Architecture·MVI 설계",
  },
  {
    title: "여러 플랫폼에 걸친 기능 개발 2건",
    body: "본인인증 가입·로그인: 서버 API, 웹 화면, Android·iOS 앱까지 구현\n상품 상세 웹뷰 전환: 앱↔웹 브리지 규약 설계, 웹·Android·iOS 구현 (아몬즈랩)",
  },
];

export const PORTFOLIO_HIGHLIGHTS: HighlightCard[] = [
  { title: "푸드샷 이미지 처리 병렬화", body: "속도 최대 3배 개선, 병렬 개수 제한으로 OOM 방지" },
  { title: "수면 측정 Foreground Service 멀티 프로세스 분리", body: "안정성 향상, 딥링크 이탈 방지와 복귀 로직" },
  { title: "제로베이스 구축 2건", body: "아디나(기획·DB·API·AWS), MoodTake(Android 리딩·CI/CD·Clean Architecture)" },
  { title: "본인인증(CI) 가입·로그인 풀스택 개발 (진행 중)", body: "서버 API부터 웹 화면, Android·iOS 웹뷰까지 개발 (아몬즈랩)" },
];

// 이력서(11/30 개편본) 전용 섹션: "AI 활용 방식", "일하는 방식"
export type LabeledLine = { label: string; text: string };

export const RESUME_AI_USAGE: { title: string; lines: LabeledLine[] } = {
  title: "AI 활용 방식",
  lines: [
    { label: "모든 업무를 AI와", text: "기능 개발, 버그 수정, 조사, 문서, 출시 준비까지 Claude Code로 진행" },
    { label: "세션을 나눠 지휘", text: "저장소·역할마다 세션을 두고, 총괄 세션이 지시를 전달하고 결과를 모음" },
    { label: "맡기는 일과 직접 하는 일", text: "구현·조사·문서 초안은 AI가, 우선순위·설계 결정·병합과 출시 승인은 직접" },
    { label: "결정은 보면서", text: "선택지 비교표와 화면 시안을 AI로 받아 보고 고름" },
    { label: "보고는 다시 확인", text: "AI의 보고를 그대로 받지 않고 git·PR·티켓에서 다시 확인" },
    { label: "독립 리뷰", text: "사람 리뷰 전에 작성 세션과 별개인 리뷰로 실패 경로와 누락을 먼저 확인" },
    { label: "공유", text: "이 방식을 팀원에게 공유해 팀원도 같은 방식으로 쓰기 시작함" },
  ],
};

export const RESUME_WORK_STYLE: { title: string; lines: LabeledLine[] } = {
  title: "일하는 방식",
  lines: [
    { label: "기획", text: "만들기 전에 현황을 조사하고 선택지와 공수를 비교한 뒤 범위를 정함" },
    { label: "설계", text: "여러 플랫폼이 엮이면 규약을 먼저 정하고, 바꿀 때는 AS-IS → To-Be 표부터 씀" },
    { label: "결정", text: "선택지별로 얻는 것과 포기하는 것을 정리해 고르고, 고른 이유는 결정 기록으로 남김" },
    {
      label: "문서",
      text: "PRD·설계·결정 기록·장애 리포트·배포 기록으로 나눠 Markdown으로 쌓음. 결론을 맨 위에 두고 추정과 확인을 구분",
    },
    { label: "QA·출시", text: "PR 전 개발자 QA와 출시 전 릴리스 QA를 나누고, 출시마다 배포 기록을 남김" },
  ],
};

export const AI_METHOD = {
  title: "AI 협업 개발 방식",
  subtitle: "회사 업무와 개인 프로젝트에 동일하게 적용하는 방식",
  resumeLines: [
    "저장소마다 Claude Code 세션을 두고, 총괄 세션이 작업 세션에 지시한 뒤 보고를 직접 다시 확인하는 교차 검증 방식",
    "병합·출시·리뷰 판단은 사람이 승인하고, 우선순위와 설계·정책 결정은 Claude 아티팩트(비교표 형태의 결과물)로 정리해 확인한 뒤 직접 수행",
    "문서 사이트, 로드맵, 하루 확인 보드, 업무일지로 진행 관리",
    "이 방식을 팀원에게 공유해 팀원도 같은 방식으로 쓰기 시작함",
  ],
  portfolioGroups: [
    {
      title: "교차 검증 구조",
      lines: [
        "저장소마다 Claude Code 세션을 두고, 총괄(오케스트레이터) 세션이 작업 세션에 지시한 뒤 돌아온 보고를 git·PR·Jira로 직접 다시 확인",
        "보고 취합이 아니라 교차 검증이 핵심. 운영 첫날 「미커밋 0건」 보고가 실제로는 2건이었던 것을 직접 확인으로 잡음",
      ],
    },
    {
      title: "사람이 승인하는 것",
      lines: [
        "병합·출시·리뷰 판단은 사람이 승인하고, 우선순위와 설계·정책 결정도 직접 수행",
        "결정이 필요한 사안은 Claude 아티팩트(비교표 형태의 결과물)로 정리해 확인한 뒤 결정",
      ],
    },
    {
      title: "진행 관리",
      lines: ["문서 사이트, 로드맵, 하루 확인 보드, 업무일지로 진행 관리"],
    },
    {
      title: "시행착오를 규칙으로",
      lines: [
        "운영하며 생긴 일을 사건 → 원인 → 규칙으로 정리. 예: 지시를 요약해 넘기자 원문에 없던 조건이 섞임 → 지시는 원문 그대로 전달",
        "이 운영 방식을 팀원에게 공유해, 팀원도 같은 방식으로 쓰기 시작함",
      ],
    },
  ],
  repo: {
    href: "https://github.com/DevyMobile/claude-code-workflow",
    label: "github.com/DevyMobile/claude-code-workflow",
    description: "원칙과 구조와 스킬 예시",
  },
};
