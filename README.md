# hyebin-dev — Portfolio & Blog

Java와 Spring을 중심으로 개발 경험, 프로젝트 및 학습 기록을 정리하는 Astro 기반 정적 사이트입니다.

- [블로그](https://hyebin-dev.github.io/) · [About](https://hyebin-dev.github.io/about/) · [Resume](https://hyebin-dev.github.io/resume/)
- [GitHub Actions](https://github.com/hyebin-dev/hyebin-dev.github.io/actions)

## 프로젝트와 개발 기록

| 프로젝트 | 실행 화면 | 기술 글 |
| --- | --- | --- |
| [진상규명](https://github.com/Silbet/Jinsang-gyumyeong) | [프로젝트 소개](https://hyebin-dev.github.io/projects/jinsang-gyumyeong/) · [개인 기여 증빙](https://github.com/hyebin-dev/hyebin-dev/blob/main/docs/jinsang-portfolio.md) | [비동기 접수와 작업 복구](https://hyebin-dev.github.io/posts/jinsang-job-recovery/) |
| [Build My Home](https://github.com/three-dev-team/build-my-home) | [시연 영상](https://www.youtube.com/watch?v=t57Ejpxnj6k) | [낚시 게이지와 서버 판정](https://hyebin-dev.github.io/posts/build-my-home-fishing/) |
| [내방](https://github.com/hyebin-dev/naebang-real-estate) | [데모](https://hyebin-dev.github.io/demos/naebang/) | [가격 변환과 필터](https://hyebin-dev.github.io/posts/naebang-price-filters/) |
| [Tap Run](https://github.com/hyebin-dev/taprun) | [AI 대전 GIF](public/media/taprun.gif) | [입력 간격과 랭킹](https://hyebin-dev.github.io/posts/taprun-retro/) |

## 로컬 실행

Node.js 22 및 npm을 사용합니다.

```bash
npm ci
npm run dev
npm run build
npm run preview
```

## 데모 갱신

정적 호스팅용 파일은 `public/demos/naebang/index.html`에 둡니다. 원본과 블로그 저장소가 같은 상위 폴더에 있을 때 블로그 루트에서 다음 명령을 실행하면 데모와 두 GIF를 다시 가져올 수 있습니다.

```sh
node ../naebang-real-estate/demo/export.mjs public/demos/naebang/index.html
cp ../naebang-real-estate/demo/assets/explore.gif public/media/naebang.gif
cp ../taprun/assets/demo.gif public/media/taprun.gif
```

블로그 빌드 자체에는 다른 저장소나 지도 키가 필요하지 않습니다.

## 게시글 작성

`src/content/posts/`에 Markdown 파일을 추가하면 홈, 게시글 목록, 카테고리, 검색, RSS, 사이트맵에 자동 반영됩니다. 파일 이름이 URL이므로 이미 게시한 파일 이름은 유지하세요.

```markdown
---
title: "글 제목"
description: "글 요약"
category: java
tags: ["Java", "OOP"]
date: 2026-12-11
draft: true
---

## 개요

내용을 작성합니다.
```

공개할 때 `draft: false`로 변경하세요. 날짜는 실제 작성일을 입력하며, 기존 날짜가 확인되지 않은 글은 생략할 수 있습니다.

카테고리 키: java, spring, database, algorithm, cs, backend, devops, troubleshooting, projects, retrospective.

## 관리

- `src/data/content.ts`: 프로젝트 메타데이터
- `src/content/posts/`: Markdown 게시글
- `src/components/`: 공통 UI
- `src/styles/global.css`: 공통 스타일 및 테마
- `src/layouts/Layout.astro`: 사이트 레이아웃과 SEO
- `src/utils/`: 콘텐츠 조회 및 XML 유틸리티

PR에서 빌드와 주요 생성 파일을 검사합니다. main에 병합하면 GitHub Actions가 Pages에 배포합니다. npm audit 결과는 검토 후 별도 변경으로 해결합니다. node_modules와 dist는 커밋하지 않습니다.

외부 방문자 분석, 댓글 시스템, 이력서 PDF는 아직 연결하지 않았습니다.

## 개인 기여 포트폴리오

[진상규명 개인 기여 및 PR 기록](https://github.com/hyebin-dev/hyebin-dev/blob/main/docs/jinsang-portfolio.md)과 [Build My Home 개인 기여 및 PR 기록](https://github.com/hyebin-dev/hyebin-dev/blob/main/docs/build-my-home-portfolio.md)을 통해 팀 원본과 개인 작업의 증빙을 구분합니다. 기술 글을 추가할 때 구현 당시 사실, 현재 확인 가능한 코드/PR, 향후 개선안을 구분합니다.
