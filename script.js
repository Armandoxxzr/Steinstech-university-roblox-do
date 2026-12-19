/* Steinstech University – slide-down menu, search and TH/EN switch.
   Menu and page text lives in the arrays at the top: each text is [Thai, English]. */
{
const I={
  down:'<path d="m6 9 6 6 6-6"/>',
  arrow:'<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  landmark:'<path d="M3 22h18"/><path d="M6 18v-7"/><path d="M10 18v-7"/><path d="M14 18v-7"/><path d="M18 18v-7"/><path d="M12 2 20 7H4z"/>',
  cap:'<path d="M21.4 10.9a1 1 0 0 0 0-1.8L12.8 5.2a2 2 0 0 0-1.6 0L2.6 9.1a1 1 0 0 0 0 1.8l8.6 3.9a2 2 0 0 0 1.6 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>',
  book:'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
  flask:'<path d="M14 2v6a2 2 0 0 0 .25.96l5.5 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.75-2.96l5.5-10.08A2 2 0 0 0 10 8V2"/><path d="M6.5 15h11"/><path d="M8.5 2h7"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  heart:'<path d="M19 14c1.5-1.46 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  news:'<path d="M15 18h-5"/><path d="M18 14h-8"/><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"/><rect width="8" height="4" x="10" y="6" rx="1"/>',
  pin:'<path d="M20 10c0 5-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  user:'<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>'
};
const svg=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const ATOM='<svg class="atom" viewBox="0 0 200 200" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3"><ellipse cx="100" cy="100" rx="90" ry="34"/><ellipse cx="100" cy="100" rx="90" ry="34" transform="rotate(60 100 100)"/><ellipse cx="100" cy="100" rx="90" ry="34" transform="rotate(-60 100 100)"/></g><g fill="currentColor"><circle cx="100" cy="100" r="8"/><circle cx="190" cy="100" r="7"/><circle cx="55" cy="177.9" r="6"/><circle cx="55" cy="22.1" r="6"/></g></svg>';

/* ---- content: every text is [Thai, English]. Edit here. ---- */
const NAV=[
 {id:'about',icon:'landmark',label:['เกี่ยวกับมหาวิทยาลัย','About'],
  intro:['ประวัติ วิสัยทัศน์ และผู้คนที่ขับเคลื่อนมหาวิทยาลัยแห่งวิทยาศาสตร์และเทคโนโลยี','The history, vision and people behind a university of science and technology.'],
  more:['รู้จักมหาวิทยาลัย','Get to know us'],
  cols:[{h:['ข้อมูลมหาวิทยาลัย','The university'],items:[['ประวัติความเป็นมา','History'],['ปรัชญา ปณิธาน และวิสัยทัศน์','Philosophy, mission and vision'],['สัญลักษณ์และอัตลักษณ์','Symbols and identity'],['แผนยุทธศาสตร์','Strategic plan']]},
        {h:['การบริหาร','Administration'],items:[['สภามหาวิทยาลัย','University Council'],['อธิการบดีและผู้บริหาร','President and executives'],['โครงสร้างองค์กร','Organizational structure'],['รายงานประจำปี','Annual reports']]},
        {h:['วิทยาเขต','Campus'],items:[['แผนที่วิทยาเขต','Campus map'],['การเดินทาง','Getting here'],['ติดต่อมหาวิทยาลัย','Contact us'],['ร่วมงานกับเรา','Careers']]}],
  feat:{k:['เยี่ยมชมออนไลน์','Visit online'],t:['ทัวร์วิทยาเขตแบบ 360°','360° campus tour'],d:['เดินชมอาคารเรียน ห้องสมุด และหอพักได้จากทุกที่','Walk through classrooms, the library and residence halls from anywhere.'],b:['เริ่มทัวร์','Start the tour']}},
 {id:'edu',icon:'cap',label:['การศึกษา','Academics'],
  intro:['หลักสูตรตั้งแต่ปริญญาตรีถึงปริญญาเอก ที่เชื่อมความรู้เข้ากับโลกการทำงานจริง','Programs from bachelor’s to doctoral level that connect knowledge with real work.'],
  more:['สำรวจหลักสูตรทั้งหมด','Explore all programs'],
  cols:[{h:['หลักสูตร','Programs'],items:[['ปริญญาตรี','Bachelor’s degrees'],['ปริญญาโท','Master’s degrees'],['ปริญญาเอก','Doctoral degrees'],['หลักสูตรนานาชาติ','International programs'],['หลักสูตรระยะสั้น','Short courses']]},
        {h:['คณะและวิทยาลัย','Faculties and colleges'],items:[['คณะวิทยาศาสตร์','Faculty of Science'],['คณะวิศวกรรมศาสตร์','Faculty of Engineering'],['คณะเทคโนโลยีสารสนเทศ','Faculty of Information Technology'],['คณะบริหารธุรกิจ','Faculty of Business Administration'],['คณะศิลปศาสตร์','Faculty of Liberal Arts']]},
        {h:['รับสมัคร','Admissions'],items:[['ปฏิทินการรับสมัคร','Admissions calendar'],['รอบการคัดเลือก TCAS','TCAS selection rounds'],['ทุนการศึกษา','Scholarships'],['ค่าธรรมเนียมการศึกษา','Tuition and fees']]}],
  feat:{k:['ปีการศึกษา 2570','Academic year 2027'],t:['เปิดรับสมัครนักศึกษาใหม่','Applications now open'],d:['รอบ Portfolio เปิดรับถึง 5 ก.พ. 2570','Portfolio round open until 5 Feb 2027'],b:['สมัครเรียน','Apply now']}},
 {id:'research',icon:'flask',label:['วิจัยและนวัตกรรม','Research & Innovation'],
  intro:['จากห้องปฏิบัติการสู่การใช้งานจริง งานวิจัยที่ตอบโจทย์สังคมและอุตสาหกรรม','From the lab to real use: research that answers the needs of society and industry.'],
  more:['ดูงานวิจัยทั้งหมด','See all research'],
  cols:[{h:['การวิจัย','Research'],items:[['ศูนย์และสถาบันวิจัย','Research centers and institutes'],['ผลงานวิจัย','Research outputs'],['ฐานข้อมูลนักวิจัย','Researcher directory'],['ทุนวิจัย','Research funding']]},
        {h:['นวัตกรรม','Innovation'],items:[['อุทยานวิทยาศาสตร์','Science park'],['ทรัพย์สินทางปัญญา','Intellectual property'],['บ่มเพาะสตาร์ทอัพ','Startup incubator'],['ความร่วมมือกับภาคอุตสาหกรรม','Industry partnerships']]},
        {h:['เผยแพร่','Publications'],items:[['วารสารวิชาการ','Academic journals'],['การประชุมวิชาการ','Conferences'],['คลังความรู้','Knowledge repository']]}],
  feat:{k:['ทุนวิจัย','Research funding'],t:['เปิดรับข้อเสนอโครงการวิจัย ปี 2570','Call for research proposals 2027'],d:['สำหรับอาจารย์และนักวิจัยทุกคณะ','Open to lecturers and researchers in every faculty.'],b:['ดูรายละเอียด','See details']}},
 {id:'life',icon:'users',label:['ชีวิตนักศึกษา','Student Life'],
  intro:['หอพัก ชมรม กีฬา และบริการที่ทำให้ชีวิตในมหาวิทยาลัยเต็มไปด้วยประสบการณ์','Housing, clubs, sport and services that make university life full of experience.'],
  more:['ชีวิตในรั้วมหาวิทยาลัย','Life on campus'],
  cols:[{h:['ชีวิตในวิทยาเขต','On campus'],items:[['หอพักนักศึกษา','Student housing'],['ชมรมและองค์การนักศึกษา','Clubs and student organizations'],['กีฬาและสันทนาการ','Sports and recreation'],['ศิลปะและวัฒนธรรม','Arts and culture']]},
        {h:['บริการนักศึกษา','Student services'],items:[['ห้องสมุด','Library'],['ศูนย์สุขภาพ','Health center'],['บริการให้คำปรึกษา','Counseling'],['ศูนย์อาชีพและฝึกงาน','Careers and internships']]},
        {h:['ปฏิทิน','Calendar'],items:[['ปฏิทินการศึกษา','Academic calendar'],['กิจกรรมนักศึกษาใหม่','New student orientation'],['งานรับปริญญา','Graduation']]}],
  feat:{k:['ชมรม','Clubs'],t:['ค้นหาชมรมที่ใช่สำหรับคุณ','Find the right club for you'],d:['วิชาการ กีฬา ดนตรี และจิตอาสา','Academic, sport, music and volunteer clubs.'],b:['ดูชมรมทั้งหมด','See all clubs']}},
 {id:'service',icon:'heart',label:['บริการสังคม','Community'],
  intro:['แบ่งปันความรู้และเทคโนโลยีเพื่อชุมชน ภาคธุรกิจ และสังคมที่ยั่งยืน','Sharing knowledge and technology with communities, business and a sustainable society.'],
  more:['บริการวิชาการทั้งหมด','All academic services'],
  cols:[{h:['บริการวิชาการ','Academic services'],items:[['อบรมและสัมมนา','Training and seminars'],['ที่ปรึกษาด้านเทคโนโลยี','Technology consulting'],['ห้องปฏิบัติการทดสอบ','Testing laboratories']]},
        {h:['ชุมชนและความยั่งยืน','Community and sustainability'],items:[['โครงการพัฒนาชุมชน','Community development'],['มหาวิทยาลัยสีเขียว','Green university'],['กิจกรรมจิตอาสา','Volunteering']]},
        {h:['เครือข่าย','Network'],items:[['สมาคมศิษย์เก่า','Alumni association'],['บริจาคและมูลนิธิ','Giving and foundation'],['ความร่วมมือต่างประเทศ','International partnerships']]}],
  feat:{k:['หลักสูตรระยะสั้น','Short courses'],t:['อบรมทักษะดิจิทัลสำหรับบุคคลทั่วไป','Digital skills training for everyone'],d:['เรียนวันเสาร์ ทั้งในห้องเรียนและออนไลน์','Saturday classes, in person and online.'],b:['ลงทะเบียนอบรม','Register']}},
 {id:'news',icon:'news',label:['ข่าวสารและกิจกรรม','News & Events'],
  intro:['ติดตามข่าว ประกาศ และกิจกรรมล่าสุดของมหาวิทยาลัย','The latest news, announcements and events from the university.'],
  more:['ข่าวทั้งหมด','All news'],
  cols:[{h:['ข่าว','News'],items:[['ข่าวประชาสัมพันธ์','Press releases'],['ข่าวรับสมัคร','Admissions news'],['ข่าววิจัย','Research news'],['ประกาศมหาวิทยาลัย','University announcements']]},
        {h:['กิจกรรม','Events'],items:[['ปฏิทินกิจกรรม','Events calendar'],['สัมมนาและเวิร์กช็อป','Seminars and workshops'],['Open House','Open House']]},
        {h:['สื่อ','Media'],items:[['คลังภาพ','Photo gallery'],['วิดีโอ','Videos'],['จดหมายข่าว','Newsletter']]}],
  feat:{k:['16 ม.ค. 2570','16 Jan 2027'],t:['Steinstech Open House 2570','Steinstech Open House 2027'],d:['ชมคณะ ห้องแล็บ และพูดคุยกับรุ่นพี่','Visit the faculties and labs, and talk with current students.'],b:['ลงทะเบียนเข้าร่วม','Register to attend']}},
 {id:'portal',icon:'user',label:['พอร์ทัลนักศึกษา','Student Portal'],
  intro:['ระบบออนไลน์สำหรับนักศึกษา เข้าถึงได้ด้วยบัญชีมหาวิทยาลัยบัญชีเดียว','Online systems for students, all with one university account.'],
  more:['คู่มือการใช้งาน','User guide'],
  cols:[{h:['งานทะเบียน','Registration'],items:[['ลงทะเบียนเรียน','Course registration'],['ตารางเรียนและตารางสอบ','Class and exam timetables'],['ผลการเรียน','Grades'],['ชำระค่าธรรมเนียม','Pay fees']]},
        {h:['บริการออนไลน์','Online services'],items:[['อีเมลมหาวิทยาลัย','University email'],['ระบบ e-Learning','e-Learning'],['Wi-Fi และ VPN','Wi-Fi and VPN'],['ขอเอกสารทางการศึกษา','Request academic documents']]},
        {h:['ช่วยเหลือ','Help'],items:[['ลืมรหัสผ่าน','Forgot password'],['แจ้งปัญหาการใช้งาน','Report a problem'],['สำหรับบุคลากร','For staff']]}],
  feat:{k:['บัญชีเดียว ใช้ได้ทุกระบบ','One account for every system'],t:['เข้าสู่พอร์ทัลนักศึกษา','Sign in to the Student Portal'],d:['ใช้รหัสนักศึกษาและรหัสผ่านของมหาวิทยาลัย','Use your student ID and university password.'],b:['เข้าสู่ระบบ','Sign in']}}
];
const QUICK=[['cap',['หลักสูตร','Programs'],'edu'],['book',['ห้องสมุด','Library'],'life'],['flask',['งานวิจัย','Research'],'research'],
 ['users',['ชีวิตนักศึกษา','Student life'],'life'],['news',['ข่าวสาร','News'],'news'],['pin',['แผนที่วิทยาเขต','Campus map'],'about']];
const NEWS=[
 {d:['15 ธ.ค. 2569','15 Dec 2026'],c:['รับสมัคร','Admissions'],t:['เปิดรับสมัครนักศึกษาใหม่ ปีการศึกษา 2570 รอบ Portfolio','Applications open for academic year 2027: Portfolio round']},
 {d:['12 ธ.ค. 2569','12 Dec 2026'],c:['วิจัย','Research'],t:['เปิดรับข้อเสนอโครงการวิจัยประจำปี 2570 สำหรับอาจารย์และนักวิจัย','Call for 2027 research proposals from lecturers and researchers']},
 {d:['10 ธ.ค. 2569','10 Dec 2026'],c:['ชีวิตนักศึกษา','Student life'],t:['ห้องสมุดเปิดให้บริการ 24 ชั่วโมง ช่วงสอบปลายภาค','Library open 24 hours during final exams']},
 {d:['5 ธ.ค. 2569','5 Dec 2026'],c:['บริการสังคม','Community'],t:['ขอเชิญร่วมโครงการจิตอาสาพัฒนาชุมชนรอบมหาวิทยาลัย','Join our volunteer project for the communities around campus']}];
const EVENTS=[
 {d:'16',m:['ม.ค. 2570','Jan 2027'],t:['Steinstech Open House 2570','Steinstech Open House 2027'],p:['อาคารเรียนรวม','Central lecture building']},
 {d:'22',m:['ม.ค. 2570','Jan 2027'],t:['สัมมนา AI กับการเรียนรู้ในศตวรรษที่ 21','Seminar: AI and learning in the 21st century'],p:['หอประชุมใหญ่','Main auditorium']},
 {d:'5',m:['ก.พ. 2570','Feb 2027'],t:['วันสุดท้ายของการรับสมัครรอบ Portfolio','Portfolio round applications close'],p:['ออนไลน์','Online']}];
const FAC=[['คณะวิทยาศาสตร์','Faculty of Science'],['คณะวิศวกรรมศาสตร์','Faculty of Engineering'],['คณะเทคโนโลยีสารสนเทศ','Faculty of Information Technology'],
 ['คณะบริหารธุรกิจ','Faculty of Business Administration'],['คณะศิลปศาสตร์','Faculty of Liberal Arts'],['บัณฑิตวิทยาลัย','Graduate School']];
const POP=[['ทุนการศึกษา','Scholarships'],['ปฏิทินการศึกษา','Academic calendar'],['ลงทะเบียนเรียน','Course registration'],['หอพักนักศึกษา','Student housing'],['ห้องสมุด','Library'],['Open House','Open House']];

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const hd=$('#hd'), sheet=$('#sheet'), scrim=$('#scrim'), tabs=$('#tabs'), q=$('#q'), res=$('#res');
let lang='th';
const t=x=>x[lang==='en'?1:0];

/* ---- render ---- */
const panel=n=>`<div class="panel" id="p-${n.id}" role="region" aria-labelledby="t-${n.id}"><div class="pin">
  <div class="intro"><h2>${t(n.label)}</h2><p>${t(n.intro)}</p><a class="more" href="#">${t(n.more)}${svg('arrow')}</a></div>
  <div class="cols">${n.cols.map((c,ci)=>`<section><h3>${t(c.h)}</h3><ul>${c.items.map((x,ii)=>`<li><a href="#" data-k="${ci}-${ii}">${t(x)}${svg('arrow')}</a></li>`).join('')}</ul></section>`).join('')}</div>
  <aside class="feat">${ATOM}<span class="fi">${svg(n.icon)}</span><p class="k">${t(n.feat.k)}</p><h3>${t(n.feat.t)}</h3><p>${t(n.feat.d)}</p><a class="btn" href="#">${t(n.feat.b)}${svg('arrow')}</a></aside>
</div></div>`;
const ro=new ResizeObserver(()=>{if(cur)sheet.style.height=pane(cur).offsetHeight+'px'});
function render(){
  tabs.innerHTML=NAV.map(n=>`<li><button class="tab" id="t-${n.id}" type="button" data-id="${n.id}" aria-expanded="false" aria-controls="p-${n.id}">${t(n.label)}${svg('down','chev')}</button>${panel(n)}</li>`).join('');
  $('#quick').innerHTML=QUICK.map(([i,x,id])=>`<button type="button" data-open="${id}"><span class="qi">${svg(i)}</span>${t(x)}</button>`).join('');
  $('#nl').innerHTML=NEWS.map(n=>`<li><a href="#"><span class="meta"><span class="cat">${t(n.c)}</span><span>${t(n.d)}</span></span><span class="t">${t(n.t)}</span></a></li>`).join('');
  $('#el').innerHTML=EVENTS.map(e=>`<li><a href="#"><span class="d">${e.d}<small>${t(e.m)}</small></span><span><span class="t">${t(e.t)}</span><span class="p">${t(e.p)}</span></span></a></li>`).join('');
  const other=lang==='en'?'th':'en';
  $('#fl').innerHTML=FAC.map(f=>`<li><a href="#"><span><b>${t(f)}</b><small lang="${other}">${f[lang==='en'?0:1]}</small></span>${svg('arrow')}</a></li>`).join('');
  $('#fcols').innerHTML=NAV.slice(0,4).map(n=>`<div><h3>${t(n.label)}</h3><ul>${n.cols[0].items.slice(0,4).map(x=>`<li><a href="#">${t(x)}</a></li>`).join('')}</ul></div>`).join('');
  ro.disconnect(); $$('.panel').forEach(p=>ro.observe(p));
}
/* fixed text in the HTML carries its English in data-en, data-en-label and data-en-ph */
function texts(){
  const en=lang==='en';
  $$('[data-en]').forEach(e=>{if(e.dataset.th==null)e.dataset.th=e.textContent;e.textContent=en?e.dataset.en:e.dataset.th});
  $$('[data-en-label]').forEach(e=>{if(e.dataset.thLabel==null)e.dataset.thLabel=e.getAttribute('aria-label');e.setAttribute('aria-label',en?e.dataset.enLabel:e.dataset.thLabel)});
  $$('[data-en-ph]').forEach(e=>{if(e.dataset.thPh==null)e.dataset.thPh=e.placeholder;e.placeholder=en?e.dataset.enPh:e.dataset.thPh});
  $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===lang)));
}

