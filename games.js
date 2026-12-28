/* ================= ألعاب حروفي ================= */
const rnd = n => Math.floor(Math.random() * n);
const shuffle = a => a.slice().sort(() => Math.random() - 0.5);
const pickN = (a, n) => shuffle(a).slice(0, n);
const POOL = () => LETTERS.filter(l => l.words && l.words.length);
const DIGITS = ['١','٢','٣','٤','٥'];
let stage = null;
/* مؤقت الانتقال للجولة اللي بعدها — بيتلغي لو الطفل خرج من اللعبة */
let stepTimer = null;
function scheduleStep(fn, ms){
  if(stepTimer){ clearTimeout(stepTimer); }
  stepTimer = setTimeout(() => { stepTimer = null; fn(); }, ms);
}
function cancelStep(){
  if(stepTimer){ clearTimeout(stepTimer); stepTimer = null; }
}

const GAME_LIST = [
  { id:'pick',  name:'اختاري الحرف', cap:'اسمعي الاسم', color:'#ff8a3d' },
  { id:'match', name:'وصّلي',        cap:'حرف وصورة',   color:'#4ec3a6' },
  { id:'order', name:'الحرف الناقص', cap:'رتّبي الحروف', color:'#f2b01e' },
  { id:'count', name:'عدّي الحروف',  cap:'كام حرف؟',    color:'#6aa9f0' },
  { id:'odd',   name:'الحرف الغريب', cap:'مين المختلف؟', color:'#ef6a8a' },
  { id:'first', name:'أول حرف',      cap:'أول حرف في الكلمة', color:'#9b7fe0' },
];

function renderGames(){
  cancelStep();
  view = 'games'; backBtn.classList.remove('hidden'); titleEl.textContent = 'ألعاب';
  screenEl.innerHTML = '<div class="hintline">اختاري لعبة يا كارما</div><div class="grid" style="grid-template-columns:repeat(2,1fr);gap:12px">' +
    GAME_LIST.map(g => '<button class="tile" data-game="' + g.id + '" style="aspect-ratio:1.15;background:' + g.color +
      ';color:#fff;flex-direction:column;gap:2px">' +
      '<span style="font-size:clamp(20px,5.6vw,26px)">' + g.name + '</span>' +
      '<span style="font-size:13px;font-weight:600;opacity:.9">' + g.cap + '</span></button>').join('') + '</div>';
  screenEl.querySelectorAll('.tile').forEach(b => b.addEventListener('click', () => startGame(b.dataset.game)));
  paintStars();
}

function startGame(kind){
  cancelStep();
  backBtn.classList.remove('hidden');
  screenEl.innerHTML = '<div class="stage" id="stage"></div>';
  stage = document.getElementById('stage');
  const g = { kind: kind, round: 0, total: 5, correct: 0 };
  const step = () => {
    window.scrollTo(0, 0);
    if(g.round >= g.total) return endGame(g);
    g.round++;
    GAMES[kind](g, step);
  };
  step();
}

function endGame(g){
  win(); addStar(2); g.correct++;
  screenEl.innerHTML = '<div class="stage" id="stage"></div>';
  stage = document.getElementById('stage');
  stage.innerHTML =
    '<div class="card center win" style="padding:22px 16px">' +
      '<img src="karma.png" alt="كارما">' +
      '<div style="font-size:40px;color:#f2b01e;letter-spacing:6px">★ ★ ★</div>' +
      '<h2 style="margin:10px 0 4px">أحسنتِ يا كارما!</h2>' +
      '<div class="hintline">لعبتِ ' + g.total + ' مرات وخدتي نجوم</div>' +
    '</div>' +
    '<div class="row"><button class="btn main" id="again">تاني</button>' +
    '<button class="btn alt" id="toHome">الحروف</button></div>';
  feedback('ok');
  document.getElementById('again').addEventListener('click', () => startGame(g.kind));
  document.getElementById('toHome').addEventListener('click', () => renderHome());
  paintStars();
}


