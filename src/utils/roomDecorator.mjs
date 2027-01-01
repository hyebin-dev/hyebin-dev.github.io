export const ROOM_COLS = 5;
export const ROOM_ROWS = 4;
export const ROOM_SIZE = ROOM_COLS * ROOM_ROWS;
export const ROOM_STORAGE_KEY = 'hyebin-room-v1';
export const FURNITURE = Object.freeze({
  bed: { name: '침대', icon: '🛏️' },
  sofa: { name: '소파', icon: '🛋️' },
  desk: { name: '책상', icon: '🖥️' },
  plant: { name: '화분', icon: '🪴' },
  shelf: { name: '책장', icon: '📚' },
  rug: { name: '러그', icon: '▧' },
  lamp: { name: '조명', icon: '💡' },
  cat: { name: '고양이', icon: '🐈' }
});
export const ROOM_THEMES = Object.freeze({
  cream: { name: '크림', wall: '#f6e9d5', floor: '#e5bd91', floorAlt: '#ebc69b', trim: '#ba926a', outside: '#f8efe2' },
  mint: { name: '민트', wall: '#d5e8d9', floor: '#b7d1ba', floorAlt: '#c6ddc4', trim: '#819e8b', outside: '#e9f5ee' },
  rose: { name: '로즈', wall: '#f3d8da', floor: '#ddb6b4', floorAlt: '#e9c5c2', trim: '#ae8385', outside: '#fbebec' }
});
const has = (object, key) => typeof key === 'string' && Object.hasOwn(object, key);
const cell = n => Number.isInteger(n) && n >= 0 && n < ROOM_SIZE;
export function initialRoom() {
  const tiles = Array(ROOM_SIZE).fill(null);
  tiles[0] = 'bed'; tiles[4] = 'plant'; tiles[12] = 'rug'; tiles[16] = 'cat';
  return { theme: 'cream', tiles };
}
export function readRoom(raw) {
  try {
    const value = JSON.parse(raw);
    if (!value || !has(ROOM_THEMES, value.theme) || !Array.isArray(value.tiles) || value.tiles.length !== ROOM_SIZE ||
      !value.tiles.every(item => item === null || has(FURNITURE, item))) return initialRoom();
    return { theme: value.theme, tiles: value.tiles.slice() };
  } catch { return initialRoom(); }
}
export function placeItem(state, index, item) {
  if (!cell(index) || !has(FURNITURE, item) || state.tiles[index] !== null) return state;
  const tiles = state.tiles.slice(); tiles[index] = item;
  return { ...state, tiles };
}
export function moveItem(state, from, to) {
  if (!cell(from) || !cell(to) || from === to || state.tiles[from] === null || state.tiles[to] !== null) return state;
  const tiles = state.tiles.slice(); tiles[to] = tiles[from]; tiles[from] = null;
  return { ...state, tiles };
}
export function removeItem(state, index) {
  if (!cell(index) || state.tiles[index] === null) return state;
  const tiles = state.tiles.slice(); tiles[index] = null;
  return { ...state, tiles };
}
export function chooseTheme(state, theme) {
  return has(ROOM_THEMES, theme) && state.theme !== theme ? { ...state, theme } : state;
}
export function clearRoom(state) {
  return { theme: state.theme, tiles: Array(ROOM_SIZE).fill(null) };
}

