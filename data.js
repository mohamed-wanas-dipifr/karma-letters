/* ============================================================
   بيانات تطبيق كارما للحروف العربية
   كل المحتوى هنا: الحروف، كلمات كل حرف، الصور، وملفات الصوت.
   لتعديل الحروف: عدّل مصفوفة LETTERS فقط، وحدّث الصور في pictures.js.
   ============================================================ */

const LETTERS = [
  { id:'alef',  char:'أ', name:'أَلِف',   words:[{w:'أَرْنَب',pic:'rabbit'},{w:'أَسَد',pic:'lion'},{w:'أُذُن',pic:'ear'},{w:'أَب',pic:'father'}] },
  { id:'ba',    char:'ب', name:'بَاء',     words:[{w:'بَطَّة',pic:'duck'},{w:'بَيْت',pic:'house'},{w:'بُرْتُقَال',pic:'orange'},{w:'بَطِّيخ',pic:'watermelon'}] },
  { id:'ta',    char:'ت', name:'تَاء',     words:[{w:'تُفَّاحَة',pic:'apple'},{w:'تِمْسَاح',pic:'crocodile'},{w:'تُوت',pic:'berries'}] },
  { id:'tha',   char:'ث', name:'ثَاء',     words:[{w:'ثَعْلَب',pic:'fox'}] },
  { id:'jeem',  char:'ج', name:'جِيم',     words:[{w:'جَمَل',pic:'camel'},{w:'جَزَر',pic:'carrot'},{w:'جَبَل',pic:'mountain'}] },
  { id:'haa',   char:'ح', name:'حَاء',     words:[{w:'حِمَار',pic:'donkey'},{w:'حِصَان',pic:'horse'},{w:'حُوت',pic:'whale'},{w:'حَمَامَة',pic:'dove'}] },
  { id:'kha',   char:'خ', name:'خَاء',     words:[{w:'خُبْز',pic:'bread'}] },
  { id:'dal',   char:'د', name:'دَال',     words:[{w:'دَجَاجَة',pic:'hen'},{w:'دُبّ',pic:'bear'}] },
  { id:'dhal',  char:'ذ', name:'ذَال',     words:[{w:'ذُرَة',pic:'corn'}] },
  { id:'ra',    char:'ر', name:'رَاء',     words:[{w:'رِيشَة',pic:'feather'},{w:'رُمَّان',pic:'pomegranate'},{w:'رَمْل',pic:'sand'}] },
  { id:'zay',   char:'ز', name:'زَاي',     words:[{w:'زَرَافَة',pic:'giraffe'}] },
  { id:'seen',  char:'س', name:'سِين',     words:[{w:'سَمَكَة',pic:'fish'},{w:'سُلَحْفَاة',pic:'turtle'}] },
  { id:'sheen', char:'ش', name:'شِين',     words:[{w:'شَمْس',pic:'sun'},{w:'شَجَرَة',pic:'tree'}] },
  { id:'sad',   char:'ص', name:'صَاد',     words:[{w:'صَارُوخ',pic:'rocket'}] },
  { id:'dad',   char:'ض', name:'ضَاد',     words:[{w:'ضِفْدَع',pic:'frog'}] },
  { id:'taa',   char:'ط', name:'طَاء',     words:[{w:'طَيَّارَة',pic:'plane'},{w:'طِفْل',pic:'child'},{w:'طَمَاطِم',pic:'tomato'}] },
  { id:'zaa',   char:'ظ', name:'ظَاء',     words:[{w:'ظَرْف',pic:'envelope'}] },
  { id:'ain',   char:'ع', name:'عَين',     words:[{w:'عِنَب',pic:'grapes'}] },
  { id:'ghain', char:'غ', name:'غَين',     words:[{w:'غَيْمَة',pic:'cloud'}] },
  { id:'fa',    char:'ف', name:'فَاء',     words:[{w:'فِيل',pic:'elephant'},{w:'فَرَاشَة',pic:'butterfly'},{w:'فَرَاوْلَة',pic:'strawberry'}] },
  { id:'qaf',   char:'ق', name:'قَاف',     words:[{w:'قِرْد',pic:'monkey'}] },
  { id:'kaf',   char:'ك', name:'كَاف',     words:[{w:'كَلْب',pic:'dog'}] },
  { id:'lam',   char:'ل', name:'لَام',     words:[{w:'لَيْمُون',pic:'lemon'},{w:'لُعْبَة',pic:'teddy'}] },
  { id:'meem',  char:'م', name:'مِيم',     words:[{w:'مَوْز',pic:'banana'}] },
  { id:'noon',  char:'ن', name:'نُون',     words:[{w:'نَحْلَة',pic:'bee'},{w:'نَمِر',pic:'tiger'}] },
  { id:'ha',    char:'ه', name:'هَاء',     words:[{w:'هِلَال',pic:'crescent'}] },
  { id:'waw',   char:'و', name:'وَاو',     words:[{w:'وَرْدَة',pic:'rose'}] },
  { id:'ya',    char:'ي', name:'يَاء',     words:[{w:'يَد',pic:'hand'}] },
];

/* مسارات الصوت: ارفع الملفات في نفس مجلد التطبيق بنفس هذه الأسماء.
   لو الملف غير موجود، التطبيق ينطق بالصوت المدمج في الموبايل تلقائيًا. */
function letterAudio(id){ return 'letter-' + id + '.m4a'; }   /* اسم الحرف */
function soundAudio(id){ return 'sound-' + id + '.m4a'; }      /* صوت الحرف */
function wordAudio(id, i){ return 'word-' + id + '-' + (i + 1) + '.m4a'; }

/* مقاطع صوت الكلمات اللي عندنا فعلًا (letter:index) — الباقي بيتنطق بصوت الموبايل */
const WORD_CLIPS = ["alef:1", "alef:2", "alef:3", "alef:4", "ba:1", "ba:2", "ba:3", "ba:4", "ta:1", "ta:2", "ta:3", "tha:1", "jeem:1", "jeem:2", "jeem:3", "haa:1", "haa:2", "haa:3", "haa:4", "kha:1", "dal:1", "dal:2", "dhal:1", "ra:1", "ra:2", "ra:3", "zay:1", "seen:1", "seen:2", "sheen:1", "sheen:2", "sad:1", "dad:1", "taa:1", "taa:2", "taa:3", "zaa:1", "ain:1", "ghain:1", "fa:1", "fa:2", "fa:3", "qaf:1", "kaf:1", "lam:1", "lam:2", "meem:1", "noon:1", "noon:2", "ha:1", "waw:1", "ya:1"];
function hasWordAudio(id, i){ return WORD_CLIPS.indexOf(id + ':' + (i + 1)) >= 0; }

/* الأرقام بصوت التطبيق */
const NUM_WORDS = ['', 'واحِد', 'اِثْنان', 'ثَلاثَة', 'أَرْبَعَة', 'خَمْسَة'];
function numberAudio(n){ return 'num' + n + '.m4a'; }

/* أسئلة الألعاب بصوت التطبيق */
function questionAudio(kind){ return 'q-' + kind + '.m4a'; }
