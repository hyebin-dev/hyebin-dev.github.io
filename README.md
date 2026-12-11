# hyebin-dev Astro Blog

Astro + GitHub Pages로 만든 **개인 포트폴리오 & 성장 로그 블로그**입니다.  
GitHub 레포에 푸시하면 자동으로 Pages에 배포됩니다.

---

## ✨ 소개

- 콘솔 게임(**Tap Run**), 웹 서비스(**Naebang Real Estate**), 공부 레포(**java-practice**) 등  
  GitHub에 있는 프로젝트들을 한눈에 볼 수 있도록 정리한 사이트입니다.
- 홈 / Projects / Posts / About / Resume 5개의 페이지로 구성되어 있고,
  **화이트 배경 + 블루 포인트 컬러** 컨셉으로 디자인했습니다.
- 포트폴리오용 프로젝트뿐 아니라, 공부 루틴과 회고 글도 같이 모아두는 것을 목표로 합니다.

---

## 🧩 주요 기능

- **Home**
  - 백엔드 개발 학습 방향과 관심 분야 소개
  - 대표 프로젝트(Tap Run, Naebang Real Estate) 및 Java·SQL·Python 코딩테스트 저장소
  - 최근 글(회고/공부 정리) 하이라이트

- **Projects**
  - GitHub에 핀 해둔 레포를 기준으로 대표 프로젝트 정리
  - 각 프로젝트별 역할, 기간, 사용 스택, 핵심 포인트, GitHub 링크 정리

- **Posts**
  - 프로젝트 회고, 공부 루틴 등 글 목록
  - 각 글마다 태그(예: Java, 콘솔 게임, 자료구조 등) 표시

- **About**
  - 지금까지의 공부 방향, 관심 분야, 현재 만들고 있는 것들 정리
  - GitHub / Blog 링크

- **Resume**
  - 이력서 PDF 또는 별도 페이지로 연결하기 위한 자리 (추후 확장 예정)

---

## 🔧 기술 스택

- **Framework**: [Astro](https://astro.build/)
- **Language**: TypeScript/JavaScript, HTML, CSS
- **Deployment**: GitHub Pages, GitHub Actions
- **Toolkit**: Node.js, npm

> 블로그 안에서는 Java, HTML/CSS/JS, MySQL, Astro, Next.js(라우팅·백엔드 연동 기초) 등  
> 지금까지 공부한 스택을 프로젝트 카드/글로 소개합니다.

---

## 🚀 로컬 실행

> Node.js가 설치되어 있어야 합니다. (LTS 버전 권장)

```bash
# 의존성 설치 (최초 1회)
npm install

# 개발 서버 실행
npm run dev
# → http://localhost:4321 에서 확인
```

빌드/프리뷰:

```bash
# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기
npm run preview
```

---

## 📦 배포

이 레포는 이미 `hyebin-dev.github.io` 저장소에 연결되어 있으며,
커밋/푸시하면 GitHub Actions가 자동으로 빌드 후 Pages에 배포합니다.

1. 이 프로젝트를 GitHub의 **공개 저장소** `hyebin-dev.github.io`로 사용
2. 레포에서 **Settings → Pages → Build and deployment** 이동
3. **Source: GitHub Actions** 선택 (Astro 템플릿에서 자동 생성된 workflow 사용)
4. `git push` 하면 Actions가 빌드 & 배포 수행

---

## 🗂️ 프로젝트 구조 (요약)

```text
src/
  data/
    content.ts         # 프로젝트 및 게시글 공통 메타데이터
  layouts/
    Layout.astro       # 헤더/푸터/공통 레이아웃
  pages/
    index.astro        # 홈
    projects.astro     # 프로젝트 목록
    about.astro        # 소개 페이지
    resume.astro       # 이력서 안내
    posts/
      index.astro              # 글 목록
      taprun-retro.astro       # Tap Run 개발 회고
      java-practice-routine.astro  # java-practice 공부 루틴
public/
  # 공개 정적 파일 (이미지, favicon 등)
```

---

## 🛠 커스터마이징 가이드

블로그 내용을 바꾸고 싶을 때 수정할 위치는 다음과 같습니다.

* **사이트 기본 정보 / 내비게이션**

  * `src/layouts/Layout.astro`
  * 상단 로고, 메뉴(Projects / Posts / About / Resume), 푸터 문구 등을 수정

* **홈 화면 문구 & 대표 프로젝트**

  * `src/pages/index.astro`
  * 자기소개 문장, 학습 분야, 코딩테스트 저장소 링크를 수정

* **프로젝트 카드/설명**

  * `src/pages/projects.astro`
  * 새로운 프로젝트를 추가하거나 순서를 바꾸려면 `src/data/content.ts`의 `projects` 배열 수정

* **글 추가**

  * 목록: `src/data/content.ts`의 `posts` 배열에 새 글 메타데이터 추가
  * 본문: `src/pages/posts/새-글-이름.astro` 파일을 하나 더 만들고 내용을 작성

* **About / Resume**

  * `src/pages/about.astro`, `src/pages/resume.astro`에서 자기소개/이력서 관련 내용 수정

---

## 📌 TODO (계획)

* 신규 포트폴리오 프로젝트 추가
* 프로젝트별 상세 페이지 분리 (`/projects/taprun` 등)
* 이력서 PDF 업로드 및 링크 연결
* 글 템플릿 정리 및 글 작성 루틴 만들기

