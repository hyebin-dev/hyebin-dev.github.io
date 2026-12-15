---
title: "Tap Run — Java 콘솔 게임 실행 가이드"
date: 2025-09-25
description: "JDK로 컴파일하고 AI 대전 50m를 완주한 뒤 기록을 다시 확인하는 방법입니다."
category: java
tags: ["Java", "Console", "File I/O"]
repo: "https://github.com/hyebin-dev/taprun"
---

## 첫 실행

[Tap Run 저장소](https://github.com/hyebin-dev/taprun)를 내려받고 최상위 폴더에서 실행합니다. 컴파일하려면 JDK가 필요합니다.

```sh
javac -encoding UTF-8 -d out taprun/Main.java taprun/core/*.java taprun/modes/*.java
java -cp out taprun.Main
```

## 50m AI 대전

1. 메뉴에서 `3`을 선택하고 이름을 입력합니다.
2. 난이도는 `2`로 설정합니다. NORMAL 모드의 AI는 10초에 50m를 달립니다.
3. Enter로 시작한 뒤 왼쪽의 `==`까지 이동합니다. 마지막으로 인정된 입력에서 60ms 이상 지나면 1m씩 전진합니다.
4. AI와 동시에 도착해도 플레이어가 승리합니다. 승리한 뒤 메인 메뉴에서 `4`, 다시 `3`을 선택해 난이도별 순위를 확인합니다.

![AI 대전 실행 예시](/media/taprun.gif)

## 기록이 저장되는 곳

실행한 폴더 아래 `rankings/Ranking_VsAiMode.txt`에 순위가 저장됩니다. 같은 폴더에서 게임을 다시 실행하면 기록을 이어서 볼 수 있습니다. 달리기 경주와 몬스터전은 별도 파일에 기록합니다.

[입력 판정과 랭킹 설계 과정](/posts/taprun-retro/)