/* ---- open / close ---- */
let cur=null, pinned=false, tOpen=0, tClose=0;
const fine=matchMedia('(hover:hover) and (pointer:fine)');
const btnOf=id=>$(`[aria-controls="p-${id}"]`);
const pane=id=>document.getElementById('p-'+id);
const firstIn=id=>pane(id)?.querySelector('a,input');

function open(id,pin){
  clearTimeout(tOpen);clearTimeout(tClose);
  const p=pane(id); if(!p)return;
  $$('.panel.on').forEach(x=>x!==p&&x.classList.remove('on'));
  $$('[aria-controls^="p-"][aria-expanded=true]').forEach(b=>b.setAttribute('aria-expanded','false'));
  const b=btnOf(id); b.setAttribute('aria-expanded','true');
  p.classList.add('on'); hd.classList.add('open'); scrim.classList.add('on');
  cur=id; pinned=pin;
  sheet.style.height=p.offsetHeight+'px';
  if(b.classList.contains('tab')&&hd.classList.contains('two')){
    const r=b.getBoundingClientRect(), w=tabs.getBoundingClientRect();
    if(r.left<w.left||r.right>w.right) tabs.scrollBy({left:r.left-w.left-(w.width-r.width)/2,behavior:'smooth'});
  }
}
function close(back){
  clearTimeout(tOpen);clearTimeout(tClose);
  if(!cur)return;
  const b=btnOf(cur); b?.setAttribute('aria-expanded','false');
  hd.classList.remove('open'); scrim.classList.remove('on'); sheet.style.height='0px';
  if(back) b?.focus();
  cur=null; pinned=false;
}

