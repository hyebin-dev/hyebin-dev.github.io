// Preview graphics: the original Build My Home team's resource and house assets,
// optimized for the portfolio. The unowned-plot SVG is a new preview illustration.
const art = name => '/media/bmh/' + name;
export const HOUSE_ART = [
  {src:art('house-empty.svg'),alt:'아직 땅을 구매하지 않은 빈터',caption:'아직 땅이 없어요'},
  {src:art('house-land.webp'),alt:'잔디가 깔린 땅',caption:'첫 땅 마련 완료'},
  {src:art('house-tent.webp'),alt:'노란색 텐트',caption:'텐트 완성'},
  {src:art('house-small.webp'),alt:'빨간 지붕의 작은집',caption:'작은집 완성'},
  {src:art('house-big.webp'),alt:'주황색 지붕의 큰집',caption:'큰집 완성'},
  {src:art('house-myhome.webp'),alt:'원본 사과 캐릭터의 완성된 마이홈',caption:'나만의 마이홈 완성'},
];
export const RESOURCE_ART = {
  WOOD:{src:art('wood.webp'),description:'작은집과 큰집을 지을 때 필요한 목재.'},
  IRON:{src:art('iron.webp'),description:'텐트부터 최종 마이홈까지 필요한 단단한 철광석.'},
  CLOTH:{src:art('cloth.webp'),description:'텐트와 최종 마이홈에 사용하는 천.'},
  BRICK:{src:art('brick.webp'),description:'큰집과 최종 마이홈의 벽을 만드는 벽돌.'},
  WALLPAPER:{src:art('wallpaper.webp'),description:'최종 마이홈의 실내를 꾸미는 무늬 벽지.'},
  CLAY:{src:art('clay.webp'),description:'작은집부터 최종 마이홈까지 사용하는 점토.'},
  FLOORING:{src:art('floor.webp'),description:'최종 마이홈의 바닥을 꾸미는 나무 마루.'},
};
export const HARVEST_ART = {
  APPLE:{src:art('apple.webp'),description:'과일 칸에서 얻는 사과. 상점에 판매할 수 있어요.'},
  ORANGE:{src:art('orange.webp'),description:'과일 칸에서 얻는 오렌지. 상점에 판매할 수 있어요.'},
  PEAR:{src:art('pear.webp'),description:'과일 칸에서 얻는 배. 상점에 판매할 수 있어요.'},
  PEACH:{src:art('peach.webp'),description:'과일 칸에서 얻는 복숭아. 상점에 판매할 수 있어요.'},
  CHERRY:{src:art('cherry.webp'),description:'과일 칸에서 얻는 체리. 상점에 판매할 수 있어요.'},
  FISH_SMALL_1:{src:art('fish-small-1.webp'),description:'낚시에 성공하면 얻는 흰동가리. 상점에 판매할 수 있어요.'},
};
export const EXTRA_ART = {
  house:art('house-badge.webp'),bell:art('bell.webp'),loan:art('loan.webp'),mupani:art('mupani.webp'),radish:art('radish.webp'),
  airport:art('stamp-airport.webp'),museum:art('stamp-museum.webp'),gapdol:art('stamp-gapdol.webp'),
};
