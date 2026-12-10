/* Bilsen Reklam — "Gece Komuta Merkezi" · shared script (no dependencies) */
(function () {
'use strict';

/* Gerçek WhatsApp / telefon numarası ile değiştirin (ülke kodu ile, boşluksuz) */
const TEL = '905421518434';

const SV=[
['Kutu harf tabela','Harf harf bükülür, yanaklanır, içine LED dizilir; ışıklı ya da ışıksız.',['Pleksi kutu harf','Alüminyum kutu harf','Krom paslanmaz harf','Gold / siyah krom','Satine paslanmaz','Fileli harf','Tava harf','Ters tava (arkadan ışık)','Pirinç harf','Dekota ve köpük harf']],
['Işıklı tabela ve LED','Gece de okunan, modül LED ile aydınlatılan tabelalar ve ekranlar.',['Işıklı kutu tabela','Işıklı vinil germe','Polikarbon tabela','Neon flex','Işıklı logo','LED ekran','Kayan yazı','RGB LED tabela']],
['Cephe ve çatı','Binanın kendisini reklama çeviren büyük ölçekli uygulamalar.',['Kompozit cephe kaplama','Kompozit oyma tabela','Çatı tabelası','Parapet tabela','Cephe giydirme','Bina giydirme mesh']],
['Totem ve pilon','Yoldan ve otoparktan görünen, zemine ankrajlı dikey tabelalar.',['Totem tabela','Pilon tabela','Yol tabelası','Site ve bina tabelası','Şantiye panosu','Bayi tabelası']],
['Yönlendirme ve iç mekân','Kat, oda, kapı ve güvenlik işaretleri tek bir dille.',['Bina içi yönlendirme','Kapı ve oda tabelası','Kat planı','Uyarı ve ikaz levhası','Pleksi tabela','Fotoblok ve dönkart']],
['Dijital baskı','İç ve dış mekâna dayanıklı, büyük ebatlı baskı.',['Vinil branda','Mesh branda','Folyo baskı','One way vision','Afiş ve poster','Roll-up / X-banner','Dekota baskı','UV baskı','Sticker ve etiket']],
['Folyo ve giydirme','Camı, vitrini ve aracı reklam yüzeyine çeviren uygulamalar.',['Cam giydirme','Vitrin yazıları','Kumlu folyo','Folyo kesim yazı','Araç giydirme','Tekne folyo','Magnet araç reklamı']],
['CNC ve lazer kesim','Vektör çizimden milimetrik kesime; harf, logo ve oyma.',['Pleksi kesim ve büküm','Kompozit kesim','Dekota ve forex kesim','MDF ve ahşap oyma','Alüminyum kesim','Lazer kazıma']],
['Ahşap ve özel tasarım','Kafe, restoran ve butikler için doğal dokulu tabelalar.',['Masif ahşap harf','Oyma ahşap logo','Ahşap kutu tabela','Retro metal harf','Mimari harf']],
['Matbaa ve promosyon','Tabelayla aynı kimlikte basılı işler ve bayraklar.',['Kartvizit','Broşür ve el ilanı','Antetli kâğıt ve zarf','Magnet','Olta / yelken bayrak','Masa bayrağı','Fuar standı']],
['Logo ve kurumsal kimlik','Tabelada, araçta ve ekranda aynı duran bir marka.',['Logo tasarımı','Kurumsal kimlik kılavuzu','Kartvizit tasarımı','Tabela uygulama çizimi','Sosyal medya şablonları']],
['İnternet sitesi','Mobilde hızlı, Google\'da bulunan, WhatsApp\'a bağlı siteler.',['Kurumsal web sitesi','Katalog sitesi','Google İşletme profili','Alan adı ve barındırma']],
['İmalat, montaj ve servis','Kendi atölyemizde üretim, yerinde montaj ve sonrası.',['Keşif ve ölçü','Atölye imalatı','Vinçli / iskeleli montaj','Elektrik bağlantısı','LED ve trafo değişimi','Bakım ve onarım','Söküm ve yeniden montaj']],
['Fuar ve stand','Fuar, mağaza ve etkinlik alanı için tasarım, üretim ve kurulum.',['Fuar standı tasarımı','Kolon standı','Modüler stand','Mağaza içi teşhir standı','AVM ve etkinlik kurulumu','Işıklı logo ve raf ünitesi','Kurulum ve söküm']],
['3D tasarım ve modelleme','Üretmeden önce görün: tabela, stand ve mekânın 3D hâli.',['3D tabela görselleştirme','Stand ve mekân 3D tasarımı','Ürün ve cihaz render','Maket için 3D model','3D animasyon ve tanıtım videosu','3D baskı ve prototip']],
['Maket ve minyatür','Mimari maketten açık hava minyatür parka kadar.',['Mimari ve kentsel maket','Açık hava minyatür eser','Tarihi yapı minyatürü','Peyzajlı vaziyet maketi','Sergi ve müze maketi','Maket bakım ve onarım']]];

const doc = document.documentElement;
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const waURL = (msg) => 'https://wa.me/' + TEL + '?text=' + encodeURIComponent(msg);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug = (s) => Array.from(s).map((c) => { let l = c.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, ''); if (l === 'ı') l = 'i'; return l; }).join('').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/* per-character normalisation keeps indices aligned with the original text (for highlighting) */
const nc = (c) => { let l = c.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, ''); if (l === 'ı') l = 'i'; return l.charAt(0) || c; };
const norm = (s) => Array.from(s).map(nc).join('');