tabs.addEventListener('click',e=>{
  const b=e.target.closest('.tab'); if(!b)return;
  const id=b.dataset.id;
  (cur===id&&pinned)?close():open(id,true);
});
tabs.addEventListener('mouseover',e=>{
  const b=e.target.closest('.tab'); if(!b||!fine.matches||cur==='search')return;
  clearTimeout(tClose);clearTimeout(tOpen);
  if(cur) open(b.dataset.id,pinned); else tOpen=setTimeout(()=>open(b.dataset.id,false),120);
});
tabs.addEventListener('mouseout',e=>{if(e.target.closest('.tab'))clearTimeout(tOpen)});
hd.addEventListener('mouseleave',()=>{clearTimeout(tOpen);if(cur&&!pinned)tClose=setTimeout(close,260)});
hd.addEventListener('mouseenter',()=>clearTimeout(tClose));
hd.addEventListener('focusout',e=>{if(cur&&e.relatedTarget&&!hd.contains(e.relatedTarget))close()});
scrim.addEventListener('click',()=>close());
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&cur){e.preventDefault();close(true)}});

tabs.addEventListener('keydown',e=>{
  const b=e.target.closest('.tab'); if(!b)return;
  const all=$$('.tab'), i=all.indexOf(b); let j=null;
  if(e.key==='ArrowRight')j=(i+1)%all.length;
  else if(e.key==='ArrowLeft')j=(i-1+all.length)%all.length;
  else if(e.key==='Home')j=0;
  else if(e.key==='End')j=all.length-1;
  else if(e.key==='ArrowDown'){e.preventDefault();open(b.dataset.id,true);firstIn(b.dataset.id)?.focus();return}
  if(j===null)return;
  e.preventDefault(); all[j].focus({preventScroll:true});
  if(cur) open(all[j].dataset.id,true);
});

