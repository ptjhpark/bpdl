// 첫 화면 배경: 우리 연구 장면 4개를 10초씩 교차 재생합니다.
// 사진·영상이 생기면 해당 장면을 <video>로 바꾸면 됩니다.
(function(){
  const cv=document.getElementById('scene'); if(!cv) return;
  const ctx=cv.getContext('2d');
  const capT=document.getElementById('capT'), capS=document.getElementById('capS');
  const REDUCE=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DUR=10, FADE=1.2, TAU=Math.PI*2;
  const W=a=>`rgba(255,255,255,${a})`, RED='#ff4d6d';
  let w=0,h=0,box=null,start=performance.now(),last=-1;

  function fit(){
    const d=Math.min(devicePixelRatio||1,2); w=cv.clientWidth; h=cv.clientHeight;
    cv.width=w*d; cv.height=h*d; ctx.setTransform(d,0,0,d,0,0);
    const narrow=w<860;
    // 좁은 화면에서는 글 아래쪽 빈 공간(약 240px)에 그림을 그림
    const rx=narrow?0:w*0.46, rw=narrow?w:w*0.54, rh=narrow?240:h*0.9, ry=narrow?h-300:h*0.08;
    const s=Math.min(rw/400,rh/300)*0.92;
    box={x:rx+(rw-400*s)/2, y:ry+(rh-300*s)/2, s, alpha:1};
  }

  // 도구
  const line=(x1,y1,x2,y2,c=W(.6),lw=1.5)=>{ctx.strokeStyle=c;ctx.lineWidth=lw;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()};
  function spring(x1,y1,x2,y2,n=7,amp=8,c=W(.75)){
    const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,px=-uy,py=ux;
    ctx.strokeStyle=c;ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(x1,y1);
    const a=L*0.15,b=L*0.85;ctx.lineTo(x1+ux*a,y1+uy*a);
    for(let i=1;i<=n*2;i++){const t=a+(b-a)*i/(n*2),s=(i%2?1:-1)*amp*(i===n*2?0:1);ctx.lineTo(x1+ux*t+px*s,y1+uy*t+py*s)}
    ctx.lineTo(x2,y2);ctx.stroke();
  }
  const text=(s,x,y,c=W(.7),size=11,al='center')=>{ctx.fillStyle=c;ctx.font=`500 ${size}px Pretendard,sans-serif`;ctx.textAlign=al;ctx.fillText(s,x,y)};
  // 기호(m, k, θ 등)는 수식처럼 기울임 세리프로
  const sym=(s,x,y,c=W(.85),size=14,al='center')=>{ctx.fillStyle=c;ctx.font=`italic 500 ${size}px 'Times New Roman',serif`;ctx.textAlign=al;ctx.fillText(s,x,y)};
  function trace(x,y,wd,ht,fns,t,label){ // 최근 3초 파형
    ctx.strokeStyle=W(.15);ctx.lineWidth=1;ctx.strokeRect(x,y,wd,ht);
    fns.forEach(([f,c])=>{ctx.strokeStyle=c;ctx.lineWidth=1.4;ctx.beginPath();
      for(let i=0;i<=wd;i+=2){const tt=t-3+3*i/wd,v=f(tt);i?ctx.lineTo(x+i,y+ht/2-v*ht*0.42):ctx.moveTo(x+i,y+ht/2-v*ht*0.42)}ctx.stroke()});
    if(label) text(label,x,y-6,W(.55),10,'left');
  }

  const SCENES=[
   {t:'준영강성(QZS) 제진 마운트', s:'양강성 kᵥ와 음강성 kₕ를 조합해 평형점의 동강성을 0에 가깝게 → 전달률 감소', draw(t){
     const f=1.4, fl=Math.sin(TAU*f*t), out=0.08*Math.sin(TAU*f*t-0.6);
     const gy=250+9*fl, py=118+9*out;
     ctx.strokeStyle=W(.35);ctx.lineWidth=1;for(let x=40;x<360;x+=12) line(x,gy+4,x-8,gy+14,W(.25),1);
     line(40,gy,360,gy,W(.7),2);
     line(80,gy,80,170+9*fl,W(.6),2); line(320,gy,320,170+9*fl,W(.6),2);
     const jx=200,jy=py+52;
     spring(200,gy,jx,jy,7,9);
     spring(80,165+9*fl,jx,jy,5,6,RED); spring(320,165+9*fl,jx,jy,5,6,RED);
     ctx.fillStyle='rgba(255,255,255,.08)';ctx.strokeStyle=W(.8);ctx.lineWidth=1.6;ctx.fillRect(140,py,120,50);ctx.strokeRect(140,py,120,50);
     sym('m',200,py+31,W(.9),18);
     sym('x(t)',266,py+12,RED,13,'left');
     sym('y(t)',360,gy+30,W(.7),13,'right');
     sym('kᵥ',214,gy-30,W(.8),13,'left'); sym('kₕ',112,142,RED,13); sym('kₕ',300,142,RED,13);
     trace(270,22,110,46,[[x=>Math.sin(TAU*f*x),W(.45)],[x=>0.08*Math.sin(TAU*f*x-0.6),RED]],t,'y(t) / x(t)');
   }},
   {t:'비틀림 진동 제진', s:'비틀림 강성 kₜ·감쇠 cₜ 설계로 θ₂ 진폭을 줄이고, 토크 시험으로 검증합니다', draw(t){
     const y=160, base=TAU*0.35*t, thA=base+0.9*Math.sin(TAU*1.1*t), thB=base+0.1*Math.sin(TAU*1.1*t-0.8);
     ctx.fillStyle='rgba(255,255,255,.06)';ctx.strokeStyle=W(.6);ctx.lineWidth=1.5;ctx.fillRect(20,y-28,46,56);ctx.strokeRect(20,y-28,46,56);
     text('모터',43,y+44,W(.55),11);
     line(66,y,370,y,W(.7),5);
     [[150,thA,W(.8),'J₁, θ₁'],[290,thB,RED,'J₂, θ₂']].forEach(([x,th,c,lb])=>{
       ctx.strokeStyle=c;ctx.lineWidth=1.8;ctx.beginPath();ctx.ellipse(x,y,16,64,0,0,TAU);ctx.stroke();
       for(let k=0;k<4;k++){const a=th+k*TAU/4,s=Math.sin(a);if(s<0)continue;const px=x+16*s*0.9,py=y-64*Math.cos(a);
         ctx.fillStyle=c;ctx.beginPath();ctx.arc(px,py,3.2,0,TAU);ctx.fill()}
       sym(lb,x,y-76,c===RED?RED:W(.75),13);
     });
     // 감쇠기(대시포트) 기호
     line(290,y+64,290,y+92,W(.55),1.5); line(280,y+92,300,y+92,W(.55),1.5);
     line(276,y+84,276,y+104,W(.55),1.5); line(304,y+84,304,y+104,W(.55),1.5); line(276,y+104,304,y+104,W(.55),1.5);
     line(290,y+104,290,y+112,W(.55),1.5); line(270,y+112,310,y+112,W(.55),1.5); sym('cₜ',306,y+94,W(.7),12,'left'); sym('kₜ',220,y-8,W(.7),12);
     trace(270,22,110,46,[[x=>Math.sin(TAU*1.1*x),W(.45)],[x=>0.11*Math.sin(TAU*1.1*x-0.8),RED]],t,'θ₁ / θ₂');
   }},
   {t:'충격 완충기', s:'스트로크 동안 반력 F를 일정하게 유지 → 같은 에너지를 흡수하면서 Fₘₐₓ를 최소화', draw(t){
     const S=46, top=40, contact=150;
     let yb, p=0, phase;
     if(t<1){phase=0;yb=top}
     else if(t<1.8){phase=1;const q=(t-1)/0.8;yb=top+(contact-top)*q*q}
     else if(t<3.4){phase=2;p=(t-1.8)/1.6;yb=contact+S*(1-(1-p)*(1-p))}
     else if(t<5){phase=3;p=1;yb=contact+S}
     else if(t<8){phase=4;const q=(t-5)/3,e=q*q*(3-2*q);yb=contact+S+(top-contact-S)*e}
     else {phase=5;yb=top}
     const comp=Math.max(0,yb-contact);
     ctx.fillStyle='rgba(255,255,255,.1)';ctx.strokeStyle=W(.85);ctx.lineWidth=1.6;ctx.fillRect(110,yb-40,80,40);ctx.strokeRect(110,yb-40,80,40);
     sym('m',150,yb-14,W(.9),18); if(phase===1) sym('v₀ ↓',198,yb-14,W(.7),12,'left');
     const by=contact+comp; // 완충기 윗면
     line(120,by,180,by,W(.8),2);
     ctx.strokeStyle=RED;ctx.lineWidth=1.6;ctx.strokeRect(118,by,64,250-by);
     for(let k=0;k<3;k++) line(124,by+8+k*((250-by-16)/2),176,by+8+k*((250-by-16)/2),'rgba(255,77,109,.5)',1);
     line(80,250,220,250,W(.7),2); for(let x=86;x<220;x+=12) line(x,254,x-8,264,W(.25),1);
     // 힘-시간 그래프
     const gx=240,gy=90,gw=140,gh=110; line(gx,gy+gh,gx+gw,gy+gh,W(.4),1); line(gx,gy,gx,gy+gh,W(.4),1);
     sym('F',gx-4,gy-6,W(.7),13,'left'); sym('t',gx+gw,gy+gh+16,W(.7),13,'right');     ctx.setLineDash([4,4]); ctx.strokeStyle=W(.3); ctx.beginPath();
     for(let i=0;i<=gw;i+=2){const q=i/gw,v=Math.sin(Math.PI*q);i?ctx.lineTo(gx+i,gy+gh-v*gh*0.95):ctx.moveTo(gx+i,gy+gh)} ctx.stroke(); ctx.setLineDash([]);
     text('선형 스프링',gx+gw/2,gy+6,W(.45),10);
     const prog=phase<2?0:phase===2?p:1;
     ctx.strokeStyle=RED;ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(gx,gy+gh);
     for(let i=0;i<=gw*prog;i+=2){const q=i/gw,v=Math.min(1,q/0.1)*(q>0.92?(1-q)/0.08:1)*0.62;ctx.lineTo(gx+i,gy+gh-v*gh)} ctx.stroke();
     if(prog>0.3) sym('F ≈ const',gx+gw/2,gy+gh-0.62*gh-8,RED,12);
   }},
   {t:'콜로니 인식과 피킹', s:'AI 비전으로 콜로니를 찾고, 고무막 팁으로 손상 없이 집어 옮깁니다', draw(t){
     const cols=[[140,232],[175,246],[205,226],[238,242],[262,228],[160,214],[226,212],[118,246]];
     const target=2;
     ctx.strokeStyle=W(.6);ctx.lineWidth=1.6;ctx.beginPath();ctx.ellipse(190,232,120,34,0,0,TAU);ctx.stroke();
     const picked=t>5.4&&t<9.4;
     cols.forEach(([x,y],i)=>{ if(i===target&&picked) return; ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.ellipse(x,y,6,3.2,0,0,TAU);ctx.fill() });
     cols.forEach(([x,y],i)=>{ const ti=0.3+i*0.25; if(t<ti||(i===target&&picked)) return;
       const c=i===target?RED:'rgba(255,77,109,.55)'; ctx.strokeStyle=c;ctx.lineWidth=1.2;ctx.strokeRect(x-11,y-8,22,16);
       if(i===target) text('colony 0.97',x,y-12,RED,9.5) });
     let tx=330,ty=60;
     const [cx,cy]=cols[target];
     if(t<2.6){tx=330;ty=60}
     else if(t<4){const q=(t-2.6)/1.4,e=q*q*(3-2*q);tx=330+(cx-330)*e;ty=60}
     else if(t<5){const q=(t-4)/1;tx=cx;ty=60+(cy-14-60)*q*q}
     else if(t<5.4){tx=cx;ty=cy-14}
     else if(t<6.6){const q=(t-5.4)/1.2,e=q*q*(3-2*q);tx=cx;ty=cy-14+(60-(cy-14))*e}
     else if(t<8.6){const q=(t-6.6)/2,e=q*q*(3-2*q);tx=cx+(330-cx)*e;ty=60}
     else {tx=330;ty=60}
     const press=t>=4.8&&t<5.6?Math.sin(Math.PI*Math.min(1,(t-4.8)/0.8)):0;
     line(tx,0,tx,ty-10,W(.75),4);
     ctx.fillStyle='rgba(255,255,255,.15)';ctx.strokeStyle=W(.8);ctx.lineWidth=1.4;ctx.fillRect(tx-9,ty-12,18,10);ctx.strokeRect(tx-9,ty-12,18,10);
     ctx.strokeStyle=RED;ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(tx,ty,9+5*press,5-3*press,0,0,Math.PI);ctx.stroke();
     if(picked){ctx.fillStyle=RED;ctx.beginPath();ctx.ellipse(tx,ty+5-2*press,6,3.2,0,0,TAU);ctx.fill()}
     text('고무막 팁',tx+16,ty-2,W(.6),10,'left');
     ctx.strokeStyle=W(.4);ctx.lineWidth=1;ctx.strokeRect(300,150,70,40); text('옮길 곳',335,174,W(.5),10);
   }}
  ];

  function frame(now){
    if(document.hidden){ requestAnimationFrame(frame); return }
    // rAF 시각이 start보다 살짝 이를 수 있어 0 아래로 내려가지 않게 함
    const T=REDUCE?2.6:Math.max(0,(now-start)/1000), i=Math.floor(T/DUR)%SCENES.length, t=T%DUR;
    if(i!==last && capT){ capT.textContent=SCENES[i].t; capS.textContent=SCENES[i].s; last=i }
    ctx.clearRect(0,0,w,h);
    const draw=(k,tt,a)=>{ ctx.save(); ctx.globalAlpha=a*box.alpha; ctx.translate(box.x,box.y); ctx.scale(box.s,box.s); SCENES[k].draw(tt); ctx.restore() };
    const fadeIn=Math.min(1,t/FADE), fadeOut=t>DUR-FADE?(DUR-t)/FADE:1;
    draw(i,t,REDUCE?1:Math.min(fadeIn,fadeOut));
    if(!REDUCE) requestAnimationFrame(frame);
  }
  fit(); addEventListener('resize',fit); requestAnimationFrame(frame);
})();