const shadow = '<ellipse cx="45" cy="66" rx="32" ry="8" fill="#6b4c3b" opacity=".17"/>';
const sprites = {
  bed: shadow + '<rect x="14" y="8" width="62" height="58" rx="9" fill="#9a674d"/><rect x="18" y="15" width="54" height="49" rx="7" fill="#fff5e4"/><rect x="22" y="17" width="46" height="19" rx="6" fill="#fffdfa"/><path d="M18 36h54v24q0 5-6 5H24q-6 0-6-5Z" fill="#c8a7db"/><path d="M21 49h48" stroke="#e7d7ee" stroke-width="4" stroke-linecap="round"/><path d="M27 64v6m36-6v6" stroke="#855a43" stroke-width="4" stroke-linecap="round"/>',
  sofa: shadow + '<rect x="13" y="23" width="64" height="40" rx="10" fill="#759d89"/><rect x="18" y="13" width="54" height="30" rx="8" fill="#9ac6a6"/><rect x="13" y="34" width="64" height="24" rx="8" fill="#afd2b2"/><rect x="8" y="27" width="13" height="28" rx="6" fill="#7eab91"/><rect x="69" y="27" width="13" height="28" rx="6" fill="#7eab91"/><path d="M45 38v18" stroke="#83b095" stroke-width="2"/><rect x="22" y="20" width="15" height="15" rx="4" fill="#f3c680" transform="rotate(-8 30 27)"/>',
  desk: shadow + '<path d="M17 40v27m55-27v27" stroke="#865a42" stroke-width="7" stroke-linecap="round"/><rect x="12" y="32" width="66" height="17" rx="4" fill="#c58e62"/><rect x="26" y="9" width="39" height="26" rx="4" fill="#485b69"/><rect x="30" y="13" width="31" height="17" rx="3" fill="#b7dae9"/><path d="M45 35v5m-10 0h20" stroke="#485b69" stroke-width="3" stroke-linecap="round"/><rect x="30" y="43" width="28" height="6" rx="2" fill="#fef7e7"/>',
  plant: shadow + '<path d="M45 46V18" stroke="#5e875d" stroke-width="4"/><ellipse cx="32" cy="24" rx="13" ry="8" fill="#5d9d76" transform="rotate(30 32 24)"/><ellipse cx="56" cy="18" rx="15" ry="9" fill="#78b991" transform="rotate(-36 56 18)"/><ellipse cx="56" cy="35" rx="13" ry="7" fill="#54936b" transform="rotate(-30 56 35)"/><path d="M28 47h34l-6 20H34Z" fill="#c57968"/><rect x="25" y="44" width="40" height="8" rx="4" fill="#e29a81"/>',
  shelf: shadow + '<rect x="16" y="9" width="58" height="59" rx="4" fill="#9c6e4f"/><rect x="21" y="15" width="48" height="22" rx="2" fill="#f0d8ad"/><rect x="21" y="42" width="48" height="20" rx="2" fill="#f0d8ad"/><rect x="24" y="19" width="7" height="17" rx="1" fill="#ac7bad"/><rect x="33" y="17" width="9" height="19" rx="1" fill="#79a5ad"/><rect x="45" y="21" width="7" height="15" rx="1" fill="#d68570"/><rect x="55" y="17" width="8" height="19" rx="1" fill="#e0b463"/><rect x="27" y="50" width="34" height="8" rx="2" fill="#82ad99"/><rect x="31" y="43" width="29" height="7" rx="2" fill="#d49084"/>',
  rug: '<rect x="9" y="11" width="72" height="58" rx="25" fill="#c37575"/><rect x="15" y="17" width="60" height="46" rx="20" fill="#e7a79d" stroke="#fff0da" stroke-width="2"/><path d="M31 39l14-11 14 11-14 12Z" fill="#f7d6ba"/><path d="M11 33H7m4 7H6m5 7H7m72-14h4m-4 7h5m-5 7h4" stroke="#d39388" stroke-width="2" stroke-linecap="round"/>',
  lamp: shadow + '<ellipse cx="45" cy="65" rx="19" ry="5" fill="#9d7754"/><path d="M45 63V27" stroke="#9d7754" stroke-width="5"/><path d="M27 10h36l9 29H18Z" fill="#f0ce79"/><path d="M29 13h32" stroke="#fff1c3" stroke-width="4" stroke-linecap="round"/><path d="M28 39h34" stroke="#d3a85f" stroke-width="3"/>',
  cat: shadow + '<path d="M58 59q29-10 14-24" fill="none" stroke="#d99960" stroke-width="8" stroke-linecap="round"/><ellipse cx="45" cy="52" rx="27" ry="16" fill="#eab27b"/><path d="M25 34 23 17l14 9m17 0 14-9-2 21" fill="#eab27b"/><ellipse cx="45" cy="39" rx="24" ry="19" fill="#edb982"/><path d="M31 39q3-4 7 0m14 0q3-4 7 0" fill="none" stroke="#70513c" stroke-width="2.5" stroke-linecap="round"/><path d="M43 46h4l-2 3Z" fill="#bf7c72"/><path d="M45 31v5m-6-6 1 4m11-4-1 4" stroke="#ca8756" stroke-width="2" stroke-linecap="round"/>'
};
export function roomSvg(state) {
  const t = ROOM_THEMES[state.theme] || ROOM_THEMES.cream;
  const tiles = Array.from({ length: ROOM_SIZE }, (_, i) => {
    const x = 25 + (i % ROOM_COLS) * 90, y = 80 + Math.floor(i / ROOM_COLS) * 80;
    const item = state.tiles[i];
    return '<g transform="translate('+x+' '+y+')"><rect width="90" height="80" fill="'+((Math.floor(i / ROOM_COLS) + i % ROOM_COLS) % 2 ? t.floorAlt : t.floor)+'" stroke="'+t.trim+'" stroke-opacity=".4"/><path d="M4 26H86M4 53H86" stroke="'+t.trim+'" stroke-opacity=".16"/>'+(has(sprites,item) ? sprites[item] : '')+'</g>';
  }).join('');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 420" width="1000" height="840"><rect width="500" height="420" rx="14" fill="'+t.outside+'"/><rect x="25" y="12" width="450" height="68" rx="5" fill="'+t.wall+'" stroke="'+t.trim+'" stroke-width="2"/><rect x="25" y="72" width="450" height="8" fill="'+t.trim+'"/><rect x="47" y="21" width="95" height="45" rx="4" fill="#faf0dd" stroke="'+t.trim+'" stroke-width="3"/><rect x="53" y="27" width="83" height="33" rx="2" fill="#abd4e3"/><path d="M94 27v33M53 43h83" stroke="#faf0dd" stroke-width="3"/><circle cx="119" cy="35" r="8" fill="#f8d98e"/><path d="M56 59 70 46 80 55 95 42 109 59" fill="#8bb5a1"/><rect x="347" y="22" width="48" height="40" rx="3" fill="#fff8e9" stroke="'+t.trim+'" stroke-width="3"/><path d="M354 52 368 36l11 11 9-8v13Z" fill="#a8ba98"/><path d="M420 18v29" stroke="'+t.trim+'" stroke-width="2"/><path d="M410 34h20l6 14h-32Z" fill="#f5d892"/>'+tiles+'<path d="M25 80v320h450V80" fill="none" stroke="'+t.trim+'" stroke-width="4" stroke-linejoin="round"/></svg>';
}
