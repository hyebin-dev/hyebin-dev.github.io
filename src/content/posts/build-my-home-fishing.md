---
title: "낚시 게이지가 움직이는 동안 서버는 무엇을 해야 할까?"
description: "Build My Home의 낚시 미니게임에서 브라우저가 게이지를 그리고 서버가 성공과 보상을 결정하는 과정을 코드로 살펴봅니다."
category: backend
tags: ["Java", "Spring Boot", "WebSocket", "동시성"]
date: 2026-12-15
repo: "https://github.com/three-dev-team/build-my-home"
---

게이지의 바늘이 성공 구간을 지나는 순간 버튼을 눌렀습니다. 내 화면에서는 분명히 성공이었는데, 서버가 입력을 받았을 때는 바늘이 이미 구간 밖으로 나갔다면 어떤 결과를 보여 줘야 할까요?

4명이 함께 만든 실시간 보드게임 **Build My Home**에서 제가 맡은 낚시 미니게임의 핵심 고민이었습니다. 작은 물고기와 중간 크기 물고기를 낚는 장면을 예로 들어 보겠습니다.

## 화면을 그리는 데 필요한 값 두 개

초기에는 서버에서 주기적으로 계산한 진행 상태에 맞춰 화면을 갱신했습니다. 다음 메시지가 늦으면 게이지의 움직임도 늦어졌습니다. 그런데 이 게이지는 한쪽 끝에 도달하면 같은 속도로 되돌아옵니다. 시작 시각과 왕복 주기를 알면 지금 위치를 구할 수 있습니다.

[브라우저의 위치 계산 코드](https://github.com/three-dev-team/build-my-home/blob/develop/frontend/src/pages/game/fishing/FishingEventState.jsx)를 수식으로 줄이면 다음과 같습니다. 주기가 양수일 때의 예시입니다.

```js
function markerPercent(startMs, nowMs, cycleMs) {
  const elapsed = Math.max(0, nowMs - startMs);
  const phase = (elapsed % cycleMs) / cycleMs;
  return (1 - Math.abs(2 * phase - 1)) * 100;
}
```

왕복 주기를 2초라고 가정해 봅시다.

| 시작 후 경과 시간 | 0초 | 0.5초 | 1초 | 1.5초 | 2초 |
| --- | --- | --- | --- | --- | --- |
| 게이지 위치 | 0% | 50% | 100% | 50% | 0% |

브라우저는 `requestAnimationFrame`이 호출될 때마다 현재 시각을 읽습니다. 한 프레임을 놓쳐도 다음 프레임에서 경과 시간에 해당하는 위치를 바로 그릴 수 있습니다.

## 버튼을 누르면 서버가 다시 계산한다

[서버의 FishingHandler](https://github.com/three-dev-team/build-my-home/blob/develop/backend/src/main/java/com/buildmyhome/fishing/handler/FishingHandler.java)도 왕복 주기와 경과 시간으로 위치를 구합니다. 서버는 입력을 처리하는 시각에 바늘이 성공 구간 안에 있는지 확인합니다. 물고기 종류에 따라 다음 단계로 넘어가거나 결과를 만듭니다.

이렇게 나눠도 통신 지연은 남습니다. 가령 위 예시에서 바늘이 오른쪽으로 움직이는 동안 입력이 50ms 늦게 도착하면 판정 위치가 5%p 달라질 수 있습니다. 클라이언트와 서버의 시계 차이도 영향을 줍니다. 화면이 매끄러워졌다는 사실만으로 판정 오차까지 해결됐다고 말하기 어려운 이유입니다.

## 입력과 시간 초과가 동시에 끝을 알리면

한 가지 문제가 더 있습니다. 마지막 입력과 예약된 시간 초과 처리가 같은 낚시 세션의 결과를 거의 동시에 만들 수 있습니다. [FishingService](https://github.com/three-dev-team/build-my-home/blob/develop/backend/src/main/java/com/buildmyhome/fishing/service/FishingService.java)의 `resolve`는 다음 줄로 시작합니다.

```java
if (!session.resolved.compareAndSet(false, true)) return;
```

같은 세션에서 처음으로 `false`를 `true`로 바꾼 호출만 다음 단계로 진행합니다. 이후 타임아웃 예약을 취소하고 게임 상태에 결과를 적용한 뒤 참가자에게 알립니다. 낚시가 성공했고 획득 수량이 양수일 때 수확물 수량을 늘립니다.

이 조건이 보호하는 범위는 **같은 프로세스 안의 동일한 세션 객체**입니다. 결과 적용 도중 예외가 나거나 서버가 재시작되는 경우까지 처리하려면 결과를 어디에 기록하고 어떻게 복구할지 별도로 설계해야 합니다.

## 다음에 확인할 경계 조건

- 게이지가 끝에 닿는 순간과 한 주기가 끝나는 순간에 Java와 JavaScript 계산 결과가 일치하는가?
- 성공 구간의 양 끝에서 입력 지연을 달리하면 판정이 어떻게 달라지는가?
- 마지막 입력과 시간 초과가 경합할 때 보상 수량과 결과 메시지가 한 번씩만 반영되는가?

[프로젝트 소개](/projects/build-my-home/) · [시연 영상](https://www.youtube.com/watch?v=t57Ejpxnj6k) · [개인 기여 및 PR 전체 기록](https://github.com/hyebin-dev/hyebin-dev/blob/main/docs/build-my-home-portfolio.md)