/* ---- search: matches Thai and English, shows the current language ---- */
const ALL=NAV.flatMap(n=>n.cols.flatMap((c,ci)=>c.items.map((x,ii)=>({x,id:n.id,k:ci+'-'+ii,lab:n.label,h:c.h,all:[...x,...n.label,...c.h].join(' ').toLowerCase()}))));
function search(){
  const v=q.value.trim().toLowerCase();
  if(!v){res.innerHTML=`<p class="sub">${t(['คำค้นยอดนิยม','Popular searches'])}</p><div class="chips">${POP.map(p=>`<button type="button" class="chip">${t(p)}</button>`).join('')}</div>`;return}
  const hit=ALL.filter(a=>a.all.includes(v)).slice(0,8);
  if(hit.length){
    const n=hit.length, head=lang==='en'?`${n} result${n>1?'s':''}`:`พบ ${n} รายการ`;
    res.innerHTML=`<p class="sub">${head}</p><ul class="hits">${hit.map(a=>`<li><a href="#" data-go="${a.id}" data-k="${a.k}"><span>${t(a.x)}</span><small>${t(a.lab)} › ${t(a.h)}</small></a></li>`).join('')}</ul>`;return}
  const s=q.value.trim();
  res.innerHTML='<p class="none"></p>';
  res.firstChild.textContent=lang==='en'?`No results for “${s}”. Try a shorter word.`:`ไม่พบผลลัพธ์สำหรับ “${s}” ลองใช้คำที่สั้นลง`;
}
q.addEventListener('input',search);
$('#sf').addEventListener('submit',e=>{e.preventDefault();res.querySelector('[data-go]')?.click()});
$('#sbtn').addEventListener('click',()=>{if(cur==='search')return close();open('search',true);q.focus({preventScroll:true})});

