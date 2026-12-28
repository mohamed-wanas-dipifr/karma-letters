/* ================= منطق تطبيق حروفي ================= */
const BUILD = 23;   /* رقم النسخة — بيتغير مع كل تحديث */
const KEY = 'karma_letters_v1';
let prog = loadProgress();

function loadProgress(){
  try{ const p = JSON.parse(localStorage.getItem(KEY) || '{}');
    return { done: p.done || {}, stars: p.stars || 0 };
  }catch(e){ return { done:{}, stars:0 }; }
}
function saveProgress(){ try{ localStorage.setItem(KEY, JSON.stringify(prog)); }catch(e){} }

const screenEl = document.getElementById('screen');
const titleEl  = document.getElementById('title');
const backBtn  = document.getElementById('backBtn');
const starEl   = document.getElementById('starCount');
let view = 'home';

function paintStars(){ starEl.textContent = prog.stars; }
function go(fn){ window.scrollTo(0,0); fn(); paintStars(); }

backBtn.addEventListener('click', () => { stopSpeech(); renderHome(); });

/* ---------- الصوت ---------- */
let arVoice = null;
function pickVoice(){
  if(arVoice) return arVoice;
  try{
    const vs = speechSynthesis.getVoices() || [];
    arVoice = vs.find(v => /^ar(-|_)?(EG|SA)?/i.test(v.lang)) || vs.find(v => /^ar/i.test(v.lang)) || null;
  }catch(e){}
  return arVoice;
}
if('speechSynthesis' in window){ speechSynthesis.onvoiceschanged = () => { arVoice = null; pickVoice(); }; }

let curAudio = null;
let player = null;
function getPlayer(){
  if(!player){
    player = new Audio();
    player.preload = 'none';
    player.playsInline = true;
  }
  return player;
}
/* فتح الصوت في الموبايل من أول لمسة: صوت ساكت قصير، ومش بيلمس أي مقطع شغال */
const SILENT_WAV = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=';
let audioUnlocked = false;
function unlockAudio(){
  if(audioUnlocked) return;
  audioUnlocked = true;
  try{
    const p = getPlayer();
    if(p.dataset && p.dataset.unlocked) return;
    if(busy || q.length) return;              /* فيه صوت شغال، يبقى الصوت مفتوح أصلًا */
    p.muted = true;
    p.src = SILENT_WAV;
    const done = () => {
      try{ if(p.src.indexOf('data:') === 0){ p.pause(); p.currentTime = 0; } }catch(e){}
      p.muted = false;
      p.dataset.unlocked = '1';
    };
    const pr = p.play();
    if(pr && pr.then) pr.then(done).catch(() => { p.muted = false; });
    else done();
  }catch(e){}
}
document.addEventListener('pointerdown', unlockAudio, { once: true });
document.addEventListener('touchstart', unlockAudio, { once: true });

/* طابور الصوت: كل مقطع بيخلص للآخر قبل اللي بعده، ومفيش حاجة بتتقطع */
let q = [];
let busy = false;
let watchdog = null;
function clearWatch(){ if(watchdog){ clearTimeout(watchdog); watchdog = null; } }
function drain(){ if(!busy && q.length){ startItem(q.shift()); } }
function startItem(it){
  busy = true;
  let done = false;
  const a = getPlayer();
  curAudio = a;
  a.muted = false;
  try{ a.pause(); }catch(e){}
  const fin = () => {
    if(done) return;
    done = true;
    clearWatch();
    busy = false;
    setLoading(false);
    if(it.onDone) it.onDone();
    drain();
  };
  const playUrl = (u) => {
    if(done) return;
    a.onended = fin;
    a.onerror = () => { a.onerror = null; tts(it.text, fin); };
    try{
      a.src = u;
      a.currentTime = 0;
      try{ a.playbackRate = it.rate || 1; }catch(e){}
      const pr = a.play();
      if(pr && pr.catch) pr.catch(() => { a.onerror = null; tts(it.text, fin); });
    }catch(e){ a.onerror = null; tts(it.text, fin); }
    clearWatch();
    watchdog = setTimeout(fin, 20000);
  };
  if(!it.src){
    tts(it.text, fin);
  }else{
    const cached = AUDIO_CACHE.get(it.src);
    if(cached){ playUrl(cached); }
    else{
      loadClip(it.src).then(playUrl).catch(() => tts(it.text, fin));
    }
  }
  clearWatch();
  watchdog = setTimeout(fin, 20000);
}

