// Original JinSang behavior-dex characters; discovery is local to the browser.
export const COLLECTION_KEY='hyebin-play-mascots-v1';
export const MASCOTS=Object.freeze([
 {id:'hedgehog',name:'말가시 고슴이',file:'hedgehog.webp',hint:'AI 음성 대화 프로젝트 소개',path:'/projects/jinsang-gyumyeong'},
 {id:'pretzel',name:'돌려까기 꽈배기',file:'pretzel.webp',hint:'비동기 처리와 실패 복구 개발 기록',path:'/posts/jinsang-job-recovery'},
 {id:'penguin',name:'깔보는 황제펭귄',file:'penguin.webp',hint:'실시간 보드게임 프로젝트 소개',path:'/projects/build-my-home'},
 {id:'parrot',name:'도돌이 앵무',file:'parrot.webp',hint:'낚시 게이지와 서버 판정 개발 기록',path:'/posts/build-my-home-fishing'},
 {id:'octopus',name:'자리찜 문어',file:'octopus.webp',hint:'부동산 매물을 비교하는 프로젝트 소개',path:'/projects/naebang-real-estate'},
]);
const valid=new Set(MASCOTS.map(x=>x.id));
export function readCollection(value){try{const list=JSON.parse(value||'[]');return Array.isArray(list)?[...new Set(list.filter(x=>valid.has(x)))]:[];}catch{return [];}}
export function collectMascot(found,id){if(!valid.has(id)||found.includes(id))return found;return [...found,id];}
export function collectionComplete(found){return MASCOTS.every(x=>found.includes(x.id));}