/* عند لمس أي حرف بنقول اسمه فورًا */
function sayTappedLetter(id){
  const l = LETTERS.find(x => x.id === id);
  if(l) playOne(letterAudio(l.id), l.name);
}
/* عند لمس أي صورة بنقول اسمها فورًا */
function sayTappedWord(id, index){
  const l = LETTERS.find(x => x.id === id);
  if(!l) return;
  const i = index || 0;
  const w = l.words[i];
  if(w) playOne(wordAudio(l.id, i), w.w);
}

const GAMES = {};

/* 1) اختاري الحرف: اسمع الاسم واختاري الحرف */
GAMES.pick = (g, step) => {
  const pool = POOL();
  const target = pool[rnd(pool.length)];
  const opts = shuffle([target, ...pickN(pool.filter(l => l.id !== target.id), 3)]);
  titleEl.textContent = 'اختاري الحرف';
  stage.innerHTML = '<div class="prompt">وين حرف ' + target.name + '؟<small>اسمعي الاسم واختاري</small></div>' +
    '<div class="choices">' + opts.map(o => '<button class="choice" data-id="' + o.id + '">' + o.char + '</button>').join('') + '</div>';
  const items = [];
  if(g.round === 1) items.push({ src: questionAudio('pick'), text: 'وين حرف ' + target.name + '؟' });
  items.push({ src: letterAudio(target.id), text: target.name },
             { src: wordAudio(target.id, 0), text: target.words[0].w });
  playSeq(items);
  stage.querySelectorAll('.choice').forEach(b => b.addEventListener('click', () => {
    sayTappedLetter(b.dataset.id);
    if(b.dataset.id === target.id){
      b.classList.add('good'); addStar(1); g.correct++;
      playSeq([{src: fbSrc('ok')}, {src: wordAudio(target.id, 0), text: target.words[0].w}]);
      scheduleStep(step, 2200);
    } else { b.classList.add('wrong'); feedback('no'); setTimeout(() => b.classList.remove('wrong'), 420); }
  }));
};

/* 2) وصّلي: اضغطي الحرف ثم صورته */
GAMES.match = (g, step) => {
  const picks = pickN(POOL(), 3);
  const left = shuffle(picks), right = shuffle(picks);
  const matched = new Set();
  let sel = null;
  const clearSel = () => {
    stage.querySelectorAll('.sel').forEach(x => x.classList.remove('sel'));
    sel = null;
  };
  titleEl.textContent = 'وصّلي';
  stage.innerHTML = '<div class="prompt">وصّلي الحرف بالصورة<small>اضغطي الحرف ثم الصورة</small></div>' +
    '<div class="match"><div class="mcol">' +
      left.map(l => '<button class="mitem letter" data-l="' + l.id + '">' + l.char + '</button>').join('') +
    '</div><div class="mcol">' +
      right.map(l => { const w = l.words[0]; return '<button class="mitem" data-w="' + l.id + '">' + picSVG(w.pic) + '<span class="w">' + w.w + '</span></button>'; }).join('') +
    '</div></div>';
  if(g.round === 1) playSeq([{ src: questionAudio('match'), text: 'وصّلي الحرف بالصورة' }]);
  stage.querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', () => {
    if(matched.has(b.dataset.l)) return;              /* حرف اتوصل خلاص — بنتجاهله */
    if(b.classList.contains('locked')) return;
    clearSel();
    b.classList.add('sel');
    sel = b.dataset.l;
    beep(660, 0, 0.09);
    sayTappedLetter(sel);
  }));
  stage.querySelectorAll('[data-w]').forEach(b => b.addEventListener('click', () => {
    if(matched.has(b.dataset.w)) return;              /* صورة اتوصلت خلاص — بنتجاهلها */
    if(b.classList.contains('locked')) return;
    sayTappedWord(b.dataset.w, 0);
    if(!sel) { beep(440, 0, 0.09); return; }
    if(b.dataset.w === sel){
      const id = sel;
      matched.add(id);
      const lb = stage.querySelector('[data-l="' + id + '"]');
      b.classList.add('locked');
      if(lb) lb.classList.add('locked');
      const l = LETTERS.find(x => x.id === id);
      addStar(1); g.correct++;
      feedback('ok');                      /* الكلمة اتقالت عند لمس الصورة — منكررهاش */
      clearSel();
      if(matched.size === 3) scheduleStep(step, 2600);
    } else {
      b.classList.add('bad'); feedback('no'); setTimeout(() => b.classList.remove('bad'), 420);
    }
  }));
};

