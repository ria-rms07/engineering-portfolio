'use strict';
const projects=window.PROJECTS;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const grid=$('#project-grid'), dialog=$('#project-dialog'), imageDialog=$('#image-dialog'), resumeDialog=$('#resume-dialog');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
let lastTrigger=null, currentFilter='all', activeProject=null, galleryFigures=[], figureIndex=0, zoom=100;
const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text)node.textContent=text;return node};
const button=(text,cls,label)=>{const b=el('button',cls,text);b.type='button';if(label)b.setAttribute('aria-label',label);return b};
const tagList=list=>{const box=el('div','tags');list.forEach(t=>box.append(el('span','',t)));return box};
const linkButton=(text,href,cls='btn secondary')=>{const a=el('a',cls,text);a.href=href;return a};
const revealObserver=!reducedMotion&&'IntersectionObserver' in window?new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');revealObserver.unobserve(entry.target)}})},{threshold:.10}):null;
function observeReveal(items){if(!revealObserver)return;items.forEach((item,i)=>{item.style.setProperty('--reveal-delay',Math.min(i%3,2)*55+'ms');item.classList.add('reveal-on-scroll');revealObserver.observe(item)})}
function setFilter(filter){
 currentFilter=filter;$$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));render(filter)
}
function render(filter='all'){
 grid.replaceChildren();
 projects.filter(p=>filter==='all'||p.category===filter).forEach(p=>{
  const card=el('article','project');
  const thumb=el('div','project-thumb');
  if(p.thumb){const img=el('img');img.src='assets/'+p.thumb+'.png';img.alt=p.name+' project figure';img.loading='lazy';thumb.append(img)}
  else{const box=el('div','text-thumb');box.append(el('small','',p.id==='thread'?'THREAD LAB':'ATHLETICS PLATFORM'),el('strong','',p.id==='thread'?'Research, connected.':'Teams, connected.'),el('span','',p.id==='thread'?'React / TypeScript / GitHub Pages':'Python / MongoDB / data automation'));thumb.append(box)}
  const body=el('div','project-body');body.append(el('small','',p.label),el('h3','',p.name),el('p','',p.summary),tagList(p.tags));
  const link=el('a','project-link');link.href='#'+p.id;link.append(el('span','','View case study'),el('span','','\u2197'));link.addEventListener('click',()=>lastTrigger=link);
  body.append(link);card.append(thumb,body);grid.append(card)
 });observeReveal([...grid.children]);
}
function makeList(values){const ul=el('ul','case-list');values.forEach(v=>ul.append(el('li','',v)));return ul}
function buildGallery(p){
 const wrap=el('div','gallery-section');wrap.append(el('h3','','Schematics & build documentation'),el('p','case-note','Select any figure to zoom, pan, or navigate through the original report figures.'));
 if(!p.figures.length){wrap.append(el('p','case-note','This software case study does not require a circuit schematic.'));return wrap}
 const gallery=el('div','figure-grid');
 p.figures.forEach((f,i)=>{
  const fig=el('figure'), btn=button('','','Enlarge '+f.title), img=el('img');img.src=f.filePath;img.alt=f.title;img.loading='lazy';btn.append(img);
  const hint=el('span','figure-zoom','\u2295');hint.setAttribute('aria-hidden','true');btn.append(hint);
  const cap=el('figcaption');cap.append(el('strong','',f.title),el('span','','Report p. '+f.page+(f.note?' \u00b7 '+f.note:'')));
  btn.addEventListener('click',()=>openFigure(p.figures,i));fig.append(btn,cap);gallery.append(fig)
 });wrap.append(gallery);return wrap
}
function showProject(p){
 activeProject=p;
 const content=$('#dialog-content');content.replaceChildren();
 const body=el('article','case-content');
 body.append(el('p','eyebrow',p.label));const h=el('h2','',p.name);h.id='dialog-title';body.append(h,tagList(p.tags));
 const tabs=el('div','case-tabs');tabs.setAttribute('role','tablist');tabs.setAttribute('aria-label','Case study sections');
 const pane=el('div','case-panel');pane.id='case-panel';pane.setAttribute('role','tabpanel');pane.tabIndex=0;
 const split=Math.min(2,Math.max(1,p.steps.length-1));
 const views=[
  {id:'overview',label:'Overview',render:()=>{pane.append(el('p','description',p.description),el('h3','','Project overview'),el('p','case-summary',p.summary));if(p.link){const a=linkButton('Visit live project \u2197',p.link,'btn primary');a.target='_blank';a.rel='noopener noreferrer';pane.append(a)}if(p.figures.length){const b=button('View '+p.figures.length+' project figures \u2192','btn secondary');b.addEventListener('click',()=>selectTab('schematics',true));pane.append(b)}}},
  {id:'design',label:'Design',render:()=>{pane.append(el('h3','','Design approach'),makeList(p.steps.slice(0,split)))}},
  {id:'schematics',label:'Schematics',render:()=>pane.append(buildGallery(p))},
  {id:'implementation',label:'Implementation',render:()=>{pane.append(el('h3','','Implementation & testing'),makeList(p.steps.slice(split)))}},
  {id:'results',label:'Results',render:()=>{pane.append(el('h3','','Results'),el('p','result',p.result))}}
 ];
 const tabButtons=[];
 function selectTab(id,focus=false){const view=views.find(v=>v.id===id);if(!view)return;tabButtons.forEach(b=>{const selected=b.dataset.tab===id;b.setAttribute('aria-selected',String(selected));b.tabIndex=selected?0:-1;if(selected&&focus)b.focus()});pane.setAttribute('aria-labelledby','case-tab-'+id);pane.replaceChildren();view.render()}
 views.forEach((v,i)=>{const b=button(v.label,'case-tab');b.id='case-tab-'+v.id;b.dataset.tab=v.id;b.setAttribute('role','tab');b.setAttribute('aria-controls','case-panel');b.addEventListener('click',()=>selectTab(v.id));b.addEventListener('keydown',e=>{let next;if(e.key==='ArrowRight')next=(i+1)%views.length;else if(e.key==='ArrowLeft')next=(i+views.length-1)%views.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=views.length-1;else return;e.preventDefault();selectTab(views[next].id,true)});tabs.append(b);tabButtons.push(b)});
 body.append(tabs,pane);selectTab('overview');
 body.append(el('p','case-note','Source: '+p.source+(p.figures.length?' \u00b7 Collaborative course project; figures reproduced from the team report.':'')));
 const projectNav=el('div','case-navigation'), index=projects.indexOf(p);
 const prev=button(index>0?'\u2190 '+projects[index-1].name:'\u2190 Previous project','case-step');prev.disabled=index===0;
 const next=button(index<projects.length-1?projects[index+1].name+' \u2192':'Next project \u2192','case-step');next.disabled=index===projects.length-1;
 prev.addEventListener('click',()=>navigateProject(index-1));next.addEventListener('click',()=>navigateProject(index+1));projectNav.append(prev,el('span','case-position',(index+1)+' / '+projects.length),next);body.append(projectNav);
 content.append(body);if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
function navigateProject(index){if(index<0||index>=projects.length)return;location.hash=projects[index].id}
function syncHash(){const p=projects.find(p=>location.hash==='#'+p.id);if(p){if(activeProject!==p||!dialog.open)showProject(p)}else if(dialog.open){dialog.close();activeProject=null}}
function closeCase(){if(imageDialog.open)imageDialog.close();dialog.close();activeProject=null;if(projects.some(p=>location.hash==='#'+p.id))history.replaceState(null,'','#projects');if(lastTrigger?.isConnected)lastTrigger.focus()}
dialog.querySelector('.close').addEventListener('click',closeCase);
dialog.addEventListener('cancel',e=>{e.preventDefault();closeCase()});
dialog.addEventListener('click',e=>{if(e.target===dialog)closeCase()});
const viewport=$('#zoom-viewport'),stage=$('#zoom-stage'),zoomImage=$('#zoom-image'),range=$('#zoom-range'),reset=$('#zoom-reset');
function layoutZoom(center=true){
 if(!imageDialog.open||!zoomImage.naturalWidth)return;
 const vw=viewport.clientWidth,vh=viewport.clientHeight;
 const scale=Math.min(vw/zoomImage.naturalWidth,vh/zoomImage.naturalHeight,1)*zoom/100;
 const w=Math.max(1,Math.round(zoomImage.naturalWidth*scale)),h=Math.max(1,Math.round(zoomImage.naturalHeight*scale));
 zoomImage.style.width=w+'px';zoomImage.style.height=h+'px';stage.style.width=Math.max(vw,w)+'px';stage.style.height=Math.max(vh,h)+'px';
 viewport.classList.toggle('can-pan',w>vw||h>vh);if(center){viewport.scrollLeft=Math.max(0,(w-vw)/2);viewport.scrollTop=Math.max(0,(h-vh)/2)}
}
function setZoom(value){zoom=Math.max(100,Math.min(400,Number(value)));range.value=String(zoom);reset.textContent=zoom+'%';$('#zoom-out').disabled=zoom===100;$('#zoom-in').disabled=zoom===400;layoutZoom()}
function showFigure(index){
 if(index<0||index>=galleryFigures.length)return;figureIndex=index;const f=galleryFigures[index];
 $('#zoom-caption').textContent=f.title+' \u00b7 Report p. '+f.page;
 $('#figure-position').textContent=(index+1)+' of '+galleryFigures.length;
 $('#original-image').href=f.filePath;$('#prev-figure').disabled=index===0;$('#next-figure').disabled=index===galleryFigures.length-1;
 zoomImage.alt=f.title;zoomImage.onload=()=>layoutZoom();zoomImage.src=f.filePath;setZoom(100);requestAnimationFrame(()=>layoutZoom())
}
function openFigure(figures,index){galleryFigures=figures;if(!imageDialog.open)imageDialog.showModal();showFigure(index)}
$('#prev-figure').addEventListener('click',()=>showFigure(figureIndex-1));$('#next-figure').addEventListener('click',()=>showFigure(figureIndex+1));
$('#zoom-out').addEventListener('click',()=>setZoom(zoom-25));$('#zoom-in').addEventListener('click',()=>setZoom(zoom+25));range.addEventListener('input',()=>setZoom(range.value));reset.addEventListener('click',()=>setZoom(100));
imageDialog.querySelector('.image-close').addEventListener('click',()=>imageDialog.close());imageDialog.addEventListener('click',e=>{if(e.target===imageDialog)imageDialog.close()});
imageDialog.addEventListener('keydown',e=>{if(e.target.matches('input'))return;if(e.key==='ArrowLeft'){e.preventDefault();showFigure(figureIndex-1)}else if(e.key==='ArrowRight'){e.preventDefault();showFigure(figureIndex+1)}else if(e.key==='+'||e.key==='='){e.preventDefault();setZoom(zoom+25)}else if(e.key==='-'){e.preventDefault();setZoom(zoom-25)}});
let drag=null;viewport.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||!viewport.classList.contains('can-pan')||e.button!==0)return;drag={x:e.clientX,y:e.clientY,left:viewport.scrollLeft,top:viewport.scrollTop};viewport.setPointerCapture(e.pointerId);viewport.classList.add('dragging');e.preventDefault()});
viewport.addEventListener('pointermove',e=>{if(!drag)return;viewport.scrollLeft=drag.left+drag.x-e.clientX;viewport.scrollTop=drag.top+drag.y-e.clientY});
function endDrag(){drag=null;viewport.classList.remove('dragging')}
viewport.addEventListener('pointerup',endDrag);viewport.addEventListener('pointercancel',endDrag);viewport.addEventListener('lostpointercapture',endDrag);
window.addEventListener('resize',()=>layoutZoom(false));
$$('[data-filter]').forEach(b=>b.addEventListener('click',()=>setFilter(b.dataset.filter)));
const menu=$('.menu'),nav=$('#nav-links');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
nav.addEventListener('click',e=>{if(e.target.closest('a,button'))closeMenu()});
$$('[data-resume]').forEach(b=>b.addEventListener('click',()=>{closeMenu();resumeDialog.showModal()}));resumeDialog.querySelector('.resume-close').addEventListener('click',()=>resumeDialog.close());resumeDialog.addEventListener('click',e=>{if(e.target===resumeDialog)resumeDialog.close()});
const themeToggle=$('#theme-toggle');function setTheme(dark){document.documentElement.dataset.theme=dark?'dark':'light';themeToggle.setAttribute('aria-pressed',String(dark));themeToggle.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');$('#theme-icon').textContent=dark?'\u2600':'\u263e';$('#theme-label').textContent=dark?'Light':'Dark';try{localStorage.setItem('ria-portfolio-theme',dark?'dark':'light')}catch{}}
let storedTheme=null;try{storedTheme=localStorage.getItem('ria-portfolio-theme')}catch{}setTheme(storedTheme==='dark');themeToggle.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme!=='dark'));
const skillGroups=[
 {name:'Programming',tools:['Python','C++','Java','JavaScript','SQL','R'],note:'From embedded control and interactive software to statistical modeling.',related:['wellness','arduino','thread','athletics']},
 {name:'Hardware & design',tools:['Arduino','Multisim','Fusion 360','CAD','Breadboarding'],note:'Design, simulate, assemble, and test real systems.',related:['wellness','sensors','arduino','pattern','logic','diodes','resistors']},
 {name:'Web',tools:['React','TypeScript','HTML','CSS','GitHub Pages'],note:'Responsive interfaces, reusable components, and deployment.',related:['thread','athletics']},
 {name:'Data & tools',tools:['MongoDB','Regression analysis','MATLAB','Git','Linux','GitHub Actions'],note:'Data organization, research analysis, and development workflows.',related:['resistors','thread','athletics']}
];
function showSkills(i){const group=skillGroups[i],panel=$('#skill-panel');$$('.skill-tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));panel.replaceChildren();panel.append(el('p','skill-note',group.note));const tools=el('div','skill-chips');group.tools.forEach(t=>tools.append(el('span','skill-chip',t)));panel.append(tools,el('h4','','Related case studies'));const related=el('div','skill-related');group.related.forEach(id=>{const p=projects.find(p=>p.id===id);const a=el('a','',p.name+' \u2197');a.href='#'+p.id;a.addEventListener('click',()=>lastTrigger=a);related.append(a)});panel.append(related)}
skillGroups.forEach((g,i)=>{const b=button(g.name,'');b.addEventListener('click',()=>showSkills(i));$('#skill-tabs').append(b)});showSkills(0);
const sections=['home','projects','experience','about','contact'].map(id=>document.getElementById(id)),navLinks=$$('#nav-links a[href^="#"]');
let ticking=false;function updateScroll(){const offset=$('.nav').offsetHeight+70;let active='home';sections.forEach(s=>{if(s.getBoundingClientRect().top<=offset)active=s.id});if(window.innerHeight+scrollY>=document.documentElement.scrollHeight-10)active='contact';navLinks.forEach(a=>{if(a.hash==='#'+active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});const max=document.documentElement.scrollHeight-innerHeight;$('.scroll-progress').style.transform='scaleX('+(max>0?Math.min(1,Math.max(0,scrollY/max)):0)+')';ticking=false}
window.addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(updateScroll)}},{passive:true});
window.addEventListener('resize',updateScroll);window.addEventListener('hashchange',syncHash);
render();syncHash();updateScroll();observeReveal($$('.section-heading, .timeline article, .about > div, .contact-inner'));