/* ---- every other click ---- */
document.addEventListener('click',e=>{
  const lb=e.target.closest('.lang button');
  if(lb){setLang(lb.dataset.lang);return}
  const g=e.target.closest('[data-go]');
  if(g){e.preventDefault();open(g.dataset.go,true);
    const l=$(`#p-${g.dataset.go} .cols [data-k="${g.dataset.k}"]`);
    if(l){l.focus({preventScroll:true});l.classList.add('flash');setTimeout(()=>l.classList.remove('flash'),1600)}
    return}
  const o=e.target.closest('[data-open]');
  if(o){e.preventDefault();open(o.dataset.open,true);btnOf(o.dataset.open).focus({preventScroll:true});return}
  const c=e.target.closest('.chip');
  if(c){q.value=c.textContent;search();q.focus();return}
  const a=e.target.closest('a[href="#"]');
  if(a){e.preventDefault();if(cur&&hd.contains(a))close()}
});

/* ---- fit tabs on one row, else move them to a scrolling second row ---- */
function fit(){
  hd.classList.remove('two');
  hd.classList.toggle('two',tabs.scrollWidth>tabs.clientWidth+2);
  document.documentElement.style.setProperty('--hh',hd.offsetHeight+'px');
  if(cur) sheet.style.height=pane(cur).offsetHeight+'px';
}

/* ---- language ---- */
function setLang(l){
  close(); lang=l==='en'?'en':'th';
  document.documentElement.lang=lang;
  try{localStorage.setItem('steinstech-lang',lang)}catch(e){}
  render(); texts(); search(); fit();
}
let saved='th';
try{saved=localStorage.getItem('steinstech-lang')||'th'}catch(e){}
setLang(saved);
addEventListener('resize',fit);
document.fonts?.ready.then(fit);
}
