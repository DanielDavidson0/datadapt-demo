(function(){

 var NS='http://www.w3.org/2000/svg';
 function makeLogo(h,ink,bg){
  var fam='Familjen Grotesk',w=700,svg=document.createElementNS(NS,'svg');svg.setAttribute('height',h);svg.setAttribute('aria-hidden','true');svg.style.display='block';
  var t=document.createElementNS(NS,'text');t.setAttribute('x',0);t.setAttribute('y',0);t.setAttribute('font-family','"'+fam+'"');t.setAttribute('font-weight',w);t.setAttribute('font-size',100);t.setAttribute('letter-spacing',-2);t.setAttribute('fill',ink);
  ['dat','a','dapt'].forEach(function(p,i){var s=document.createElementNS(NS,'tspan');s.textContent=p;if(i===1)s.setAttribute('fill','#22B07D');t.appendChild(s);});
  svg.appendChild(t);document.body.appendChild(svg);
  var c=document.createElement('canvas').getContext('2d');c.font=w+' 100px "'+fam+'"';
  var md=c.measureText('d'),ma=c.measureText('a'),mp=c.measureText('p');
  var x0=t.getStartPositionOfChar(0).x,xa=t.getStartPositionOfChar(3).x;
  var P=17,W=6,gap=8,H=20,bw=3.5,left=x0-md.actualBoundingBoxLeft-P,cx=xa+(ma.actualBoundingBoxRight-ma.actualBoundingBoxLeft)/2;
  var top=-(md.actualBoundingBoxAscent+P),bottom=P,aTop=-ma.actualBoundingBoxAscent,aBot=ma.actualBoundingBoxDescent;
  function path(d){var e=document.createElementNS(NS,'path');e.setAttribute('d',d);e.setAttribute('fill','none');e.setAttribute('stroke',ink);e.setAttribute('stroke-width',W);svg.appendChild(e);}
  path('M'+cx+' '+(aTop-gap)+' V'+top+' H'+left+' V'+bottom+' H'+cx+' V'+(aBot+gap));
  var r=document.createElementNS(NS,'rect');r.setAttribute('x',cx-H/2);r.setAttribute('y',top-H/2);r.setAttribute('width',H);r.setAttribute('height',H);r.setAttribute('fill','#22B07D');r.setAttribute('stroke',bg);r.setAttribute('stroke-width',bw);r.setAttribute('paint-order','stroke');svg.appendChild(r);
  var tb=t.getBBox(),minx=left-W,miny=top-H/2-bw-W,maxx=Math.max(tb.x+tb.width,cx+H)+W,maxy=Math.max(bottom,mp.actualBoundingBoxDescent)+W;
  svg.setAttribute('viewBox',[minx,miny,maxx-minx,maxy-miny].join(' '));svg.setAttribute('width',Math.round(h*(maxx-minx)/(maxy-miny)));
  svg.remove();return svg;
 }
 function drawLogos(){document.querySelectorAll('[data-logo]').forEach(function(el){el.innerHTML='';el.style.minWidth='';el.appendChild(makeLogo(+el.dataset.logo,el.dataset.ink,el.dataset.bg));});}
 (document.fonts&&document.fonts.load?document.fonts.load('700 100px "Familjen Grotesk"','datadapt'):Promise.resolve()).then(drawLogos,drawLogos);
 var pages=['home','services','showcase','about','contact','privacy','terms'];var alias={apps:'showcase',work:'showcase',projects:'showcase'};
 var titles={home:'Datadapt – Home',services:'Datadapt – Services',showcase:'Datadapt – Showcase',about:'Datadapt – About',contact:'Datadapt – Contact',privacy:'Datadapt – Privacy notice',terms:'Datadapt – Terms of business'};
 var main=document.querySelector('main'),first=true;
 var jump=null;function current(){var h=location.hash.replace('#','');if(alias[h]){if(h==='projects')jump='projects';return alias[h];}if(pages.indexOf(h)>-1)return h;var el=h&&document.getElementById(h),pg=el&&el.closest('.page');if(pg){jump=h;return pg.dataset.page;}return 'home';}
 var shown=null;
 function show(id){shown=id;
  document.querySelectorAll('.page').forEach(function(p){p.classList.toggle('on',p.dataset.page===id);});
  document.querySelectorAll('nav a[data-nav]').forEach(function(a){if(a.dataset.nav===id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  document.title=titles[id];
 }
 var busy=false,busyAt=0,reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 function place(id){show(id);var j=jump&&document.getElementById(jump);jump=null;window.scrollTo(0,j?j.getBoundingClientRect().top+window.scrollY-90:0);}
 function go(){
  var id=current();
  if(!first&&id===shown&&jump){var js=document.getElementById(jump);jump=null;if(js)window.scrollTo({top:js.getBoundingClientRect().top+window.scrollY-90,behavior:reduce?'auto':'smooth'});return;}
  if(first){first=false;show(id);if(jump){var j0=document.getElementById(jump);jump=null;if(j0)setTimeout(function(){window.scrollTo(0,j0.getBoundingClientRect().top+window.scrollY-90)},50);}return;}
  if(reduce||!main.animate){place(id);return;}
  if(busy&&Date.now()-busyAt<1500)return;busy=true;busyAt=Date.now();
  var out=main.animate([{opacity:1,transform:'translateY(0)'},{opacity:0,transform:'translateY(-12px)'}],{duration:220,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'});
  out.onfinish=function(){
   place(current());
   var inn=main.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:320,easing:'cubic-bezier(0,0,.2,1)',fill:'forwards'});
   inn.onfinish=function(){out.cancel();inn.cancel();busy=false;if(current()!==id)go();};
  };
 }
 window.addEventListener('hashchange',go);go();
 /* phones: the menu button opens and closes the nav */
 var mb=document.querySelector('.menu-btn'),nav=document.getElementById('mainnav');
 if(mb&&nav){
  var hdr=document.querySelector('header.site');
  function setMenu(o){nav.classList.toggle('open',o);hdr.classList.toggle('menu-open',o);mb.setAttribute('aria-expanded',String(o));}
  mb.addEventListener('click',function(){setMenu(!nav.classList.contains('open'));});
  nav.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false);});
  document.addEventListener('click',function(e){if(nav.classList.contains('open')&&!nav.contains(e.target)&&!mb.contains(e.target))setMenu(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);mb.focus();}});
  window.addEventListener('hashchange',function(){setMenu(false);});
 }
 var f=document.getElementById('enquiry');
 if(f){
  /* Sends the form to Formspree, which emails it to the inbox. Until the form ID is filled in (action attribute in index.html), it only shows the thank-you message. */
  var live=f.action.indexOf('YOUR_FORM_ID')<0,sent=document.getElementById('sent'),err=document.getElementById('send-error'),note=sent.querySelector('.draft-note');
  if(live&&note)note.remove();
  var msg=document.getElementById('form-msg'),consent=document.getElementById('consent'),email=document.getElementById('email');
  function say(t){if(t){msg.textContent=t;msg.classList.add('show');}else msg.classList.remove('show');}
  consent.addEventListener('change',function(){if(consent.checked)say('');});
  email.addEventListener('input',function(){var v=email.value.trim();if(msg.dataset.k==='email'&&v&&email.checkValidity()&&/@[^@\s]+\.[^@\s.]{2,}$/.test(v))say('');});
  f.addEventListener('submit',function(e){e.preventDefault();err.hidden=true;
   var ev=email.value.trim();if(!ev){msg.dataset.k='email';say('Please add your email address so we can reply.');email.focus();return;}
   if(!email.checkValidity()||!/@[^@\s]+\.[^@\s.]{2,}$/.test(ev)){msg.dataset.k='email';say('Please check your email address.');email.focus();return;}
   if(!consent.checked){msg.dataset.k='consent';say('Please tick the box so we can reply to your enquiry.');return;}
   say('');
   if(!live){f.hidden=true;sent.hidden=false;return;}
   var btn=f.querySelector('button[type=submit]');btn.disabled=true;btn.textContent='Sending…';
   fetch(f.action,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}}).then(function(r){
    if(!r.ok)throw new Error(r.status);f.hidden=true;sent.hidden=false;
   }).catch(function(){err.hidden=false;btn.disabled=false;btn.textContent='Send message';});
  });
 }
 /* demo: opens full-screen over the page; the app only loads on the first click */
 var dm=document.querySelector('.demobox');
 if(dm&&dm.showModal){
  var fr=dm.querySelector('iframe');
  document.querySelectorAll('[data-demo]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();if(!fr.getAttribute('src'))fr.src=b.getAttribute('href');dm.showModal();document.documentElement.style.overflow='hidden';});});
  dm.querySelector('.db-close').onclick=function(){dm.close();};
  dm.addEventListener('close',function(){document.documentElement.style.overflow='';try{fr.blur();}catch(e){}if(document.activeElement&&document.activeElement!==document.body)document.activeElement.blur();});
  dm.addEventListener('cancel',function(){document.documentElement.style.overflow='';});
 }
 /* showcase screenshots: placeholders for missing files, dots, and an enlarge view */
 var lb=document.querySelector('.lightbox'),lbImg=lb&&lb.querySelector('img'),lbCap=lb&&lb.querySelector('.lb-cap'),lbSet=[],lbI=0;
 function lbShow(i){lbI=(i+lbSet.length)%lbSet.length;var im=lbSet[lbI];lbImg.src=im.currentSrc||im.src;lbImg.alt=im.alt;lbCap.textContent=im.dataset.caption||'';}
 if(lb){
  lb.querySelector('.lb-close').onclick=function(){lb.close();};
  lb.querySelector('.prev').onclick=function(){lbShow(lbI-1);};
  lb.querySelector('.next').onclick=function(){lbShow(lbI+1);};
  lb.addEventListener('click',function(e){if(e.target===lb)lb.close();});
  lb.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')lbShow(lbI-1);if(e.key==='ArrowRight')lbShow(lbI+1);});
 }
 /* screenshot sets opened from a link, e.g. "See the screenshots" on a project card */
 document.querySelectorAll('[data-gallery]').forEach(function(b){b.addEventListener('click',function(){var g=document.getElementById(b.dataset.gallery);if(!lb||!lb.showModal||!g)return;lbSet=[].slice.call(g.querySelectorAll('img'));if(!lbSet.length)return;lb.classList.toggle('single',lbSet.length<2);lbShow(0);lb.showModal();});});
 document.querySelectorAll('.shot').forEach(function(shot){
  var phones=shot.classList.contains('phones'),cap=shot.querySelector('figcaption'),items=[].slice.call(shot.querySelectorAll('.stage>img')),dots=null,cur=0;
  function sel(i){cur=i;items.forEach(function(el,k){el.classList.toggle('on',k===i);});
   if(cap){cap.querySelector('span').textContent=items[i].dataset.caption||'';}
   if(dots)[].forEach.call(dots.children,function(b,k){if(k===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});}
  function missing(img){var ph=document.createElement('div');ph.className='ph'+(img.classList.contains('on')?' on':'');ph.dataset.caption=img.dataset.caption||'';
   ph.innerHTML='<span>Screenshot to follow</span><code></code>';ph.querySelector('code').textContent=img.getAttribute('src');
   var k=items.indexOf(img);img.replaceWith(ph);items[k]=ph;}
  items.forEach(function(img){
   if(img.complete&&!img.naturalWidth)missing(img);else img.addEventListener('error',function(){missing(img);});
   img.addEventListener('click',function(){if(!lb||!lb.showModal)return;lbSet=items.filter(function(el){return el.tagName==='IMG'&&el.naturalWidth;});
    var i=lbSet.indexOf(img);if(i<0)return;lb.classList.toggle('single',lbSet.length<2);lbShow(i);lb.showModal();});
  });
  if(phones){shot.querySelectorAll('.cap').forEach(function(c,k){c.textContent=items[k]?items[k].dataset.caption:'';});items.forEach(function(el){el.classList.add('on');});return;}
  if(cap){cap.innerHTML='<span></span>';if(items.length>1){dots=document.createElement('div');dots.className='dots';
   items.forEach(function(el,k){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Show screenshot '+(k+1)+' of '+items.length);b.onclick=function(){sel(k);};dots.appendChild(b);});cap.appendChild(dots);}}
  sel(0);
  function check(){if(!items.some(function(el){return el.tagName==='IMG';})){shot.hidden=true;var row=shot.closest('.proj');if(row)row.classList.add('no-shot');}}
  check();items.forEach(function(el){if(el.tagName==='IMG')el.addEventListener('error',function(){setTimeout(check,0);});});
 });
})();
