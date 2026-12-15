---
title: "Tap Run 개발 회고 — Enter를 언제 한 번으로 셀까?"
description: "Java 콘솔 게임의 세 가지 모드에서 입력을 처리하고 AI 대전의 60ms 간격과 난이도별 랭킹을 구현한 과정을 정리합니다."
category: projects
tags: ["Java", "콘솔 게임", "설계", "파일 입출력"]
repo: "https://github.com/hyebin-dev/taprun"
---

Enter를 누르면 한 칸씩 달리는 게임을 만들면서 가장 먼저 정한 것은 결승선까지의 거리였습니다. 실제로 입력을 받아 보니 더 작은 단위의 규칙이 필요했습니다. 시작 신호로 누른 Enter도 한 걸음으로 셀까요? 키를 계속 눌러서 들어오는 줄바꿈은 몇 번으로 셀까요?

![Tap Run의 AI 대전에서 50m를 완주하고 랭킹을 확인하는 모습](/media/taprun.gif)

## 같은 Enter라도 모드마다 역할이 다르다

[Main.java](https://github.com/hyebin-dev/taprun/blob/main/taprun/Main.java)에서 만든 `Scanner`를 각 모드에 전달합니다. 메뉴에서 숫자를 읽은 뒤에는 남은 줄바꿈을 먼저 소비합니다. 그렇지 않으면 다음 `nextLine()`이 플레이어가 입력하기 전에 빈 문자열을 읽을 수 있습니다.

- **달리기 경주**에서는 주사위로 순서를 정합니다. 선공은 1, 후공은 2를 입력해 시작하고 빈 줄 20개를 입력하는 데 걸린 시간을 비교합니다.
- **몬스터전**에서는 빈 줄을 한 번의 공격으로 셉니다. 같은 몬스터를 두 사람이 차례로 상대하며, 세 라운드를 모두 마쳤을 때 처치 시간을 합산합니다.
- **AI 대전**에서는 마지막으로 인정된 입력과의 간격을 확인합니다. 유효한 입력 한 번에 1m를 이동합니다.

## 왜 직전 입력을 기준으로 삼지 않았나

[VsAiMode](https://github.com/hyebin-dev/taprun/blob/main/taprun/modes/VsAiMode.java)의 핵심은 `lastAcceptedNs`를 갱신하는 위치입니다.

```java
if (nowNs - lastAcceptedNs >= quietGapNs) {
    playerDistance += Settings.VSAI_STEP_PER_TAP_M;
    lastAcceptedNs = nowNs;
}
```

경기가 시작되고 40ms, 70ms, 100ms, 130ms에 입력이 들어온다고 가정해 봅시다. 최소 간격은 60ms입니다.

| 입력 시각 | 마지막 유효 시각과의 차이 | 이동 거리 |
| --- | --- | --- |
| 40ms | 40ms | 0m |
| 70ms | 70ms | 1m |
| 100ms | 30ms | 1m |
| 130ms | 60ms | 2m |

40ms에 들어온 입력을 무시하면서 기준 시각은 그대로 두었기 때문에 70ms 입력은 인정됩니다. 이 방법으로 지나치게 빠른 연속 입력을 줄일 수 있습니다. 정해진 간격으로 들어오는 자동 입력까지 판별할 수는 없습니다.

## 난이도는 AI가 달리는 속도로 결정한다

[Settings.java](https://github.com/hyebin-dev/taprun/blob/main/taprun/core/Settings.java)의 최소 입력 간격은 세 난이도 모두 60ms입니다. AI 속도는 초당 3m, 5m, 9m입니다. NORMAL이라면 50m를 완주하는 데 10초가 걸립니다.

현재는 입력이 들어올 때마다 `System.nanoTime()`으로 경과 시간을 구해 AI 위치와 종료 여부를 계산합니다. 사용자가 아무 키도 누르지 않으면 10초가 지나도 화면은 입력을 기다립니다. 이 부분을 개선하려면 시간에 따른 경기 종료와 키 입력을 독립적으로 처리해야 합니다.

## 최고 기록과 화면에 보여 줄 순위

[RankingManager](https://github.com/hyebin-dev/taprun/blob/main/taprun/core/RankingManager.java)는 AI 대전에서 이름과 난이도가 모두 같은 기록을 찾습니다. 승리한 기록이 이전보다 빠르거나 같으면 교체합니다. 파일에는 각 플레이어의 최고 기록을 유지하고 콘솔에는 난이도별 상위 20개를 보여 줍니다.

[실행 방법과 모드 안내](/posts/tap-run/) · [프로젝트 소개](/projects/taprun/)
