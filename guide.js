// 안내 친구 라일이(이 투어를 위해 새로 만든 라일락빛 작은 새). 다른 모습으로 바꾸려면 makeGuide만 고치면 된다
function makeGuide(T){const g=new T.Group,b=new T.Group,M=(c,r=.75)=>new T.MeshStandardMaterial({color:c,roughness:r}),S=(r,m,x,y,z,sx=1,sy=1,sz=1,p=b)=>{const o=new T.Mesh(new T.SphereGeometry(r,22,16),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;p.add(o);return o};
 const lil=M('#a98be0'),deep=M('#7f5fc4'),cream=M('#fff3e2'),ink=M('#241b33',.3),gold=M('#f2b233',.5),leaf=M('#5f9c55'),pink=M('#e7a6d8');
 S(.27,lil,0,0,0,1,.98,1.05);S(.215,cream,0,-.045,.085,.95,.92,.95);// 몸과 배
 for(const s of[-1,1]){S(.042,ink,s*.115,.075,.232,1,1.15,.6);S(.013,M('#ffffff',.2),s*.105,.096,.262);S(.036,pink,s*.165,-.005,.208,1.1,.7,.5)}
 const k=new T.Mesh(new T.ConeGeometry(.045,.11,14),gold);k.rotation.x=Math.PI/2;k.position.set(0,.03,.315);k.castShadow=true;b.add(k);
 const wing=s=>{const w=new T.Group;w.position.set(s*.23,.05,-.02);S(.2,deep,s*.15,0,-.02,1,.22,.62,w);S(.13,lil,s*.1,.018,.02,1,.24,.6,w);b.add(w);return w},L=wing(-1),R=wing(1);
 const t=S(.13,deep,0,-.01,-.33,.75,.25,1.35);t.rotation.x=.35;
 // 머리 위 라일락 한 송이와 잎 목도리
 [[0,.31,.03],[.055,.285,.0],[-.055,.285,.0],[0,.285,-.05],[0,.36,.0],[.03,.33,-.02]].forEach((p,i)=>S(.036,i%2?pink:M('#cdb4f2'),...p));
 const c=new T.Mesh(new T.TorusGeometry(.215,.032,10,30),leaf);c.rotation.x=Math.PI/2-.18;c.position.y=-.105;c.castShadow=true;b.add(c);S(.05,leaf,.09,-.17,.2,.7,1.5,.4);
 for(const s of[-1,1])S(.03,gold,s*.08,-.27,.03,.8,.6,1.3);
 g.add(b);const ring=new T.Mesh(new T.RingGeometry(.62,.8,44),new T.MeshBasicMaterial({color:'#b48ae0',transparent:true,opacity:.85,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.visible=false;
 return{g,b,ring,flap(now,fast,calm){const a=calm?.25:Math.sin(now*(fast?.03:.016))*(fast?.95:.6)+.15;L.rotation.z=-a;R.rotation.z=a;b.position.y=calm?0:Math.sin(now*.0031)*.07;b.rotation.z=calm?0:Math.sin(now*.0021)*.05}}}
const GFACE='<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="36" r="23" fill="#a98be0"/><ellipse cx="32" cy="42" rx="16" ry="14" fill="#fff3e2"/><circle cx="23" cy="32" r="3.6" fill="#241b33"/><circle cx="41" cy="32" r="3.6" fill="#241b33"/><circle cx="24.2" cy="30.8" r="1.1" fill="#fff"/><circle cx="42.2" cy="30.8" r="1.1" fill="#fff"/><path d="M28 37h8l-4 6z" fill="#f2b233"/><circle cx="17.5" cy="38" r="3" fill="#e7a6d8"/><circle cx="46.5" cy="38" r="3" fill="#e7a6d8"/><path d="M12 48q20 12 40 0l-2 6q-18 9-36 0z" fill="#5f9c55"/><g fill="#cdb4f2"><circle cx="32" cy="8" r="4"/><circle cx="26" cy="13" r="4"/><circle cx="38" cy="13" r="4"/></g><circle cx="32" cy="14" r="4" fill="#e7a6d8"/></svg>';
// 튜토리얼. p=라일이가 가서 기다리는 자리, el=반짝일 단추, t=컴퓨터, m=휴대폰(없으면 t)
const TUT=[
{k:'hi',t:'안녕하세요! 저는 라일이예요. 캠퍼스를 걷는 법을 저와 같이 해 볼까요? 3분이면 돼요.'},
{k:'look',h:'둘러보기',t:'먼저 둘레를 살펴봐요. 마우스로 화면을 누른 채 옆으로 끌어 보세요.',m:'먼저 둘레를 살펴봐요. 빈 곳을 손가락으로 밀어 보세요.'},
{k:'walk',h:'걷기',p:[50,-48.5],t:'제가 앞에서 기다릴게요. 방향키나 WASD로 걸어오세요.',m:'제가 앞에서 기다릴게요. 오른쪽 아래 조이스틱을 밀어 걸어오세요.'},
{k:'run',h:'달려가기',p:[43.5,-31.5],t:'이번에는 조금 더 멀리 갈게요. 제 아래 동그라미를 두 번 눌러 보세요. 그 자리까지 달려와요.'},
{k:'talk',h:'말 걸기',t:'사람에게 다가가면 말풍선이 떠요. F키를 눌러 저에게 말을 걸어 보세요.',m:'사람에게 다가가면 말풍선이 떠요. 제 위의 말풍선을 눌러 보세요.'},
{k:'map',h:'지도',el:'bMenu',t:"오른쪽 위 '지도'를 열어 보세요. 건물 이름을 누르면 설명이 나오고, 그곳으로 바로 갈 수도 있어요. 다 보면 닫아 주세요."},
{k:'time',h:'계절과 시간',el:'bTime',t:"'계절·시간'을 눌러 다른 계절이나 밤으로 바꿔 보세요. 같은 길도 달라 보여요."},
{k:'air',h:'하늘에서 보기',el:'bAir',t:"'하늘에서'를 누르면 저처럼 날아올라요. 둘러본 다음 '땅으로'를 눌러 내려오세요."},
{k:'play',h:'즐길 거리',el:'bPlay',t:"마지막이에요. '즐길 거리'를 열어 무엇이 있는지 살펴보고 닫아 주세요."},
{k:'end',t:"다 익혔어요! 이제 어디든 갈 수 있어요. 제가 필요하면 '즐길 거리'의 '사용법 익히기'를 눌러 주세요."}
];
const GTALK={n:'라일이',a:'잘했어요! 캠퍼스를 걷는 사람들에게도 이렇게 말을 걸 수 있어요. 여기서 무엇이 가장 궁금해요?',o:[['건물이 많아서 길을 잃을 것 같아요','괜찮아요. 왼쪽 아래 작은 지도에 내가 서 있는 곳이 늘 나와요. 저도 처음 며칠은 도서관을 두 바퀴 돌았어요.',''],['학교생활이 궁금해요','그럼 빨간 우체통을 찾아보세요. 입학, 공부, 생활에 대한 답이 들어 있어요.',''],['그냥 산책하고 싶어요','아주 좋은 생각이에요. 해 질 무렵 운동장 쪽 계단이 특히 예뻐요.','']]};
