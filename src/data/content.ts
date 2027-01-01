export interface Project {
  id: string;
  name: string;
  role: string;
  period: string;
  summary: string;
  stack: string[];
  highlights: string[];
  repoUrl: string;
  postUrl: string;
  demo?: { url: string; label: string };
  preview?: { src: string; alt: string };
}

export const projects: Project[] = [
  {
    id: "jinsang-gyumyeong",
    name: "진상규명 — AI 음성 대화 분석 및 대응 지원",
    role: "팀 프로젝트 · 인증, 기록 관리와 비동기 요청 처리",
    period: "2026.12",
    summary: "음성 대화의 전사와 AI 판단을 연결하는 서비스에서 요청 접수·실행을 분리하고 DB 작업 상태, 중복 방지, 원본 데이터 접근 제어, 실패 복구를 구현·검증했습니다.",
    stack: ["Java", "Spring Boot", "MySQL", "MyBatis", "Vue", "Flyway", "Docker"],
    highlights: [
      "전사·분석 요청을 DB에 기록하고 HTTP 202와 접수 ID를 반환하는 비동기 흐름을 구성했습니다.",
      "동일 요청 재사용과 조건부 작업 선점, 저장된 결과를 통한 재시작 후 상태 복구를 적용했습니다.",
      "이메일·소셜 인증, 본인 기록 접근 제어와 원본 저장·삭제 재처리에 기여했습니다.",
      "동기·비동기 요청의 단일 서버 실행 한도를 공유하고 격리 DB 및 모의 브라우저 환경에서 회귀 조건을 검증했습니다.",
      "팀의 외부 STT·AI 판정 구현과 연동했으며 실제 운영 환경 및 외부 모델 실측과 격리 테스트를 구분합니다."
    ],
    repoUrl: "https://github.com/Silbet/Jinsang-gyumyeong",
    postUrl: "/posts/jinsang-job-recovery/",
    demo: { url: "https://github.com/hyebin-dev/hyebin-dev/blob/main/docs/jinsang-portfolio.md", label: "개인 기여 증빙 ↗" }
  },
  {
    id: "build-my-home",
    name: "Build My Home — 실시간 멀티플레이 보드게임",
    role: "4인 팀 · 낚시 미니게임과 서버 판정",
    period: "2026.01 – 2026.02",
    summary: "낚시 게이지는 브라우저에서 움직이고 성공과 보상은 서버에서 결정합니다. 마지막 입력과 시간 초과가 겹칠 때의 결과 처리도 함께 다뤘습니다.",
    stack: ["Java", "Spring Boot", "WebSocket / STOMP", "React"],
    highlights: [
      "시작 시각과 왕복 주기를 바탕으로 게이지 위치를 계산해 화면을 갱신했습니다.",
      "서버에서 현재 차례와 낚시 세션을 확인하고 성공 구간을 판정했습니다.",
      "같은 세션의 결과 처리 경로가 겹칠 때 한 호출만 게임 상태를 변경하도록 했습니다."
    ],
    repoUrl: "https://github.com/three-dev-team/build-my-home",
    postUrl: "/posts/build-my-home-fishing/",
    demo: { url: "https://www.youtube.com/watch?v=t57Ejpxnj6k", label: "시연 영상 ↗" }
  },
  {
    id: "naebang-real-estate",
    name: "내방 — 서울 부동산 매물 탐색",
    role: "3인 팀 · 팀장, 지도와 시장 동향 개발",
    period: "2025.11",
    summary: "월세, 전세, 매매 가격을 만원 단위로 정리해 지도와 목록에 같은 검색 결과를 표시합니다. 데모에서는 마포구 가상 매물 12개를 비교할 수 있습니다.",
    stack: ["JavaScript", "Kakao Maps", "VWorld"],
    highlights: [
      "지도와 목록이 같은 거래 유형, 금액, 면적 조건을 사용하도록 필터를 구현했습니다.",
      "주거 유형이 다른 공공데이터를 공통 형식으로 변환해 시장 동향을 표시했습니다.",
      "데모는 원본의 가격 파싱과 필터 로직을 공유합니다. 가상 약도와 예시 통계로 키 없이 실행할 수 있습니다."
    ],
    repoUrl: "https://github.com/hyebin-dev/naebang-real-estate",
    postUrl: "/posts/naebang-price-filters/",
    demo: { url: "/demos/naebang/", label: "매물 데모 열기 →" },
    preview: { src: "/media/naebang.gif", alt: "가상 매물을 월세로 거르고 두 곳을 찜하는 내방 약도" }
  },
  {
    id: "taprun",
    name: "Tap Run — Java 콘솔 러닝 게임",
    role: "Java 콘솔 게임 · 입력 판정과 파일 랭킹",
    period: "2025",
    summary: "Enter 키로 달리기, 몬스터전, AI 대전을 즐기는 콘솔 게임입니다. AI 대전에서는 입력 사이의 간격을 재고 난이도별로 최고 기록을 저장합니다.",
    stack: ["Java", "OOP", "File I/O"],
    highlights: [
      "AI 대전에서 마지막으로 인정한 입력으로부터 60ms 이상 지난 탭을 집계합니다.",
      "System.nanoTime()으로 시간 차이를 측정하고 난이도별 AI 속도로 완주 시각을 계산합니다.",
      "이름과 난이도가 같으면 더 빠르거나 같은 기록으로 갱신하고 상위 20개를 출력합니다."
    ],
    repoUrl: "https://github.com/hyebin-dev/taprun",
    postUrl: "/posts/taprun-retro/",
    demo: { url: "/projects/taprun/#taprun-play", label: "직접 플레이 →" },
    preview: { src: "/media/taprun.gif", alt: "Tap Run의 50m AI 대전에서 완주 후 랭킹을 확인하는 모습" }
  },
  {
    id: "java-practice",
    name: "Java Practice — 주차별 Java 문제 풀이",
    role: "개인 스터디",
    period: "2025",
    summary: "문법, 자료구조, 알고리즘 문제를 주차와 난이도별로 나눠 풀이한 기록입니다.",
    stack: ["Java", "자료구조", "알고리즘"],
    highlights: [
      "오목 판정, 달팽이 배열, 세대별 시뮬레이션에서 경계 조건을 비교했습니다.",
      "문제별 Java 파일과 커밋을 분리해 특정 풀이를 다시 찾아볼 수 있게 했습니다."
    ],
    repoUrl: "https://github.com/hyebin-dev/java-practice",
    postUrl: "/posts/java-practice-routine/"
  }
];
