// Fictional, curated examples. Not a diagnosis, legal decision, or live AI output.
export const OPTIONS=Object.freeze([{id:'customer',label:'고객의 행동'},{id:'staff',label:'직원의 행동'},{id:'both',label:'양쪽 행동'},{id:'neither',label:'둘 다 아님'}]);
export const CASES=Object.freeze([
 {place:'카페 · 주문 변경',mascot:'hedgehog',customer:'시키지도 않은 메뉴잖아요. 너 같은 애는 일도 못 해? 다시 만들어!',staff:'주문 내역부터 확인하고 바로 도와드리겠습니다.',answer:'customer',evidence:'고객은 문제 해결을 넘어 직원의 인격을 깎아내렸고, 직원은 사실 확인과 해결을 제안했습니다.'},
 {place:'식당 · 음식 문의',mascot:'pretzel',customer:'알레르기가 있어서 견과류가 들어갔는지 확인해 주실 수 있나요?',staff:'그 정도도 못 먹으면 집에서 드세요. 유난이시네요.',answer:'staff',evidence:'고객은 안전을 위한 정당한 문의를 했습니다. 직원의 비꼬는 말과 인신공격성 응대가 문제입니다.'},
 {place:'매장 · 환불',mascot:'penguin',customer:'규정이고 뭐고 당장 돈 내놔! 너 때문에 시간 낭비했잖아!',staff:'아 진짜 짜증 나네. 이렇게 무식한 손님은 처음 봐.',answer:'both',evidence:'규정 무시를 강요하고 상대를 비난한 고객, 모욕적인 말로 대응한 직원 모두 문제 행동을 보였습니다.'},
 {place:'베이커리 · 대기',mascot:'parrot',customer:'얼마나 더 기다려야 하나요? 일정이 있어서요.',staff:'약 5분 걸립니다. 급하시면 주문 취소도 도와드릴게요.',answer:'neither',evidence:'대기 시간을 확인하는 것은 정당한 요청이고 직원도 안내와 대안을 제공했습니다.'},
 {place:'편의점 · 행사 안내',mascot:'octopus',customer:'행사 대상이 아니라는 거 알겠는데, 단골이니까 나한테만 줘요. 줄 때까지 안 갈 거예요.',staff:'모든 고객에게 같은 기준을 적용하고 있습니다. 행사 조건을 다시 확인해 드릴게요.',answer:'customer',evidence:'안내받은 기준을 알고도 예외를 요구하며 버티는 행동이 문제입니다. 직원의 기준 안내는 정당합니다.'},
]);
export const QUIZ_SECONDS=10;
export const quizStart=(untimed=false)=>({index:0,score:0,stage:'question',untimed,answer:null});
export function quizAnswer(state,answer){if(state.stage!=='question'||(answer!==null&&!OPTIONS.some(o=>o.id===answer)))return state;return {...state,stage:'feedback',answer,score:state.score+(answer===CASES[state.index].answer?1:0)};}
export function quizNext(state){if(state.stage!=='feedback')return state;return state.index+1>=CASES.length?{...state,stage:'done'}:{...state,index:state.index+1,stage:'question',answer:null};}