/* تحميل مقطع واحد عند الحاجة فقط، وبعدها يفضل في الذاكرة */
const LOADING = new Map();
function loadClip(src){
  const have = AUDIO_CACHE.get(src);
  if(have) return Promise.resolve(have);
  const running = LOADING.get(src);
  if(running) return running;
  setLoading(true);
  const p = fetch(src, { cache: 'force-cache' })
    .then(r => { if(!r.ok) throw new Error('missing'); return r.blob(); })
    .then(b => {
      const u = URL.createObjectURL(b);
      AUDIO_CACHE.set(src, u);
      LOADING.delete(src);
      setLoading(false);
      return u;
    })
    .catch(e => { LOADING.delete(src); setLoading(false); throw e; });
  LOADING.set(src, p);
  return p;
}

/* علامة صغيرة على الزرار اللي اتضغط لحد ما الصوت يجهز */
let lastTap = null;
document.addEventListener('pointerdown', (e) => {
  try{ lastTap = e.target.closest ? e.target.closest('button') : null; }catch(err){ lastTap = null; }
}, true);
function setLoading(on){
  if(!lastTap) return;
  try{ lastTap.classList.toggle('loading', !!on); }catch(e){}
}

function stopAll(){
  q = [];
  clearWatch();
  busy = false;
  try{ if(curAudio){ curAudio.onended = null; curAudio.onerror = null; curAudio.pause(); } }catch(e){}
  try{ speechSynthesis.cancel(); }catch(e){}
}
function stopSpeech(){ stopAll(); }

function tts(text, onDone){
  try{
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ar-SA'; u.rate = 0.82; u.pitch = 1.15;
    const v = pickVoice(); if(v) u.voice = v;
    let done = false;
    const fin = () => { if(done) return; done = true; if(onDone) onDone(); };
    u.onend = fin; u.onerror = fin;
    speechSynthesis.speak(u);
    setTimeout(fin, Math.min(9000, 700 + text.length * 130));
  }catch(e){ if(onDone) onDone(); }
}

/* يشغّل ملف الصوت، ولو الملف مش موجود ينطق بالصوت المدمج في الموبايل */
/* مخزن المقاطع اللي اتحمّلت: بنحمّل مقطع التشجيع بس في الأول، والباقي عند أول استخدام */
const AUDIO_CACHE = new Map();

function playOne(src, text, onDone, rate){
  const it = { src: src, text: text, onDone: onDone, rate: rate };
  if(busy || q.length){
    if(q.length < 10) q.push(it);
    else if(onDone) setTimeout(onDone, 0);
    return;
  }
  startItem(it);
}
function playSeq(items, done){
  let i = 0;
  const next = () => {
    if(i >= items.length){ if(done) done(); return; }
    const it = items[i++];
    if(!it) { next(); return; }
    playOne(it.src, it.text, next);
  };
  next();
}
function say(text, src){ playOne(src, text); }
function sayLetter(l){ playSeq([{src: letterAudio(l.id), text: l.name}, {src: soundAudio(l.id), text: l.char}]); }
function sayLetterAndWord(l, i){
  const w = l.words[i || 0];
  playSeq([{src: letterAudio(l.id), text: l.name}, {src: wordAudio(l.id, i || 0), text: w ? w.w : ''}]);
}

/* صوت التشجيع: ملفان للصح وملفان للخطأ، بالتبادل */
const FB = { ok:['ok1b.m4a','ok2b.m4a'], no:['try1b.m4a','try2b.m4a'], i:{ok:0,no:0} };
function fbSrc(kind){
  const list = FB[kind]; if(!list) return null;
  const src = list[FB.i[kind] % list.length]; FB.i[kind]++;
  return src;
}
function feedback(kind){
  const src = fbSrc(kind); if(!src) return;
  playOne(src, '');
}

/* مؤثرات صوتية بسيطة بدون ملفات */
let ac = null;
function ctx(){ if(!ac){ try{ ac = new (window.AudioContext || window.webkitAudioContext)(); }catch(e){} } return ac; }
function beep(freq, at, dur, type){
  const c = ctx(); if(!c) return;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type || 'sine'; o.frequency.value = freq;
  const t0 = c.currentTime + at;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(0.18, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + dur + 0.02);
}
function cheer(){ [523,659,784,1047].forEach((f,i) => beep(f, i*0.09, 0.18)); }
function softWrong(){ beep(330, 0, 0.16, 'triangle'); }
function win(){ [523,659,784,1047,1319].forEach((f,i) => beep(f, i*0.11, 0.22)); }

function addStar(n){
  prog.stars += (n || 1); saveProgress(); paintStars();
  const el = document.getElementById('starCount');
  el.animate([{transform:'scale(1)'},{transform:'scale(1.6)'},{transform:'scale(1)'}], {duration:420});
}

