---
title: "주차별로 정리한 Java 연습 문제를 다시 푸는 방법"
description: "java-practice 저장소에서 문제를 찾고 패키지 경로에 맞춰 실행한 뒤, 같은 문제를 푼 두 가지 방법을 비교합니다."
category: java
tags: ["Java", "자료구조", "알고리즘"]
repo: "https://github.com/hyebin-dev/java-practice"
---

예전에 푼 달팽이 배열 문제를 다시 열어 보니 같은 주차에 파일이 두 개 있었습니다. 두 코드 모두 정사각형 바깥부터 안쪽까지 시계 방향으로 숫자를 채웁니다. 차이는 **언제 방향을 바꿀지 결정하는 방법**입니다.

## 문제를 찾는 기준

[java-practice](https://github.com/hyebin-dev/java-practice)는 주차를 먼저 나누고 그 안에서 난이도를 구분합니다. 1주 차와 2주 차는 `basic`, `intermediate`, `advanced`로 나뉘고, 3주 차는 `basic`까지 정리했습니다. 플랫폼에서 푼 문제는 [Java 코딩테스트 저장소](https://github.com/hyebin-dev/java-coding-test)에 따로 둡니다.

## 패키지 이름까지 입력해야 실행된다

[SnailArray.java](https://github.com/hyebin-dev/java-practice/blob/main/week01/advanced/SnailArray.java)의 첫 줄은 `package week01.advanced;`입니다. 저장소 최상위에서 두 파일을 컴파일하고, `out`을 클래스 경로로 지정해 실행합니다.

```sh
javac -encoding UTF-8 -d out week01/advanced/SnailArray.java week01/advanced/SnailArray2.java
java -cp out week01.advanced.SnailArray
java -cp out week01.advanced.SnailArray2
```

각 프로그램에서 `4`를 입력했을 때 두 결과의 첫 줄은 `1 2 3 4`, 마지막 줄은 `10 9 8 7`입니다. 가운데 네 칸에는 13부터 16까지 들어갑니다.

## 두 풀이의 방향 전환 조건

첫 번째 풀이는 다음 칸이 배열 안에 있는지, 아직 0인지 확인합니다. 이미 숫자가 들어 있거나 범위를 벗어나면 오른쪽, 아래, 왼쪽, 위 순으로 방향을 바꿉니다. 결과 배열 자체가 방문 여부를 알려 줍니다.

[두 번째 풀이](https://github.com/hyebin-dev/java-practice/blob/main/week01/advanced/SnailArray2.java)는 아직 채우지 않은 직사각형의 위, 아래, 왼쪽, 오른쪽 경계를 기억합니다. 맨 윗줄을 채우면 `top`을 한 칸 내리고, 오른쪽 열을 채우면 `right`를 한 칸 왼쪽으로 옮깁니다.

두 풀이 모두 N²칸을 채웁니다. 다시 풀 때는 정답을 보기 전에 ‘한 변을 다 채웠다는 사실을 어떻게 알 수 있을까?’부터 생각해 봅니다.

## 풀이를 기록하는 단위

한 문제를 한 커밋으로 남기는 것을 기본으로 합니다. 풀이를 수정할 때는 어느 경계 조건에서 결과가 달라졌는지 적어 두면 다음에 같은 실수를 찾기 쉽습니다.

[오목과 세대별 시뮬레이션도 함께 복습하기](/posts/week01-review/)
