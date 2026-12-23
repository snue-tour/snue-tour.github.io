// 소리. 파일을 받지 않고 그 자리에서 만들어 낸다(바람, 새, 매미, 풀벌레, 발걸음, 단추, 도장, 종). 처음 누르기 전에는 나지 않는다
const SOUND=(()=>{const K='sahyang-sound-v1',S={on:true,bg:.6,fx:.7};try{const v=JSON.parse(localStorage.getItem(K)||'null');if(v){S.on=v.on!==false;for(const k of['bg','fx'])if(v[k]>=0&&v[k]<=1)S[k]=v[k]}}catch{}
let c=null,bg,fx,wind,windF,ins,insG,noise,birdT=1.5,stepD=0;
const keep=()=>{try{localStorage.setItem(K,JSON.stringify(S))}catch{}},lv=()=>{if(!c)return;const t=c.currentTime;bg.gain.setTargetAtTime(S.on?S.bg*.5:0,t,.12);fx.gain.setTargetAtTime(S.on?S.fx*.6:0,t,.05)};
function start(){if(c){if(c.state==='suspended'&&!document.hidden)c.resume().catch(()=>{});return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{c=new A}catch{return}
 bg=c.createGain();fx=c.createGain();bg.gain.value=fx.gain.value=0;const lim=c.createDynamicsCompressor();bg.connect(lim);fx.connect(lim);lim.connect(c.destination);
 noise=c.createBuffer(1,c.sampleRate*3,c.sampleRate);{const d=noise.getChannelData(0);let b=0;for(let i=0;i<d.length;i++){const w=Math.random()*2-1;b=.97*b+.03*w;d[i]=b*6}const m=c.sampleRate*.2|0;for(let i=0;i<m;i++)d[d.length-m+i]=d[d.length-m+i]*(1-i/m)+d[i]*(i/m)}
 const n=c.createBufferSource();n.buffer=noise;n.loop=true;windF=c.createBiquadFilter();windF.type='lowpass';windF.frequency.value=420;wind=c.createGain();wind.gain.value=.12;n.connect(windF).connect(wind).connect(bg);n.start();
 // 매미와 풀벌레: 높은 소리를 떨게 해 두고 계절과 시간에 맞춰 크기만 바꾼다
 ins=c.createOscillator();ins.type='sawtooth';ins.frequency.value=4300;const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=4300;bp.Q.value=6;const tr=c.createGain();tr.gain.value=.5;const lfo=c.createOscillator();lfo.frequency.value=34;const lg=c.createGain();lg.gain.value=.5;lfo.connect(lg).connect(tr.gain);insG=c.createGain();insG.gain.value=0;ins.connect(bp).connect(tr).connect(insG).connect(bg);ins.start();lfo.start();SOUND_LFO=lfo;lv()}
let SOUND_LFO=null;
const env=(o,g,t,a,p,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);o.start(t);o.stop(t+a+d+.05)},
tone=(f0,f1,p,d,out,type='sine',dt=0,pan=0)=>{if(!c)return;const t=c.currentTime+dt,o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+d);let e=o.connect(g);if(pan&&c.createStereoPanner){const q=c.createStereoPanner();q.pan.value=pan;e=e.connect(q)}e.connect(out);env(o,g,t,.008,p,d)},
puff=(f,p,d)=>{if(!c)return;const t=c.currentTime,s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=noise;b.type='bandpass';b.frequency.value=f;b.Q.value=.9;s.connect(b).connect(g).connect(fx);g.gain.setValueAtTime(p,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.start(t,Math.random()*2);s.stop(t+d+.02)};
const bird=()=>{const pan=Math.random()*1.6-.8,b=2300+Math.random()*1700,n=2+Math.random()*4|0;for(let i=0;i<n;i++)tone(b*(1+Math.random()*.18),b*(.78+Math.random()*.5),.05+Math.random()*.05,.06+Math.random()*.07,bg,'sine',i*(.1+Math.random()*.05),pan)};
document.addEventListener('visibilitychange',()=>{if(c)document.hidden?c.suspend():S.on&&c.resume().catch(()=>{})});for(const e of['pointerdown','keydown'])addEventListener(e,()=>S.on&&start(),{capture:true,passive:true});
addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.disabled)tone(620,760,.05,.05,fx)},{capture:true});
return{S,get ready(){return!!c},get state(){return c?{state:c.state,bg:bg.gain.value,fx:fx.gain.value,ins:insG.gain.value,wind:wind.gain.value}:null},
set(k,v){S[k]=v;keep();if(S.on)start();lv()},
stamp(){[784,988,1175,1568].forEach((f,i)=>tone(f,f,.13,.35,fx,'triangle',i*.09))},good(){[660,880].forEach((f,i)=>tone(f,f,.1,.2,fx,'triangle',i*.08))},talk(){tone(420,520,.08,.08,fx,'triangle')},door(){puff(900,.5,.12);setTimeout(()=>puff(500,.6,.22),120)},jump(){tone(260,420,.05,.12,fx)},shutter(){puff(2600,.5,.05);setTimeout(()=>puff(1700,.4,.07),70)},
// 프레임마다: 걷는 빠르기, 계절, 시각, 바깥인지
step(dt,v,season,h,out){if(!c||!S.on||c.state!=='running')return;const t=c.currentTime,day=h>6.5&&h<18.6;wind.gain.setTargetAtTime(out?(.1+.05*Math.sin(t*.31)+.04*Math.sin(t*.83))*(season===3?1.7:1):.015,t,.6);windF.frequency.setTargetAtTime(season===3?620:380+130*Math.sin(t*.23),t,.8);
 const cic=out&&season===1&&day,cri=out&&!day&&(season===1||season===2);insG.gain.setTargetAtTime(cic?.035+.02*Math.sin(t*.5):cri?.018:0,t,.7);SOUND_LFO.frequency.setTargetAtTime(cri?17:34,t,.4);
 if(out&&day&&season!==3&&(birdT-=dt)<0){bird();birdT=(season===0?2.2:4)+Math.random()*5}
 if(v>.6){stepD+=v*dt;if(stepD>(v>4?1.15:.74)){stepD=0;puff(v>4?520:380+Math.random()*90,v>4?.5:.32,.09)}}else stepD=.5}}})();
