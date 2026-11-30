// 사이트 공통: 설정, 메뉴, 푸터, CSV 읽기, 이메일 표시, 숫자 카운트업
const CONFIG = {
  applyForm: 'https://docs.google.com/forms/d/e/1FAIpQLSd0-vsvnxuAIU7jFzEBNPNiaockHyRiGXLjJqKtejDSyqGwmQ/viewform',            // 구글 폼 주소를 여기에 넣으면 지원 버튼이 연결됩니다.
  privacyOfficer: '',       // 개인정보 보호책임자 (예: '이승엽 교수, 02-705-8638')
  profEmail: 'sylee [at] sogang.ac.kr',
  // 논문 목록에서 굵게 표시할 연구실 구성원 이름(영문). members.csv의 name_en도 자동으로 포함됩니다.
  labNames: ['Seung-Yop Lee','Lee, S.-Y.','S.-Y. Lee','Han-Bok Seo','Hanbok Seo','HB Seo','Soo-Young Lim','Soo-Youg Lim','Jin-Woo Cho','Tae Yoon Kim','Tae-Yoon Kim','Sang-Hyo Lee','Eun Ae Park'],
  // 구글 시트 ID: 구성원·소식·논문·특허·졸업생을 이 시트(탭 이름 members/news/papers/patents/alumni)에서 읽습니다. 비우거나 실패하면 data/*.csv를 씁니다.
  sheet: '1jPOGyawaImfKpOel-SnYBguKsK9FDZAm5Ri6pvQYU6o',
  data: {members:'data/members.csv', alumni:'data/alumni.csv', papers:'data/papers.csv', patents:'data/patents.csv', news:'data/news.csv'}
};
// 진행 중인 과제 키 → [이름, 링크]. members.csv의 projects 열에 키를 ;로 이어 적는다
const PROJECTS={lg:['LG전자 · 3축 제진 마운트','project-lg.html'],ats:['ATS · 콜로니 피킹 팁 · 비전 인식','project-ats.html'],midbar:['미드바르 · 식물 생장 비전 인식','project-midbar.html']};
const MENU = [['research.html','연구'],['research.html#equipment','장비'],['people.html','구성원'],['people.html#alumni','진로'],['pubs.html','논문·특허'],['index.html#news','소식']];

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// CSV에는 "아이디 [at] 도메인" 형태로 적어 두고, 화면에서만 주소로 조립합니다(스팸 수집 방지).
const mail = s => s ? s.replace(/\s*\[at\]\s*/, '@') : '';
const mailLink = s => s ? `<a href="mailto:${esc(mail(s))}">${esc(mail(s))}</a>` : '';

function parseCSV(text){
  const rows=[]; let row=[], f='', q=false;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(q){ if(c==='"'){ if(text[i+1]==='"'){f+='"';i++} else q=false } else f+=c }
    else if(c==='"') q=true;
    else if(c===','){ row.push(f); f='' }
    else if(c==='\n'||c==='\r'){ if(c==='\r'&&text[i+1]==='\n') i++; row.push(f); f=''; if(row.some(v=>v!=='')) rows.push(row); row=[] }
    else f+=c;
  }
  row.push(f); if(row.some(v=>v!=='')) rows.push(row);
  const [h,...body]=rows; return body.map(r=>Object.fromEntries(h.map((k,j)=>[k.trim(),(r[j]||'').trim()])));
}
// 구성원 영문 이름(name_en, 여러 표기는 ;로 구분)으로 그 사람의 논문 찾기. 띄어쓰기·하이픈·대소문자 무시
const authorKey = s => s.toLowerCase().replace(/[^a-z]/g,'');
const papersOf = (m, papers) => { const keys=(m.name_en||'').split(';').map(authorKey).filter(Boolean); return keys.length ? papers.filter(p=>(p.citation||'').split(/,\s*/).some(a=>keys.includes(authorKey(a)))) : [] };
const getText = url => fetch(url).then(r=>{ if(!r.ok) throw new Error(url); return r.text() });
// 시트가 비공개로 바뀌면 로그인 HTML이 오므로 '<'로 시작하면 CSV로 대체
const load = name => (CONFIG.sheet ? getText(`https://docs.google.com/spreadsheets/d/${CONFIG.sheet}/gviz/tq?tqx=out:csv&sheet=${name}`).then(t=>t.trimStart().startsWith('<')?null:t).catch(()=>null) : Promise.resolve(null))
  .then(t => t ?? getText(CONFIG.data[name])).then(parseCSV);

function countUp(el){
  const end=+el.dataset.n, suf=el.dataset.s||'';
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){ el.textContent=end+suf; return }
  const t0=performance.now();
  const step=now=>{ const p=Math.min((now-t0)/1200,1); el.textContent=Math.round(end*(1-Math.pow(1-p,3)))+suf; if(p<1) requestAnimationFrame(step) };
  requestAnimationFrame(step);
}
function watchCounts(root=document){
  const io=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ countUp(e.target); io.unobserve(e.target) } }),{threshold:.5});
  root.querySelectorAll('[data-n]').forEach(el=>{ el.textContent=el.dataset.n+(el.dataset.s||''); io.observe(el) });
}

// 메뉴와 푸터
(function(){
  const here=location.pathname.split('/').pop()||'index.html';
  const dark=!!document.querySelector('.hero,.page-hero');
  const nav=document.createElement('header'); nav.id='nav'; if(dark) nav.classList.add('dark');
  nav.innerHTML=`<div class="wrap"><a class="logo" href="index.html"><img src="assets/logo.svg" alt="">BPDL<span>서강대 기계공학과 이승엽 교수 연구실</span></a>
    <nav aria-label="주요 메뉴">${MENU.map(([h,t])=>`<a href="${h}"${h===here?' class="on"':''}>${t}</a>`).join('')}</nav>
    <a class="apply" href="join.html">지원하기</a></div>`;
  document.body.prepend(nav);
  const cue=document.querySelector('.scroll-cue');
  const onScroll=()=>{ nav.classList.toggle('solid', scrollY>40 || !dark); if(cue) cue.classList.toggle('hide', scrollY>60) };
  addEventListener('scroll',onScroll,{passive:true}); onScroll();

  const ft=document.createElement('footer');
  ft.innerHTML=`<div class="wrap"><b>Biomimetics &amp; Physical AI Device Lab (BPDL)</b><br>
    서강대학교 기계공학과 · 04107 서울특별시 마포구 백범로 35<br>
    교수실 리치과학관 R615 (02-705-8638) · 연구실 아담샬관 AS407 (02-706-8280) · 실험실 포스코프란치스코관 F204 · ${mailLink(CONFIG.profEmail)}<br>
    <a href="https://map.naver.com/p/search/%EC%84%9C%EA%B0%95%EB%8C%80%ED%95%99%EA%B5%90%20%EB%A6%AC%EC%B9%98%EA%B3%BC%ED%95%99%EA%B4%80">오시는 길(네이버 지도)</a> · <a href="join.html#privacy">개인정보 처리방침</a> · <a href="https://me.sogang.ac.kr/ko/faculty/12">기계공학과 교수 소개</a></div>`;
  document.body.append(ft);
  document.querySelectorAll('[data-mail]').forEach(el=>el.innerHTML=mailLink(el.dataset.mail==='prof'?CONFIG.profEmail:el.dataset.mail));
})();
