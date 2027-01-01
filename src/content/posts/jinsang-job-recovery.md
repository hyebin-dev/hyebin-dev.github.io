---
title: "진상규명: 외부 AI 요청 접수와 작업 실행을 분리한 이유"
description: "외부 음성 전사·판정 API가 오래 걸리는 상황을 MySQL 접수증, 조건부 선점, 재시작 복구, 공통 실행 한도로 다룬 백엔드 개발 기록입니다."
category: backend
tags: ["Java", "Spring Boot", "MySQL", "비동기", "멱등성", "동시성", "테스트"]
date: 2027-01-01
repo: "https://github.com/Silbet/Jinsang-gyumyeong"
draft: false
---

## 프로젝트와 문제 상황

진상규명은 녹음한 대화를 전사한 뒤 검토된 대본을 바탕으로 AI 판정과 대응 방법을 제공하는 팀 프로젝트입니다. 외부 서비스 연동은 요청에 따라 응답 시간이 달라질 수 있고, 중간 응답이 사라지면 사용자는 작업이 완료되었는지 확인하기 어렵습니다. 인증·기록 관리와 전사·분석 요청 처리 구조 개선에 참여했습니다.

여기서는 팀의 전사 모델이나 판정 모델 자체보다 요청접수, 작업 상태, 재시작과 한도 처리를 중심으로 기록합니다. 코드 작성과 리뷰에는 AI 도구를 활용했고, 각 변경의 검증 근거를 PR로 남겼습니다.

## 접수와 작업 실행 분리

기존 처리 서비스를 활용하면서 별도 작업 API를 추가했습니다. `POST /api/v1/records/{id}/jobs`로 요청이 들어오면 DB에 작업을 기록한 뒤 HTTP 202와 jobId를 반환합니다. 클라이언트는 상태 조회 API를 이용할 수 있습니다.

```text
요청 → 접수 트랜잭션 → MySQL QUEUED → 워커 선점 → 처리 → DONE / FAILED
       └─ HTTP 202 + jobId        └─ 상태 조회로 결과 확인
```

접수에서는 DB 게이트와 소유자 기록을 잠그지만, 외부 API 호출은 그 잠금 밖에서 진행합니다. 같은 회원·기록·대본 버전의 미완료 요청은 기존 접수증을 반환하고 다른 버전은 거절합니다. 이렇게 쌓인 작업은 생성 시각 순서로 조회하고 용량이 있을 때만 실행합니다.

관련 코드: [RecordJobs.java](https://github.com/Silbet/Jinsang-gyumyeong/blob/c81c72b28b8c1e4b6531b46160058f9654971a24/backend/src/main/java/com/jinsang/analysis/RecordJobs.java), [V15 작업 테이블](https://github.com/Silbet/Jinsang-gyumyeong/blob/c81c72b28b8c1e4b6531b46160058f9654971a24/backend/src/main/resources/db/mysql/V15__record_jobs.sql), [PR #57](https://github.com/Silbet/Jinsang-gyumyeong/pull/57).

## 중복 실행과 실패 후 상태 확인

DB에서 QUEUED였던 작업만 RUNNING으로 변경할 수 있도록 조건부 갱신합니다. 작업을 끝내기 전에 서버가 재시작하더라도 실행 중이던 외부 요청을 무조건 재전송하지 않고, 기존 임대 만료와 기록의 저장 결과를 대조하여 작업 상태를 복구합니다.

이 방식은 작업 상태의 확인과 중복 요청 방어를 위한 단일 서버 설계입니다. 외부 시스템에서 정확히 한 번 실행되거나 분산 서버 전체의 중복 처리를 완벽하게 보장한다고 볼 수 없습니다.

## 동기와 비동기 요청의 처리량 제어

처음에는 기존 동기 URL과 새 비동기 처리 경로의 실행 한도가 별도로 적용되는 문제가 있었습니다. 두 경로에서 같은 실행 카운터를 사용하도록 수정했습니다. 전역 3개, 회원당 2개의 실행 슬롯을 제한하며 동기 요청 포화 시 HTTP 429와 Retry-After를 반환합니다. 비동기 작업은 실행 여유가 생길 때까지 DB에 대기 상태로 남고, 예외 발생이나 워커 제출 실패 시 슬롯을 반환합니다.

또한 느린 외부 삭제 처리가 작업 스케줄을 막지 않도록 정리 작업과 접수 작업의 실행 스케줄러를 분리했습니다.

관련 코드: [RecordCapacity.java](https://github.com/Silbet/Jinsang-gyumyeong/blob/c81c72b28b8c1e4b6531b46160058f9654971a24/backend/src/main/java/com/jinsang/work/RecordCapacity.java), [PR #77](https://github.com/Silbet/Jinsang-gyumyeong/pull/77), [PR #78](https://github.com/Silbet/Jinsang-gyumyeong/pull/78).

## 검증과 한계

[#57의 CI](https://github.com/Silbet/Jinsang-gyumyeong/actions/runs/51120792062)에서는 PR 기록상 격리 MySQL 통합 테스트 33건, 프런트엔드 테스트 48건 및 합성 음성 브라우저 흐름을 검증했습니다. [#78의 CI](https://github.com/Silbet/Jinsang-gyumyeong/actions/runs/51181744472)에서는 MySQL 통합 테스트 36건과 모의 브라우저 흐름이 통과했습니다.

이 검증은 격리 DB 및 합성·모의 외부 서비스 조건입니다. 실제 공급자 장애, 서비스의 운영 성능, 여러 서버에 걸친 실행 한도는 별도의 실측과 설계가 필요합니다. 단순히 API가 정상 응답하는지만 확인하기보다 재요청, 경합, 중단, 처리량 제한과 같은 실패 경로도 같이 확인해야 한다는 점을 배웠습니다.

[개인 기여 전체 및 PR 증빙](https://github.com/hyebin-dev/hyebin-dev/blob/main/docs/jinsang-portfolio.md)