/* 3) الحرف الناقص: ترتيب الحروف */
GAMES.order = (g, step) => {
  const i = rnd(Math.max(1, LETTERS.length - 4));
  const run = LETTERS.slice(i, i + 4);
  const hide = rnd(4);
  const ans = run[hide];
  const others = pickN(LETTERS.filter(l => !run.some(r => r.id === l.id)), 3);
  const opts = shuffle([ans, ...others]);
  titleEl.textContent = 'الحرف الناقص';
  stage.innerHTML = '<div class="prompt">مين الحرف الناقص؟<small>شوفي الترتيب واختاري</small></div>' +
    '<div class="card" style="display:flex;gap:8px;justify-content:center;padding:12px">' +
      run.map((l, k) => '<div style="flex:1;aspect-ratio:1;border-radius:18px;display:flex;align-items:center;justify-content:center;' +
        'font-size:clamp(30px,10vw,44px);font-weight:800;background:' + (k === hide ? '#fff3cc' : '#fff') +
        ';border:3px dashed ' + (k === hide ? '#f2b01e' : '#f0e2d3') + '">' + (k === hide ? '؟' : l.char) + '</div>').join('') +
    '</div>' +
    '<div class="choices" style="grid-template-columns:repeat(4,1fr);gap:10px">' +
      opts.map(o => '<button class="choice" data-id="' + o.id + '" style="font-size:clamp(34px,11vw,52px)">' + o.char + '</button>').join('') +
    '</div>';
  const orderItems = run.filter((x, k) => k !== hide).map(x => ({ src: letterAudio(x.id), text: x.name }));
  if(g.round === 1) orderItems.push({ src: questionAudio('order'), text: 'مين الحرف الناقص؟' });
  playSeq(orderItems);
  stage.querySelectorAll('.choice').forEach(b => b.addEventListener('click', () => {
    sayTappedLetter(b.dataset.id);
    if(b.dataset.id === ans.id){
      b.classList.add('good'); addStar(1); g.correct++;
      feedback('ok');                      /* اسم الحرف اتقال عند اللمس */
      scheduleStep(step, 2200);
    } else { b.classList.add('wrong'); feedback('no'); setTimeout(() => b.classList.remove('wrong'), 420); }
  }));
};

/* 4) عدّي الحروف */
GAMES.count = (g, step) => {
  const pool = POOL();
  const l = pool[rnd(pool.length)];
  const n = 2 + rnd(4);
  const wrongs = [1,2,3,4,5].filter(x => x !== n);
  const opts = shuffle([n, ...pickN(wrongs, 3)]);
  titleEl.textContent = 'عدّي الحروف';
  stage.innerHTML = '<div class="prompt">كام حرف ' + l.name + '؟<small>عدّي واختاري الرقم</small></div>' +
    '<div class="card" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:14px">' +
      Array.from({length:n}, () => '<div style="width:clamp(52px,15vw,74px);aspect-ratio:1;border-radius:18px;background:#fff3cc;' +
        'display:flex;align-items:center;justify-content:center;font-size:clamp(28px,9vw,40px);font-weight:800;color:#b07d10">' + l.char + '</div>').join('') +
    '</div>' +
    '<div class="choices" style="grid-template-columns:repeat(4,1fr);gap:10px">' +
      opts.map(x => '<button class="choice" data-n="' + x + '" style="font-size:clamp(34px,11vw,52px)">' + DIGITS[x-1] + '</button>').join('') +
    '</div>';
  const countItems = [{ src: letterAudio(l.id), text: l.name }];
  if(g.round === 1) countItems.push({ src: questionAudio('count'), text: 'كام حرف؟' });
  playSeq(countItems);
  stage.querySelectorAll('.choice').forEach(b => b.addEventListener('click', () => {
    const tapped = +b.dataset.n;
    playOne(numberAudio(tapped), NUM_WORDS[tapped]);
    if(tapped === n){
      b.classList.add('good'); addStar(1); g.correct++;
      const count = [];
      for(let k = 1; k <= n; k++) count.push({ src: numberAudio(k), text: NUM_WORDS[k], rate: 1.2 });
      playSeq(count.concat([{ src: fbSrc('ok') }]), () => scheduleStep(step, 500));
    } else { b.classList.add('wrong'); feedback('no'); setTimeout(() => b.classList.remove('wrong'), 420); }
  }));
};