/* ---------------- WhatsApp + tel links ---------------- */
$$('[data-wa]').forEach((a) => { a.href = waURL(a.getAttribute('data-wa')); });
$$('a[href^="tel:"]').forEach((a) => { a.href = 'tel:+' + TEL; });
$$('[data-year]').forEach((n) => { n.textContent = new Date().getFullYear(); });

/* ---------------- nav: scrolled state + mobile menu ---------------- */
const burger = $('.burger');
const menu = $('#menu');
function setMenu(open) {
  doc.classList.toggle('menu-open', open);
  if (!burger) return;
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
  if (open) { const f = $('a', menu); f && setTimeout(() => f.focus({ preventScroll: true }), 60); }
}
if (burger && menu) {
  burger.addEventListener('click', () => setMenu(!doc.classList.contains('menu-open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && doc.classList.contains('menu-open')) { setMenu(false); burger.focus(); } });
  window.matchMedia('(min-width: 900px)').addEventListener('change', (m) => { if (m.matches) setMenu(false); });
}

/* ---------------- page transitions ---------------- */
const nativeVT = /^https?:/.test(location.protocol) && ('onpagereveal' in window);
requestAnimationFrame(() => requestAnimationFrame(() => doc.classList.remove('entering')));
window.addEventListener('pageshow', (e) => { if (e.persisted) { doc.classList.remove('entering'); const c = $('.curtain'); c && c.classList.remove('on'); } });
if (!nativeVT && !reduce) {
  const curtain = document.createElement('div');
  curtain.className = 'curtain';
  curtain.setAttribute('aria-hidden', 'true');
  document.body.appendChild(curtain);
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download')) return;
    let url; try { url = new URL(a.getAttribute('href'), location.href); } catch (_) { return; }
    if (url.protocol !== location.protocol || url.host !== location.host) return;
    if (!/\.html$/.test(url.pathname)) return;
    if (url.pathname === location.pathname) return; /* same page (hash) */
    e.preventDefault();
    curtain.classList.add('on');
    try { sessionStorage.setItem('bl-nav', '1'); } catch (_) {}
    setTimeout(() => { location.href = url.href; }, 360);
  });
}

/* ---------------- reveal on scroll ---------------- */
const revealEls = $$('[data-reveal]');
if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver((ents) => {
    ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

/* ---------------- pointer light on cards ---------------- */
if (fine) {
  document.addEventListener('pointermove', (e) => {
    const k = e.target.closest && e.target.closest('.key, .tile');
    if (!k) return;
    const r = k.getBoundingClientRect();
    k.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    k.style.setProperty('--my', (e.clientY - r.top) + 'px');
  }, { passive: true });
}

/* ---------------- "/" opens the service finder ---------------- */
document.addEventListener('keydown', (e) => {
  if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
  const t = e.target;
  if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
  const q = $('#q');
  e.preventDefault();
  if (q) { $('#bulucu').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); q.focus({ preventScroll: true }); }
  else location.href = 'hizmetler.html#bulucu';
});

/* =====================================================================
   SCROLL-DRIVEN: word lighting, hero parallax, process sequence
   ===================================================================== */
const scrollers = [];
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    doc.classList.toggle('scrolled', window.scrollY > 24);
    const vh = window.innerHeight;
    for (const f of scrollers) f(vh);
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('resize', onScroll);

/* words light up like letters of a sign */
$$('[data-words]').forEach((el) => {
  const out = document.createDocumentFragment();
  const words = [];
  Array.from(el.childNodes).forEach((n) => {
    const hot = n.nodeType === 1 && n.classList.contains('hot');
    const txt = n.textContent;
    txt.split(/(\s+)/).forEach((w) => {
      if (!w) return;
      if (/^\s+$/.test(w)) { out.appendChild(document.createTextNode(w)); return; }
      const s = document.createElement('span');
      s.className = 'w' + (hot ? ' hot' : '');
      s.textContent = w;
      out.appendChild(s); words.push(s);
    });
  });
  el.textContent = '';
  el.appendChild(out);
  if (reduce) { words.forEach((w) => w.classList.add('on')); return; }
  scrollers.push((vh) => {
    const r = el.getBoundingClientRect();
    const p = clamp((vh * 0.88 - r.top) / (r.height + vh * 0.38), 0, 1);
    const n = Math.round(p * words.length * 1.08);
    words.forEach((w, i) => w.classList.toggle('on', i < n));
  });
});

/* =====================================================================
   HERO — WebGL night-sign title card
   ===================================================================== */
/* ---- kesintisiz ışık: hero ışığı tüm sayfa boyunca sabit arka planda akar ---- */
const bgfx = document.createElement('div');
bgfx.className = 'bgfx'; bgfx.setAttribute('aria-hidden', 'true');
{
  const h0 = document.getElementById('hero');
  const gl0 = h0 && h0.querySelector('.hero-gl'), fb0 = h0 && h0.querySelector('.hero-fb');
  const cvx = gl0 || Object.assign(document.createElement('canvas'), { className: 'hero-gl' });
  const fbx = fb0 || (() => { const d = document.createElement('div'); d.className = 'hero-fb'; d.innerHTML = '<i></i><i></i><i></i>'; return d; })();
  const dim = document.createElement('div'); dim.className = 'bgdim';
  bgfx.append(fbx, cvx, dim);
  document.body.prepend(bgfx);
  const base = h0 ? 0 : 0.42;
  const setDim = () => { const vh = window.innerHeight || 800; const p = clamp(window.scrollY / (vh * 0.9), 0, 1); dim.style.opacity = (base + (0.5 - base) * p).toFixed(3); };
  setDim(); window.addEventListener('scroll', setDim, { passive: true }); window.addEventListener('resize', setDim);
}
const hero = $('#hero');
if (hero) {
  requestAnimationFrame(() => setTimeout(() => hero.classList.add('go'), 30));
  const content = $('.hero-c', hero);
  if (!reduce) {
    scrollers.push((vh) => {
      const y = window.scrollY;
      if (y > vh * 1.2) return;
      const p = clamp(y / (vh * 0.9), 0, 1);
      content.style.transform = 'translate3d(0,' + (y * 0.28).toFixed(1) + 'px,0) scale(' + (1 - p * 0.05).toFixed(4) + ')';
      content.style.opacity = (1 - p * 1.15).toFixed(3);
    });
  }
}
initHeroGL(bgfx);

function initHeroGL(hero) {
  const cv = $('.hero-gl', hero);
  if (!cv) return;
  let gl = null;
  try { gl = cv.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }); } catch (_) {}
  if (!gl) return;
  const vs = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  const fs = `
precision highp float;
uniform vec2 R; uniform float T; uniform vec2 M;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float ign(float t,float s,float seed){
  float k=clamp((t-s)/1.1,0.,1.);
  if(k<=0.)return 0.;
  if(k>=1.)return 1.;
  float f=step(.55*(1.-k),h1(floor(t*20.)+seed*17.));
  return mix(f*.85,1.,k*k*k);
}
float bar(vec2 p,float off,float w,float len,float sh){
  float d=p.y-off;
  float core=exp(-d*d/(w*w));
  float x=p.x-sh;
  float a=smoothstep(-len,-len*.15,x)*(1.-smoothstep(len*.15,len,x));
  return core*a;
}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;
  float asp=R.x/R.y;
  float sc=asp<1.?mix(.62,1.,asp):1.;
  vec2 q=uv/sc;
  float an=.50;
  mat2 rot=mat2(cos(an),-sin(an),sin(an),cos(an));
  vec2 p=rot*q;
  float t=T;
  vec3 or=vec3(1.,.33,.09);
  vec3 hot=vec3(1.,.83,.70);
  vec3 col=vec3(0.);
  float e=0.;float c=0.;
  vec2 m=M*.035;
  /* wide glowing slab: bright core + faint halo */
  float s1=.012*sin(t*.31), x1=.18*sin(t*.11);
  float b1=bar(p+m,-.035+s1,.026,1.25,x1)*ign(t,.25,1.);
  float b1h=bar(p+m,-.035+s1,.11,1.25,x1)*ign(t,.25,1.);
  /* hot neon tube */
  float s2=.115+.006*sin(t*.23+1.), x2=.32*sin(t*.09+2.);
  float b2=bar(p+m*1.6,s2,.0055,1.05,x2)*ign(t,.65,2.);
  float b2h=bar(p+m*1.6,s2,.028,1.05,x2)*ign(t,.65,2.);
  /* lower soft wash */
  float b3=bar(p+m*.6,-.30+.02*sin(t*.17+3.),.09,1.6,.25*sin(t*.07+1.))*ign(t,1.0,3.);
  /* second thin tube */
  float s4=-.17+.005*sin(t*.29+4.), x4=.45+.25*sin(t*.13+3.);
  float b4=bar(p+m*2.2,s4,.0042,.8,x4)*ign(t,1.35,4.);
  float b4h=bar(p+m*2.2,s4,.02,.8,x4)*ign(t,1.35,4.);
  /* upper ember slab */
  float b5=bar(p+m*.8,.34+.015*sin(t*.19+5.),.05,1.3,-.35+.2*sin(t*.08+4.))*ign(t,1.7,5.);
  /* third tube, far */
  float b6=bar(p+m*.4,.27+.004*sin(t*.21),.0035,.7,-.55+.2*sin(t*.1+1.))*ign(t,1.9,6.);
  e=b1*.9+b1h*.28+b2h*.5+b3*.22+b4h*.45+b5*.35+b6*.5;
  c=b2*1.4+b4*1.1+b1*b1*.55+b6*.4;
  col=or*e+hot*c;
  /* warm wash top-right + neutral cool fill bottom-left (no second hue) */
  col+=vec3(.13,.04,.014)*exp(-2.6*length(uv-vec2(.55*asp*.5,.42)));
  col+=vec3(.035,.038,.045)*exp(-2.2*length(uv+vec2(.5*asp*.5,.4)));
  /* calm area behind the headline */
  vec2 cq=uv*vec2(1.0/max(asp*.55,.55),2.1);
  col*=1.-.3*exp(-dot(cq,cq)*1.6);
  col=1.-exp(-col*1.35);
  /* vignette */
  col*=smoothstep(1.25,.25,length(uv*vec2(.75,1.05)));
  col+=(h2(gl_FragCoord.xy+fract(t*.37)*91.)-.5)*.018;
  gl_FragColor=vec4(max(col,0.),1.);
}`;
  function sh(type, src) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { return null; }
    return s;
  }
  const v = sh(gl.VERTEX_SHADER, vs), f = sh(gl.FRAGMENT_SHADER, fs);
  if (!v || !f) return;
  const pr = gl.createProgram(); gl.attachShader(pr, v); gl.attachShader(pr, f); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uR = gl.getUniformLocation(pr, 'R'), uT = gl.getUniformLocation(pr, 'T'), uM = gl.getUniformLocation(pr, 'M');

  let W = 0, H = 0;
  function size() {
    const r = hero.getBoundingClientRect();
    const scale = r.width > 1200 ? 0.6 : r.width > 700 ? 0.7 : 0.8; /* everything is soft: render low-res, upscale */
    W = Math.max(2, Math.round(r.width * scale)); H = Math.max(2, Math.round(r.height * scale));
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    gl.viewport(0, 0, W, H);
  }
  size();
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  if (fine && !reduce) {
    window.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width - 0.5; mouse.ty = -((e.clientY - r.top) / r.height - 0.5);
    }, { passive: true });
  }
  const t0 = performance.now();
  let raf = 0, visible = true;
  function draw(now) {
    const t = reduce ? 24.0 : (now - t0) / 1000;
    mouse.x += (mouse.tx - mouse.x) * 0.05; mouse.y += (mouse.ty - mouse.y) * 0.05;
    gl.uniform2f(uR, W, H); gl.uniform1f(uT, t); gl.uniform2f(uM, mouse.x, mouse.y);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function loop(now) { draw(now); raf = (visible && !document.hidden && !reduce) ? requestAnimationFrame(loop) : 0; }
  function start() { if (!raf && !reduce) raf = requestAnimationFrame(loop); }
  draw(performance.now());
  cv.classList.add('on');
  start();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((en) => { visible = en[0].isIntersecting; if (visible) start(); }).observe(hero);
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) start(); });
  let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { size(); draw(performance.now()); }, 120); });
  cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); cancelAnimationFrame(raf); raf = 0; cv.classList.remove('on'); });
}