/* ---------- الشاشة الرئيسية ---------- */
function renderHome(){
  if(typeof cancelStep === 'function') cancelStep();
  view = 'home'; backBtn.classList.add('hidden'); titleEl.textContent = 'حروفي';
  const doneCount = Object.keys(prog.done).length;
  screenEl.innerHTML =
    '<div class="heroAva"><img src="karma.png" alt="كارما"></div>' +
    '<div class="hi2"><b>أهلاً كارما</b>' +
      '<span>اختاري حرفًا نتعلّمه — تعلّمنا ' + doneCount + ' من ' + LETTERS.length + '</span></div>' +
    '<div class="grid">' + LETTERS.map(l =>
      '<button class="tile" data-letter="' + l.id + '">' + l.char +
      (prog.done[l.id] ? '<span class="done">★</span>' : '') + '</button>').join('') + '</div>' +
    '<div class="row" style="margin-top:6px">' +
      '<button class="btn main" id="goGames" style="font-size:26px">ألعاب ⭐</button>' +
    '</div>' +
    '<div class="ver">نسخة ' + BUILD + '</div>';
  screenEl.querySelectorAll('.tile').forEach(b => b.addEventListener('click', () => renderLetter(b.dataset.letter)));
  document.getElementById('goGames').addEventListener('click', () => renderGames());
  paintStars();
}

/* ---------- شاشة الحرف ---------- */
function renderLetter(id){
  if(typeof cancelStep === 'function') cancelStep();
  view = 'letter'; backBtn.classList.remove('hidden');
  const l = LETTERS.find(x => x.id === id);
  titleEl.textContent = l.name;
  screenEl.innerHTML =
    '<div class="card">' +
      '<div class="letterHero"><div class="letterDisk">' +
        '<button class="letterBig" id="bigLetter" style="background:none;border:0;padding:0">' + l.char + '</button></div>' +
        '<div class="letterName">' + l.name + '</div>' +
      '</div>' +
      '<div class="row">' +
        '<button class="listen" id="listenName">اسم الحرف ★</button>' +
        '<button class="listen" id="listenSound" style="background:var(--e)">صوت الحرف ★</button>' +
      '</div>' +
    '</div>' +
    '<div class="words">' + l.words.map((w, i) =>
      '<button class="wordcard" data-i="' + i + '">' + picSVG(w.pic) +
      '<span><span class="w">' + w.w + '</span><span class="hint">اسمعي الكلمة</span></span></button>').join('') + '</div>' +
    '<div class="foot">' +
      '<button class="btn ok" id="doneLetter">' + (prog.done[l.id] ? '★ خلصناها' : 'خلصت الحرف ★') + '</button>' +
    '</div>';

  const sayName = () => playOne(letterAudio(l.id), l.name);
  const saySound = () => playOne(soundAudio(l.id), l.char);
  document.getElementById('listenName').addEventListener('click', sayName);
  document.getElementById('listenSound').addEventListener('click', saySound);
  document.getElementById('bigLetter').addEventListener('click', () => sayLetter(l));
  screenEl.querySelectorAll('.wordcard').forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.i, w = l.words[i];
    playOne(wordAudio(l.id, i), w.w);
    b.animate([{transform:'scale(1)'},{transform:'scale(1.04)'},{transform:'scale(1)'}], {duration:260});
  }));
  document.getElementById('doneLetter').addEventListener('click', (e) => {
    if(!prog.done[l.id]){ prog.done[l.id] = 1; addStar(1); feedback('ok'); }
    e.target.textContent = '★ خلصناها';
  });
  paintStars();
  sayLetter(l);
}

/* ---------- روابط داخلية للتجربة (لا تخرج من التطبيق) ---------- */
function routeFromHash(){
  const h = (location.hash || '').replace('#', '');
  if(h.indexOf('letter/') === 0){
    const id = h.split('/')[1];
    if(LETTERS.some(l => l.id === id)) return renderLetter(id);
  }
  if(h === 'games') return renderGames();
  if(h.indexOf('game/') === 0){ const k = h.split('/')[1]; if(GAMES[k]) return startGame(k); }
  renderHome();
}
window.addEventListener('hashchange', routeFromHash);

/* في الأول بنحمّل مقاطع التشجيع الأربعة بس — الباقي عند أول لمسة */
function preloadPraise(){
  [FB.ok[0], FB.ok[1], FB.no[0], FB.no[1]].forEach(src => { loadClip(src).catch(() => {}); });
}
preloadPraise();