/* 5) الحرف الغريب */
GAMES.odd = (g, step) => {
  const pool = POOL();
  const same = pool[rnd(pool.length)];
  const diff = pickN(pool.filter(l => l.id !== same.id), 1)[0];
  const opts = shuffle([same, same, same, diff]);
  titleEl.textContent = 'الحرف الغريب';
  stage.innerHTML = '<div class="prompt">مين الحرف اللي مش زي التانيين؟<small>بصّي كويس واختاري</small></div>' +
    '<div class="choices">' + opts.map(o => '<button class="choice" data-id="' + o.id + '">' + o.char + '</button>').join('') + '</div>';
  const oddItems = [];
  if(g.round === 1) oddItems.push({ src: questionAudio('odd'), text: 'مين الحرف اللي مش زي التانيين؟' });
  oddItems.push({ src: letterAudio(same.id), text: same.name });
  playSeq(oddItems);
  stage.querySelectorAll('.choice').forEach((b, k) => b.addEventListener('click', () => {
    sayTappedLetter(b.dataset.id);
    if(opts[k].id === diff.id){
      b.classList.add('good'); addStar(1); g.correct++;
      feedback('ok');                      /* اسم الحرف اتقال عند اللمس */
      scheduleStep(step, 2200);
    } else { b.classList.add('wrong'); feedback('no'); setTimeout(() => b.classList.remove('wrong'), 420); }
  }));
};

/* 6) أول حرف في الكلمة */
GAMES.first = (g, step) => {
  const pool = POOL().filter(l => l.words.length);
  const l = pool[rnd(pool.length)];
  const w = l.words[rnd(l.words.length)];
  const opts = shuffle([l, ...pickN(pool.filter(x => x.id !== l.id), 2)]);
  titleEl.textContent = 'أول حرف';
  stage.innerHTML = '<div class="prompt">' + w.w + '<small>الكلمة دي تبدأ بأي حرف؟</small></div>' +
    '<div class="card center" style="padding:14px"><button class="bigpic" id="wordPic" style="border:0;background:none;padding:0;display:block;margin:0 auto;width:min(52vw,200px)">' + picSVG(w.pic) + '</button></div>' +
    '<div class="choices" style="grid-template-columns:repeat(3,1fr);gap:10px">' +
      opts.map(o => '<button class="choice" data-id="' + o.id + '" style="font-size:clamp(38px,12vw,56px)">' + o.char + '</button>').join('') +
    '</div>';
  const firstItems = [{ src: wordAudio(l.id, l.words.indexOf(w)), text: w.w }];
  if(g.round === 1) firstItems.push({ src: questionAudio('first'), text: 'الكلمة دي تبدأ بأي حرف؟' });
  playSeq(firstItems);
  const picBtn = document.getElementById('wordPic');
  if(picBtn) picBtn.addEventListener('click', () => playOne(wordAudio(l.id, l.words.indexOf(w)), w.w));
  stage.querySelectorAll('.choice').forEach(b => b.addEventListener('click', () => {
    sayTappedLetter(b.dataset.id);
    if(b.dataset.id === l.id){
      b.classList.add('good'); addStar(1); g.correct++;
      playSeq([{src: fbSrc('ok')}, {src: soundAudio(l.id), text: l.char}]);   /* الاسم اتقال عند اللمس */
      scheduleStep(step, 2400);
    } else { b.classList.add('wrong'); feedback('no'); setTimeout(() => b.classList.remove('wrong'), 420); }
  }));
};