/* ---------------- typing hint in the finder tile ---------------- */
const typeEl = $('[data-type]');
if (typeEl && !reduce) {
  const words = ['neon', 'kutu harf', 'fuar standı', 'maket', '3D tasarım', 'araç giydirme', 'web sitesi'];
  let wi = 0, ci = words[0].length, del = true;
  setInterval(() => {
    const w = words[wi];
    if (del) { ci--; if (ci <= 0) { del = false; wi = (wi + 1) % words.length; } }
    else { ci++; if (ci >= words[wi].length) { del = true; ci = words[wi].length + 8; } }
    typeEl.textContent = words[wi].slice(0, clamp(ci, 0, words[wi].length));
  }, 110);
}

/* =====================================================================
   GECE TESTİ — sign type switcher (index)
   ===================================================================== */
const demo = $('[data-demo]');
if (demo) {
  const tabs = $$('.demo-tabs .row', demo);
  const fac = $('.fac', demo);
  const dim = $('[data-d-dim]', demo), grp = $('[data-d-grp]', demo), list = $('[data-d-list]', demo), link = $('[data-d-link]', demo);
  const DUR = 5200;
  let cur = 0, timer = 0, inView = false, user = false;
  demo.style.setProperty('--dur', DUR + 'ms');
  function set(i, focus) {
    cur = (i + tabs.length) % tabs.length;
    tabs.forEach((t, k) => {
      const on = k === cur;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    const t = tabs[cur];
    /* restart the progress bar animation */
    const bar = $('.bar', t); if (bar) { bar.style.display = 'none'; void bar.offsetWidth; bar.style.display = ''; }
    fac.setAttribute('data-v', String(cur));
    dim.textContent = t.dataset.dim;
    grp.textContent = t.dataset.grp;
    link.href = t.dataset.href;
    list.innerHTML = t.dataset.prods.split('|').map((p) => '<li>' + esc(p) + '</li>').join('');
    [grp.parentNode, list].forEach((n) => { n.classList.remove('swap'); void n.offsetWidth; n.classList.add('swap'); });
    if (focus) t.focus();
  }
  function schedule() {
    clearTimeout(timer);
    if (user || reduce || !inView) { demo.classList.add('paused'); return; }
    demo.classList.remove('paused');
    timer = setTimeout(() => { set(cur + 1); schedule(); }, DUR);
  }
  tabs.forEach((t, k) => {
    t.addEventListener('click', () => { user = true; set(k); schedule(); });
    t.addEventListener('keydown', (e) => {
      const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (dir) { e.preventDefault(); user = true; set(cur + dir, true); schedule(); }
    });
  });
  tabs.forEach((t, k) => { t.tabIndex = k === 0 ? 0 : -1; });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((en) => {
      const was = inView; inView = en[0].isIntersecting;
      if (inView && !was) { set(cur); schedule(); } else if (!inView) { clearTimeout(timer); }
    }, { threshold: 0.35 }).observe(demo);
  }
  if (reduce) demo.classList.add('paused');
}

/* =====================================================================
   HİZMET BULUCU — command palette
   ===================================================================== */
const finder = $('#bulucu');
if (finder) initFinder(finder);

function initFinder(root) {
  const q = $('#q', root), res = $('#results', root), pv = $('.preview', root), count = $('[data-count]', root), clr = $('.clear', root);
  const chips = $$('.chip', root);
  const G = SV.map((g, i) => ({ i, name: g[0], desc: g[1], prods: g[2], id: slug(g[0]), hay: norm(g[0] + ' ' + g[1] + ' ' + g[2].join(' ')), nname: norm(g[0]) }));
  let rows = [], active = 0, toks = [];
  const mobile = window.matchMedia('(max-width: 860px)');

  function hl(text) {
    if (!toks.length) return esc(text);
    const n = norm(text); const marks = new Array(text.length).fill(false);
    toks.forEach((t) => { let k = n.indexOf(t); while (k > -1) { for (let j = k; j < k + t.length; j++) marks[j] = true; k = n.indexOf(t, k + t.length); } });
    let out = '', open = false;
    Array.from(text).forEach((c, j) => {
      if (marks[j] && !open) { out += '<mark>'; open = true; }
      if (!marks[j] && open) { out += '</mark>'; open = false; }
      out += esc(c);
    });
    return out + (open ? '</mark>' : '');
  }
  const pad = (n) => String(n + 1).padStart(2, '0');

  function search() {
    const raw = q.value.trim();
    toks = norm(raw).split(/\s+/).filter(Boolean);
    root.classList.toggle('has-q', raw.length > 0);
    chips.forEach((c) => c.setAttribute('aria-pressed', String(norm(c.dataset.q) === norm(raw))));
    rows = [];
    if (!toks.length) {
      G.forEach((g) => rows.push({ type: 'g', g }));
    } else {
      const gm = G.filter((g) => toks.every((t) => g.hay.includes(t)));
      gm.sort((a, b) => (toks.every((t) => b.nname.includes(t)) ? 1 : 0) - (toks.every((t) => a.nname.includes(t)) ? 1 : 0));
      gm.forEach((g) => rows.push({ type: 'g', g }));
      G.forEach((g) => g.prods.forEach((p) => { if (toks.every((t) => norm(p).includes(t))) rows.push({ type: 'p', g, p }); }));
    }
    active = 0;
    render();
  }

  function render() {
    const nG = rows.filter((r) => r.type === 'g').length, nP = rows.length - nG;
    count.textContent = !toks.length ? G.length + ' grup · ' + G.reduce((a, g) => a + g.prods.length, 0) + ' ürün' : nG + ' grup · ' + nP + ' ürün';
    if (!rows.length) {
      const m = 'Merhaba, "' + q.value.trim() + '" yaptırmak istiyorum. Yapabilir misiniz?';
      res.innerHTML = '<div class="empty"><p><b>“' + esc(q.value.trim()) + '”</b> için listede bir sonuç yok. Büyük ihtimalle yine de yapıyoruz; bir mesajla soralım.</p>' +
        '<a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="' + esc(waURL(m)) + '">WhatsApp’tan sorun</a></div>';
      pv.innerHTML = '';
      q.removeAttribute('aria-activedescendant');
      return;
    }
    let html = '', lastType = '';
    rows.forEach((r, k) => {
      if (r.type !== lastType) {
        html += '<div class="res-h" role="presentation"><span>' + (r.type === 'g' ? (toks.length ? 'Hizmet grupları' : 'Tüm hizmet grupları') : 'Ürünler') + '</span><span>' + (r.type === 'g' ? 'Ürün' : 'Grup') + '</span></div>';
        lastType = r.type;
      }
      const g = r.g;
      if (r.type === 'g') {
        let sub = g.desc;
        if (toks.length && !toks.every((t) => g.nname.includes(t))) {
          const hits = g.prods.filter((p) => toks.every((t) => norm(p).includes(t)));
          if (hits.length) sub = 'Eşleşen: ' + hits.slice(0, 3).join(', ');
        }
        html += '<button type="button" class="row" role="option" id="opt-' + k + '" data-k="' + k + '"><span class="rk">' + pad(g.i) + '</span><span class="rt"><b>' + hl(g.name) + '</b><small>' + hl(sub) + '</small></span><span class="rm"><span>' + g.prods.length + ' ürün</span><span class="kbd">↵</span></span></button>';
      } else {
        html += '<button type="button" class="row" role="option" id="opt-' + k + '" data-k="' + k + '"><span class="rk">' + pad(g.i) + '</span><span class="rt"><b>' + hl(r.p) + '</b><small>' + esc(g.name) + '</small></span><span class="rm"><span>ürün</span><span class="kbd">↵</span></span></button>';
      }
    });
    res.innerHTML = html;
    res.scrollTop = 0;
    setActive(0, false);
  }

  function setActive(k, scroll) {
    if (!rows.length) return;
    active = clamp(k, 0, rows.length - 1);
    $$('.row', res).forEach((b) => { const on = +b.dataset.k === active; b.classList.toggle('active', on); b.setAttribute('aria-selected', String(on)); });
    const el = $('#opt-' + active, res);
    q.setAttribute('aria-activedescendant', 'opt-' + active);
    if (scroll && el) {
      const top = el.offsetTop, bot = top + el.offsetHeight;
      if (top < res.scrollTop + 36) res.scrollTop = top - 36;
      else if (bot > res.scrollTop + res.clientHeight - 8) res.scrollTop = bot - res.clientHeight + 8;
    }
    preview();
  }

  let lastPv = '';
  function preview() {
    const r = rows[active]; if (!r) return;
    const g = r.g;
    const key = g.i + '|' + (r.p || '') + '|' + toks.join(' ');
    if (key === lastPv) return; lastPv = key;
    const isHit = (p) => r.type === 'p' ? p === r.p : (toks.length && toks.every((t) => norm(p).includes(t)));
    const msg = r.type === 'p' ? 'Merhaba, "' + r.p + '" (' + g.name + ') için teklif almak istiyorum.' : 'Merhaba, "' + g.name + '" için teklif almak istiyorum.';
    pv.innerHTML =
      '<div class="pv-top"><span class="badge">Grup ' + pad(g.i) + ' / 13</span><span class="note">' + g.prods.length + ' ürün</span></div>' +
      '<h3>' + esc(g.name) + '</h3><p class="pv-d">' + esc(g.desc) + '</p>' +
      '<ul class="pv-list">' + g.prods.map((p) => '<li' + (isHit(p) ? ' class="hit"' : '') + '>' + esc(p) + '</li>').join('') + '</ul>' +
      '<div class="pv-acts"><a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="' + esc(waURL(msg)) + '">Bu iş için teklif al</a>' +
      '<a class="btn btn-ghost btn-sm" href="#' + g.id + '" data-go="' + g.i + '">Bölüme git <span class="kbd">↵</span></a></div>';
    if (!reduce) { pv.classList.remove('swap'); void pv.offsetWidth; pv.classList.add('swap'); }
  }

  function go(gi) {
    const sec = document.getElementById(G[gi].id);
    if (!sec) return;
    sec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    try { history.replaceState(null, '', '#' + G[gi].id); } catch (_) {}
    sec.classList.add('in');
    sec.classList.remove('flash'); void sec.offsetWidth; sec.classList.add('flash');
    setTimeout(() => sec.classList.remove('flash'), 1800);
  }

  q.addEventListener('input', search);
  q.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1, true); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1, true); }
    else if (e.key === 'Enter') { e.preventDefault(); if (rows[active]) go(rows[active].g.i); }
    else if (e.key === 'Escape') { if (q.value) { e.preventDefault(); q.value = ''; search(); } else q.blur(); }
  });
  res.addEventListener('mousemove', (e) => { const b = e.target.closest('.row'); if (b && +b.dataset.k !== active) setActive(+b.dataset.k, false); });
  res.addEventListener('click', (e) => { const b = e.target.closest('.row'); if (!b) return; setActive(+b.dataset.k, false); go(rows[+b.dataset.k].g.i); });
  pv.addEventListener('click', (e) => { const a = e.target.closest('[data-go]'); if (a) { e.preventDefault(); go(+a.dataset.go); } });
  clr.addEventListener('click', () => { q.value = ''; search(); q.focus(); });
  chips.forEach((c) => c.addEventListener('click', () => {
    q.value = c.getAttribute('aria-pressed') === 'true' ? '' : c.dataset.q;
    search();
    if (!mobile.matches) q.focus();
  }));
  search();
  if (location.hash === '#bulucu' && fine) setTimeout(() => q.focus({ preventScroll: true }), 300);
}

