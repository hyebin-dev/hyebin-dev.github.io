export const projects = [
  {
    id: "taprun",
    name: "Tap Run — 콘솔 탭 러닝 미니게임",
    role: "개인 프로젝트 · Java 콘솔 게임",
    period: "2025",
    summary:
      "Enter 키 입력 타이밍과 속도로 승부하는 콘솔 러닝 미니게임입니다. 단순 연타 게임을 넘어서 Quiet Gap 치트 방지, 정밀 타이머, 랭킹 시스템까지 직접 설계했습니다.",
    stack: ["Java 11", "OOP 설계", "파일 I/O"],
    highlights: [
      "Quiet Gap(최소 입력 간격)으로 오토/홀드 입력 방지",
      "System.nanoTime()으로 라운드별 정확한 시간 측정",
      "텍스트 파일 기반 랭킹 저장/업서트 구조 설계"
    ],
    repoUrl: "https://github.com/hyebin-dev/taprun",
    postUrl: "/posts/taprun-retro"
  },
  {
    id: "naebang-real-estate",
    name: "Naebang Real Estate — 부동산 매물 웹 서비스",
    role: "팀 프로젝트 · 프론트엔드/기획 참여",
    period: "2025",
    summary:
      "서울 전·월세/매매 매물을 카카오지도에서 탐색하고, 찜·시장동향·정책/꿀팁 콘텐츠를 제공하는 웹 서비스입니다. 실제 부동산 서비스 흐름을 기준으로 화면과 기능을 설계했습니다.",
    stack: ["HTML", "CSS", "JavaScript", "카카오지도 API"],
    highlights: [
      "지도 기반 매물 탐색, 상세 정보 모달, 찜 목록 구성",
      "시장 동향/정책·꿀팁 페이지로 정보성 콘텐츠 제공",
      "역할 분담 · Git 기반 협업 경험"
    ],
    repoUrl: "https://github.com/hyebin-dev/naebang-real-estate",
    postUrl: null
  },
  {
    id: "java-practice",
    name: "java-practice — 주차별 Java 문제풀이",
    role: "개인 스터디 레포",
    period: "2025–",
    summary:
      "주차별·난이도별로 Java 문제를 풀며 문법, 자료구조, 알고리즘 감각을 유지하는 저장소입니다. 한 문제당 한 커밋 규칙으로 풀이 과정을 기록하고 있습니다.",
    stack: ["Java", "자료구조", "알고리즘"],
    highlights: [
      "Week/난이도(기초·중급·심화) 폴더 구조로 체계적인 분류",
      "문제 1개 = 커밋 1개 규칙으로 이력 관리",
      "IDE/콘솔 양쪽에서 실행 가능한 단일 파일 구조"
    ],
    repoUrl: "https://github.com/hyebin-dev/java-practice",
    postUrl: "/posts/java-practice-routine"
  }
];

export const posts = [
  {
    slug: "taprun-retro",
    title: "Tap Run 개발 회고 — 콘솔 게임 하나를 끝까지",
    summary:
      "Race / Monster / Vs AI 세 가지 모드를 설계하면서 구조를 어떻게 나눴는지, Quiet Gap과 랭킹 저장 구조를 어떻게 잡았는지 정리한 글입니다.",
    tags: ["Java", "콘솔 게임", "설계"]
  },
  {
    slug: "java-practice-routine",
    title: "java-practice 레포로 유지하는 Java 감각",
    summary:
      "주차별·난이도별 폴더 구조와 한 문제당 한 커밋 규칙을 중심으로, 꾸준히 Java/자료구조 감각을 유지하기 위한 공부 루틴을 정리했습니다.",
    tags: ["Java", "자료구조", "알고리즘"]
  }
];