/* ---------------- catalog: sticky index highlight ---------------- */
const idx = $('.cat-idx');
if (idx && 'IntersectionObserver' in window) {
  const links = $$('a[href^="#"]', idx);
  const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const ol = $('ol', idx);
  let curA = null;
  const io = new IntersectionObserver((ents) => {
    ents.forEach((en) => {
      if (!en.isIntersecting) return;
      const a = map.get(en.target.id); if (!a || a === curA) return;
      curA && curA.classList.remove('on');
      a.classList.add('on'); curA = a;
      if (ol.scrollWidth > ol.clientWidth + 4) ol.scrollTo({ left: a.parentNode.offsetLeft - 24, behavior: reduce ? 'auto' : 'smooth' });
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  $$('.grp').forEach((g) => io.observe(g));
  idx.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const sec = document.getElementById(a.getAttribute('href').slice(1)); if (!sec) return;
    e.preventDefault();
    sec.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    try { history.replaceState(null, '', a.getAttribute('href')); } catch (_) {}
  });
}

/* =====================================================================
   HAKKIMIZDA — pinned 4-step sequence (kaydırdıkça değişen)
   ===================================================================== */
const seq = $('[data-seq]');
if (seq) {
  const steps = $$('.seq-step', seq), bars = $$('.seq-bars i', seq), stage = $('.stage', seq);
  const nEl = $('[data-seq-n]', seq), tEl = $('[data-seq-t]', seq), cap = $('[data-cap]', seq);
  const TAGS = ['KEŞİF', 'TASARIM', 'İMALAT', 'MONTAJ'];
  const CAPS = ['Cephe · ölçü', 'Çizim · fiyat', 'Atölye · LED test', 'Teslim · ışık açık'];
  let cur = -1;
  scrollers.push((vh) => {
    const r = seq.getBoundingClientRect();
    const span = Math.max(1, r.height - vh);
    const p = clamp(-r.top / span, 0, 1);
    const s = Math.min(3, Math.floor(p * 4 + 0.0001));
    bars.forEach((b, i) => b.style.setProperty('--p', clamp(p * 4 - i, 0, 1).toFixed(3)));
    if (s === cur) return;
    cur = s;
    steps.forEach((el, i) => { el.classList.toggle('on', i === s); el.classList.toggle('past', i < s); el.setAttribute('aria-hidden', String(i !== s)); });
    stage.setAttribute('data-s', String(s));
    nEl.textContent = '0' + (s + 1); tEl.textContent = TAGS[s]; cap.textContent = CAPS[s];
  });
}

/* =====================================================================
   İLETİŞİM — quote form → prefilled WhatsApp (never claims "sent")
   ===================================================================== */
const form = $('#quote');
if (form) {
  const win = form.closest('.form-win');
  const fAd = $('#f-ad'), fTel = $('#f-tel'), fHiz = $('#f-hiz'), fNot = $('#f-not');
  const okName = () => fAd.value.trim().length >= 2;
  const okTel = () => fTel.value.replace(/\D/g, '').length >= 10;
  function mark(inp, ok) { const f = inp.closest('.field'); f.classList.toggle('bad', !ok); inp.setAttribute('aria-invalid', String(!ok)); }
  fAd.addEventListener('input', () => { if (fAd.closest('.field').classList.contains('bad')) mark(fAd, okName()); });
  fTel.addEventListener('input', () => { if (fTel.closest('.field').classList.contains('bad')) mark(fTel, okTel()); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const a = okName(), b = okTel();
    mark(fAd, a); mark(fTel, b);
    if (!a) { fAd.focus(); return; }
    if (!b) { fTel.focus(); return; }
    let msg = 'Merhaba Bilsen Reklam, teklif almak istiyorum.\n\nAd soyad: ' + fAd.value.trim() + '\nTelefon: ' + fTel.value.trim() + '\nHizmet: ' + fHiz.value;
    if (fNot.value.trim()) msg += '\nNot: ' + fNot.value.trim();
    $('[data-preview]', win).textContent = msg;
    $('[data-send]', win).href = waURL(msg);
    win.classList.add('sent');
    const h = $('.done h2', win); h && h.focus({ preventScroll: true });
    win.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  });
  $('[data-edit]', win).addEventListener('click', () => { win.classList.remove('sent'); fAd.focus(); });
}

onScroll();
})();

/* img.ok-init */
document.querySelectorAll('img[loading="lazy"]').forEach(function(i){if(i.complete&&i.naturalWidth)i.classList.add('ok')});
