/* رسومات الحروف: كل صورة رسمة SVG بسيطة 100x100 (بدون أي صور خارجية) */
const PICS = {
horse: `
<ellipse cx="42" cy="60" rx="25" ry="15" fill="#c98b57"/>
<circle cx="24" cy="57" r="15" fill="#c98b57"/>
<circle cx="58" cy="57" r="14" fill="#c98b57"/>
<path d="M52 54 L58 30 L70 34 L64 58 Z" fill="#c98b57"/>
<path d="M60 20 Q52 32 51 48 L45 46 Q46 28 55 15 Z" fill="#7a4f2c"/>
<ellipse cx="76" cy="30" rx="16" ry="9" transform="rotate(18 76 30)" fill="#c98b57"/>
<ellipse cx="92" cy="37" rx="5" ry="6.5" fill="#d79a63"/>
<path d="M63 21 l-3 -10 l8 6 z" fill="#a06a3c"/>
<path d="M71 18 l4 -9 l4 9 z" fill="#a06a3c"/>
<path d="M64 19 q3 -6 7 -3 q-3 3 -3 7 z" fill="#7a4f2c"/>
<circle cx="74" cy="27" r="2.2" fill="#2b2b2b"/>
<circle cx="93" cy="35" r="1.5" fill="#8a5a34"/>
<path d="M84 41 q6 3 2 7" stroke="#8a5a34" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<rect x="26" y="68" width="7" height="20" rx="3" fill="#b57a4a"/>
<rect x="35" y="68" width="7" height="20" rx="3" fill="#b57a4a"/>
<rect x="55" y="68" width="7" height="20" rx="3" fill="#b57a4a"/>
<rect x="64" y="68" width="7" height="20" rx="3" fill="#b57a4a"/>
<rect x="25" y="86" width="9" height="4.5" rx="2" fill="#6b4425"/>
<rect x="34" y="86" width="9" height="4.5" rx="2" fill="#6b4425"/>
<rect x="54" y="86" width="9" height="4.5" rx="2" fill="#6b4425"/>
<rect x="63" y="86" width="9" height="4.5" rx="2" fill="#6b4425"/>
<path d="M18 52 Q4 58 7 76 Q9 86 1 88" stroke="#7a4f2c" stroke-width="7" fill="none" stroke-linecap="round"/>
`,
dove: `
<ellipse cx="50" cy="58" rx="22" ry="15" fill="#ffffff" stroke="#c8d3dc" stroke-width="2"/>
<circle cx="70" cy="38" r="11" fill="#ffffff" stroke="#c8d3dc" stroke-width="2"/>
<path d="M80 38 l9 3 -9 4z" fill="#f2b01e"/>
<circle cx="73" cy="35" r="1.8" fill="#2b2b2b"/>
<path d="M38 52 q14 -6 26 2 q-10 12 -26 6z" fill="#eef3f7" stroke="#c8d3dc" stroke-width="2"/>
<path d="M30 60 q-10 2 -14 10 q10 2 16 -4z" fill="#ffffff" stroke="#c8d3dc" stroke-width="2"/>
<path d="M60 70 l-2 8 M68 70 l2 8" stroke="#f2b01e" stroke-width="3" stroke-linecap="round"/>
`,
plane: `
<path d="M50 8 q9 7 9 19 v9 l25 15 v9 l-25 -8 v13 l9 8 v6 l-18 -5 -18 5 v-6 l9 -8 v-13 l-25 8 v-9 l25 -15 v-9 q0 -12 9 -19z" fill="#8fc0f0" stroke="#5f93c9" stroke-width="2" stroke-linejoin="round"/>
<circle cx="50" cy="26" r="4.5" fill="#ffffff"/>
<path d="M50 40 v14" stroke="#ffffff" stroke-width="2" opacity=".7"/>
`,
rabbit: `
<ellipse cx="41" cy="30" rx="6" ry="16" fill="#fff" stroke="#b9c2cc" stroke-width="2"/>
<ellipse cx="59" cy="30" rx="6" ry="16" fill="#fff" stroke="#b9c2cc" stroke-width="2"/>
<ellipse cx="41" cy="30" rx="2.5" ry="10" fill="#f3b7c6"/>
<ellipse cx="59" cy="30" rx="2.5" ry="10" fill="#f3b7c6"/>
<ellipse cx="50" cy="70" rx="25" ry="18" fill="#fff" stroke="#b9c2cc" stroke-width="2"/>
<circle cx="76" cy="74" r="7" fill="#fff" stroke="#b9c2cc" stroke-width="2"/>
<circle cx="50" cy="46" r="17" fill="#fff" stroke="#b9c2cc" stroke-width="2"/>
<circle cx="44" cy="44" r="2.6" fill="#2b3a45"/><circle cx="56" cy="44" r="2.6" fill="#2b3a45"/>
<path d="M50 50 l-3 4 h6 z" fill="#f08aa0"/>
<path d="M50 54 q-4 5 -8 1 M50 54 q4 5 8 1" stroke="#8a97a3" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
lion: `
<circle cx="50" cy="50" r="28" fill="#e29a3a"/>
<path d="M50 22 l4 8 8-4 -2 9 9 0 -6 7 7 5 -9 3 3 9 -9-3 -2 9 -6-7 -6 7 -2-9 -9 3 3-9 -9-3 7-5 -6-7 9 0 -2-9 8 4 z" fill="#c8802a" opacity=".55"/>
<circle cx="50" cy="52" r="19" fill="#f7c873"/>
<circle cx="38" cy="36" r="5" fill="#f7c873"/><circle cx="62" cy="36" r="5" fill="#f7c873"/>
<circle cx="43" cy="49" r="2.6" fill="#3a2a15"/><circle cx="57" cy="49" r="2.6" fill="#3a2a15"/>
<path d="M50 55 l-4 4 h8 z" fill="#8a5a2b"/>
<path d="M50 59 q-5 6 -10 1 M50 59 q5 6 10 1" stroke="#8a5a2b" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
ear: `
<path d="M62 20 q-22 -6 -30 14 q-8 20 2 34 q8 12 4 22 q-2 6 4 6 q10 0 12 -14 q2 -14 10 -20 q10 -8 10 -22 q0 -18 -12 -20z" fill="#f6c9a8" stroke="#d99a72" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M58 32 q-14 -2 -16 12 q-2 12 6 20 q4 4 4 12" fill="none" stroke="#d99a72" stroke-width="2.5" stroke-linecap="round"/>
<path d="M56 40 q-8 0 -8 10 q0 8 6 12" fill="none" stroke="#e0aa86" stroke-width="2" stroke-linecap="round"/>`,
father: `
<circle cx="50" cy="32" r="15" fill="#f3c39b"/>
<path d="M35 28 q4 -12 15 -12 q11 0 15 12 q-8 -6 -15 -6 q-7 0 -15 6z" fill="#3a2a20"/>
<circle cx="44" cy="32" r="2.4" fill="#2b2b2b"/><circle cx="56" cy="32" r="2.4" fill="#2b2b2b"/>
<path d="M41 38 q9 5 18 0" stroke="#3a2a20" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M45 44 q5 4 10 0" stroke="#b5744e" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M28 84 q0 -22 22 -22 q22 0 22 22 z" fill="#3d7bd6"/>
<path d="M50 62 l-6 22 h12 z" fill="#2f63ad"/>
<rect x="22" y="62" width="8" height="20" rx="4" fill="#f3c39b"/>
<rect x="70" y="62" width="8" height="20" rx="4" fill="#f3c39b"/>`,
duck: `
<ellipse cx="48" cy="62" rx="26" ry="17" fill="#ffd93b"/>
<path d="M24 58 q-8 -6 -2 -12 q6 6 6 12z" fill="#f5c518"/>
<circle cx="66" cy="40" r="13" fill="#ffd93b"/>
<path d="M78 40 l12 5 -12 5 z" fill="#f2802c"/>
<circle cx="69" cy="36" r="2.6" fill="#2b3a45"/>
<path d="M40 56 q10 -6 18 2 q-8 6 -18 -2z" fill="#f5c518"/>
<rect x="38" y="76" width="5" height="10" rx="2.5" fill="#f2802c"/>
<rect x="54" y="76" width="5" height="10" rx="2.5" fill="#f2802c"/>`,
house: `
<path d="M50 18 L86 46 H14 z" fill="#e0563f"/>
<rect x="24" y="46" width="52" height="38" fill="#f6e7cf" stroke="#d9c3a3" stroke-width="2"/>
<rect x="42" y="60" width="16" height="24" rx="2" fill="#8a5a3b"/>
<circle cx="54" cy="72" r="1.8" fill="#ffd93b"/>
<rect x="28" y="54" width="12" height="12" rx="2" fill="#8ecae6" stroke="#5fa8c9" stroke-width="1.5"/>
<rect x="60" y="54" width="12" height="12" rx="2" fill="#8ecae6" stroke="#5fa8c9" stroke-width="1.5"/>
<rect x="68" y="20" width="8" height="14" fill="#b04a37"/>`,
orange: `
<circle cx="50" cy="56" r="28" fill="#f7941d"/>
<circle cx="42" cy="48" r="8" fill="#ffb347" opacity=".6"/>
<path d="M50 28 q0 -10 8 -12 q2 10 -8 12z" fill="#4a9e4a"/>
<rect x="48" y="24" width="4" height="8" rx="2" fill="#8a5a3b"/>
<path d="M34 46 q16 -10 32 0" stroke="#e07b12" stroke-width="2" fill="none" opacity=".5"/>`,
watermelon: `
<path d="M14 62 a36 36 0 0 0 72 0 z" fill="#e6453f"/>
<path d="M14 62 a36 36 0 0 0 72 0 z" fill="none" stroke="#4a9e4a" stroke-width="7" stroke-linejoin="round"/>
<circle cx="38" cy="72" r="2.6" fill="#2b2b2b"/><circle cx="50" cy="78" r="2.6" fill="#2b2b2b"/>
<circle cx="62" cy="72" r="2.6" fill="#2b2b2b"/><circle cx="50" cy="66" r="2.6" fill="#2b2b2b"/>`,
apple: `
<path d="M50 34 q-16 -12 -26 2 q-10 16 2 34 q8 12 24 12 q16 0 24 -12 q12 -18 2 -34 q-10 -14 -26 -2z" fill="#e63946"/>
<path d="M50 34 q0 -12 2 -18" stroke="#7a4a2b" stroke-width="4" fill="none" stroke-linecap="round"/>
<path d="M52 22 q12 -10 20 -2 q-8 10 -20 2z" fill="#4a9e4a"/>
<ellipse cx="38" cy="46" rx="5" ry="8" fill="#ff8f98" opacity=".7" transform="rotate(-20 38 46)"/>`,
crocodile: `
<path d="M10 68 q10 -14 34 -12 l38 2 q10 2 8 10 q-2 8 -12 8 l-40 2 q-22 2 -28 -10z" fill="#5aa469"/>
<path d="M12 66 l-2 10 q10 6 18 2" fill="#4a8f59"/>
<circle cx="80" cy="62" r="3" fill="#20301f"/>
<path d="M46 58 l4 6 4 -6 4 6 4 -6 4 6 4 -6" stroke="#fff" stroke-width="2" fill="none"/>
<path d="M30 56 q4 -6 10 -4 M44 54 q4 -6 10 -4" stroke="#3f7c4c" stroke-width="3" fill="none" stroke-linecap="round"/>
<rect x="30" y="78" width="6" height="8" rx="3" fill="#4a8f59"/>
<rect x="56" y="78" width="6" height="8" rx="3" fill="#4a8f59"/>`,
berries: `
<path d="M50 20 q10 4 12 12" stroke="#4a9e4a" stroke-width="3" fill="none" stroke-linecap="round"/>
<path d="M62 30 q14 -8 20 2 q-12 8 -20 -2z" fill="#4a9e4a"/>
<circle cx="40" cy="48" r="11" fill="#7b4bb7"/><circle cx="62" cy="46" r="11" fill="#6b3fa0"/>
<circle cx="34" cy="66" r="11" fill="#6b3fa0"/><circle cx="52" cy="64" r="12" fill="#7b4bb7"/>
<circle cx="70" cy="64" r="10" fill="#7b4bb7"/><circle cx="52" cy="80" r="10" fill="#6b3fa0"/>
<circle cx="36" cy="44" r="3" fill="#b596dd" opacity=".8"/><circle cx="58" cy="42" r="3" fill="#b596dd" opacity=".8"/>`,
fox: `
<path d="M28 28 l6 20 q16 -10 32 0 l6 -20 -22 6z" fill="#e8823a"/>
<path d="M30 30 l4 14 8 -8z" fill="#c4641f"/><path d="M70 30 l-4 14 -8 -8z" fill="#c4641f"/>
<path d="M50 40 q20 0 20 20 q0 22 -20 22 q-20 0 -20 -22 q0 -20 20 -20z" fill="#f0944a"/>
<path d="M50 52 q14 4 14 18 q0 10 -14 10 q-14 0 -14 -10 q0 -14 14 -18z" fill="#fff3e6"/>
<circle cx="40" cy="52" r="3" fill="#2b2b2b"/><circle cx="60" cy="52" r="3" fill="#2b2b2b"/>
<path d="M50 66 l-4 5 h8z" fill="#2b2b2b"/>
<path d="M50 71 q-5 5 -9 1 M50 71 q5 5 9 1" stroke="#2b2b2b" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
camel: `
<path d="M18 70 q4 -22 20 -22 q8 0 10 6 q6 -16 16 -16 q12 0 12 16 l0 8" fill="none" stroke="#d8a25e" stroke-width="14" stroke-linecap="round"/>
<path d="M20 62 q6 -20 18 -18 q10 2 10 12" fill="#d8a25e"/>
<path d="M52 44 q8 -18 16 -14 q8 4 4 18" fill="#d8a25e"/>
<circle cx="72" cy="34" r="9" fill="#e8b877"/>
<path d="M78 32 q6 -2 6 4 q-4 2 -6 -2z" fill="#e8b877"/>
<circle cx="74" cy="31" r="1.8" fill="#2b2b2b"/>
<rect x="26" y="66" width="6" height="18" rx="3" fill="#c9944f"/>
<rect x="44" y="66" width="6" height="18" rx="3" fill="#c9944f"/>
<rect x="60" y="60" width="6" height="24" rx="3" fill="#c9944f"/>
<rect x="70" y="60" width="6" height="24" rx="3" fill="#c9944f"/>`,
carrot: `
<path d="M50 84 q-14 -26 -8 -46 q4 -12 8 -12 q4 0 8 12 q6 20 -8 46z" fill="#f2802c"/>
<path d="M42 44 l16 0 M44 56 l12 0 M46 66 l8 0" stroke="#d96a1c" stroke-width="2" stroke-linecap="round"/>
<path d="M50 26 q-12 -12 -2 -18 q6 8 4 18z" fill="#4a9e4a"/>
<path d="M50 26 q12 -12 2 -18 q-6 8 -4 18z" fill="#5ab55a"/>
<path d="M50 24 q-2 -14 4 -18 q4 8 -2 18z" fill="#3f8f3f"/>`,
mountain: `
<circle cx="76" cy="26" r="10" fill="#ffd93b"/>
<path d="M8 82 L36 34 L64 82z" fill="#8fa3b8"/>
<path d="M36 34 L46 51 L40 56 L30 50z" fill="#fff"/>
<path d="M46 82 L70 46 L94 82z" fill="#6f8496"/>
<path d="M70 46 L78 58 L72 62 L64 56z" fill="#fff"/>
<rect x="6" y="82" width="88" height="6" rx="3" fill="#5aa469"/>`,
donkey: `
<ellipse cx="46" cy="62" rx="24" ry="16" fill="#b8b8c0"/>
<circle cx="68" cy="46" r="13" fill="#c8c8d0"/>
<path d="M60 36 q-6 -18 -2 -20 q6 -2 8 16z" fill="#c8c8d0"/>
<path d="M72 34 q-2 -18 2 -20 q6 0 4 18z" fill="#c8c8d0"/>
<path d="M62 38 q-4 -12 -1 -13 q3 0 5 11z" fill="#f0d6d6"/>
<path d="M74 36 q-1 -12 1 -13 q3 1 2 12z" fill="#f0d6d6"/>
<path d="M78 48 q8 0 8 6 q-6 2 -8 -2z" fill="#a8a8b4"/>
<circle cx="70" cy="43" r="2.4" fill="#2b2b2b"/>
<path d="M66 30 q4 2 4 8" stroke="#8a8a96" stroke-width="3" fill="none"/>
<rect x="26" y="70" width="6" height="16" rx="3" fill="#a8a8b4"/>
<rect x="40" y="70" width="6" height="16" rx="3" fill="#a8a8b4"/>
<rect x="56" y="70" width="6" height="16" rx="3" fill="#a8a8b4"/>
<path d="M22 54 q-6 6 -2 12" stroke="#8a8a96" stroke-width="3" fill="none" stroke-linecap="round"/>`,
girl: `
<circle cx="50" cy="40" r="17" fill="#f3c39b"/>
<path d="M31 42 q-2 -22 19 -22 q21 0 19 22 q-4 -10 -19 -10 q-15 0 -19 10z" fill="#4a2c1a"/>
<path d="M31 40 q-6 12 0 18 q2 -10 4 -14z" fill="#4a2c1a"/>
<path d="M69 40 q6 12 0 18 q-2 -10 -4 -14z" fill="#4a2c1a"/>
<circle cx="44" cy="40" r="2.6" fill="#2b2b2b"/><circle cx="56" cy="40" r="2.6" fill="#2b2b2b"/>
<circle cx="40" cy="47" r="3" fill="#f0a0a0" opacity=".7"/><circle cx="60" cy="47" r="3" fill="#f0a0a0" opacity=".7"/>
<path d="M45 49 q5 4 10 0" stroke="#b5744e" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M34 84 q2 -22 16 -22 q14 0 16 22z" fill="#f06292"/>
<path d="M50 62 l-6 22 h12z" fill="#e0517f"/>`,
whale: `
<path d="M16 60 q6 -20 30 -20 q26 0 30 18 q2 10 -6 12 l-48 0 q-8 -2 -6 -10z" fill="#4a90d9"/>
<path d="M76 54 q10 -10 16 -4 q-6 8 -12 8z" fill="#3d7ec4"/>
<path d="M76 62 q10 8 14 4 q-6 6 -12 2z" fill="#3d7ec4"/>
<circle cx="32" cy="54" r="2.6" fill="#1d3b5c"/>
<path d="M40 66 q10 6 20 0" stroke="#2f6aa8" stroke-width="2" fill="none"/>
<path d="M44 40 q-2 -12 4 -14 q-2 8 2 12 M52 40 q2 -10 8 -10 q-4 6 -2 10" stroke="#8ecae6" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cx="24" cy="76" r="4" fill="#a8d8f0" opacity=".7"/><circle cx="34" cy="82" r="3" fill="#a8d8f0" opacity=".7"/>`,
boy: `
<circle cx="50" cy="36" r="16" fill="#f3c39b"/>
<path d="M34 32 q4 -14 16 -14 q12 0 16 14 q-8 -8 -16 -8 q-8 0 -16 8z" fill="#2b1d14"/>
<circle cx="44" cy="36" r="2.5" fill="#2b2b2b"/><circle cx="56" cy="36" r="2.5" fill="#2b2b2b"/>
<path d="M45 45 q5 4 10 0" stroke="#b5744e" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M30 84 q0 -24 20 -24 q20 0 20 24z" fill="#43a047"/>
<rect x="46" y="52" width="8" height="8" fill="#f3c39b"/>
<rect x="22" y="60" width="8" height="20" rx="4" fill="#f3c39b"/>
<rect x="70" y="60" width="8" height="20" rx="4" fill="#f3c39b"/>`,
bread: `
<path d="M16 70 q0 -30 34 -30 q34 0 34 30 q0 12 -12 12 l-44 0 q-12 0 -12 -12z" fill="#d9a066"/>
<path d="M20 52 q10 -10 30 -10 q20 0 30 10" fill="#e8b97e"/>
<path d="M34 46 q-4 12 0 22 M50 42 q-4 14 0 26 M66 46 q-4 12 0 22" stroke="#b8843f" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M16 70 q34 10 68 0" stroke="#b8843f" stroke-width="2" fill="none"/>`,
hen: `
<ellipse cx="46" cy="62" rx="24" ry="18" fill="#f5f0e6"/>
<path d="M24 52 q-10 -8 -4 -16 q8 6 10 14z" fill="#e8e0d0"/>
<circle cx="66" cy="44" r="13" fill="#f5f0e6"/>
<path d="M60 32 q2 -8 6 -2 q2 -8 6 -2 q2 6 -4 8z" fill="#e63946"/>
<path d="M78 44 l10 4 -10 4z" fill="#f2a63b"/>
<path d="M74 50 q-2 8 2 8 q2 -4 0 -8z" fill="#e63946"/>
<circle cx="69" cy="41" r="2.4" fill="#2b2b2b"/>
<path d="M40 56 q10 -6 18 2 q-8 6 -18 -2z" fill="#e8e0d0"/>
<rect x="38" y="78" width="5" height="10" rx="2" fill="#f2a63b"/>
<rect x="54" y="78" width="5" height="10" rx="2" fill="#f2a63b"/>`,
bear: `
<circle cx="30" cy="32" r="11" fill="#8a5a3b"/><circle cx="70" cy="32" r="11" fill="#8a5a3b"/>
<circle cx="30" cy="32" r="5" fill="#c9944f"/><circle cx="70" cy="32" r="5" fill="#c9944f"/>
<circle cx="50" cy="50" r="28" fill="#a06a45"/>
<ellipse cx="50" cy="60" rx="16" ry="12" fill="#e0bb96"/>
<circle cx="40" cy="42" r="3.2" fill="#2b2b2b"/><circle cx="60" cy="42" r="3.2" fill="#2b2b2b"/>
<ellipse cx="50" cy="55" rx="4.5" ry="3.5" fill="#3a2a20"/>
<path d="M50 58 q-5 6 -9 1 M50 58 q5 6 9 1" stroke="#3a2a20" stroke-width="2" fill="none" stroke-linecap="round"/>`,
corn: `
<path d="M50 22 q16 0 16 34 q0 26 -16 26 q-16 0 -16 -26 q0 -34 16 -34z" fill="#ffd93b"/>
<path d="M42 34 h16 M40 46 h20 M40 58 h20 M42 70 h16" stroke="#e8b400" stroke-width="2" stroke-linecap="round"/>
<path d="M34 40 q-14 20 -2 40 q8 -8 6 -22z" fill="#5ab55a"/>
<path d="M66 40 q14 20 2 40 q-8 -8 -6 -22z" fill="#4a9e4a"/>
<path d="M50 20 q-4 -8 2 -12 q4 6 2 12z" fill="#5ab55a"/>`,
feather: `
<path d="M70 16 q-30 6 -40 34 q-8 22 4 34 q22 -2 32 -22 q10 -20 4 -46z" fill="#f0e6f6" stroke="#c9a8dd" stroke-width="2"/>
<path d="M66 20 q-24 16 -32 62" stroke="#b48fc9" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M58 30 l-10 -2 M52 42 l-12 -2 M46 54 l-12 -1 M42 66 l-10 1" stroke="#c9a8dd" stroke-width="2" stroke-linecap="round"/>`,
pomegranate: `
<circle cx="50" cy="56" r="28" fill="#c1272d"/>
<path d="M42 30 l4 8 4 -8 4 8 4 -8 2 10 h-16z" fill="#8f1c22"/>
<circle cx="40" cy="48" r="8" fill="#e05a5a" opacity=".5"/>
<circle cx="58" cy="60" r="14" fill="#f0a0a0"/>
<circle cx="53" cy="56" r="3" fill="#c1272d"/><circle cx="62" cy="57" r="3" fill="#c1272d"/>
<circle cx="57" cy="65" r="3" fill="#c1272d"/><circle cx="65" cy="66" r="3" fill="#c1272d"/>`,
sand: `
<path d="M6 84 q18 -26 44 -26 q26 0 44 26z" fill="#f2d59b"/>
<path d="M6 84 q18 -26 44 -26 q26 0 44 26z" fill="none" stroke="#dcc08a" stroke-width="2"/>
<circle cx="30" cy="74" r="1.8" fill="#c9a86a"/><circle cx="46" cy="70" r="1.8" fill="#c9a86a"/>
<circle cx="62" cy="76" r="1.8" fill="#c9a86a"/><circle cx="76" cy="80" r="1.8" fill="#c9a86a"/>
<circle cx="38" cy="80" r="1.8" fill="#c9a86a"/>
<path d="M70 44 l6 18 h-12z" fill="#f2a63b"/>
<rect x="66" y="46" width="8" height="14" rx="2" fill="#f2a63b"/>
<path d="M64 60 q6 6 12 0" stroke="#e08f1c" stroke-width="2" fill="none"/>`,
giraffe: `
<rect x="38" y="30" width="16" height="42" rx="8" fill="#f0c04a"/>
<path d="M44 40 h6 M42 52 h8 M44 62 h6" stroke="#c98a2a" stroke-width="4" stroke-linecap="round"/>
<circle cx="46" cy="24" r="12" fill="#f5cd66"/>
<path d="M36 16 q-4 -10 2 -10 q4 2 4 8z" fill="#e8b24a"/>
<path d="M52 14 q0 -10 6 -10 q2 4 -2 10z" fill="#e8b24a"/>
<circle cx="42" cy="22" r="2.2" fill="#2b2b2b"/>
<circle cx="52" cy="26" r="2" fill="#c98a2a" opacity=".6"/>
<path d="M30 84 q4 -18 18 -18 q14 0 18 18z" fill="#f0c04a"/>
<path d="M34 74 q14 6 28 0" stroke="#c98a2a" stroke-width="2" fill="none"/>
<rect x="34" y="82" width="5" height="10" rx="2" fill="#c98a2a"/>
<rect x="58" y="82" width="5" height="10" rx="2" fill="#c98a2a"/>`,
fish: `
<ellipse cx="48" cy="56" rx="26" ry="18" fill="#4aa8e0"/>
<path d="M74 56 l18 -12 v24z" fill="#3d8fc4"/>
<path d="M40 40 q8 -10 16 0 q-8 4 -16 0z" fill="#3d8fc4"/>
<circle cx="34" cy="52" r="3" fill="#1d3b5c"/>
<path d="M46 56 q10 6 20 0" stroke="#2f6aa8" stroke-width="2" fill="none"/>
<circle cx="20" cy="30" r="4" fill="#a8d8f0" opacity=".8"/><circle cx="28" cy="20" r="3" fill="#a8d8f0" opacity=".8"/>`,
turtle: `
<ellipse cx="50" cy="60" rx="30" ry="20" fill="#5aa469"/>
<path d="M22 60 q0 -24 28 -24 q28 0 28 24z" fill="#4a8f59"/>
<path d="M50 40 v20 M32 48 l6 12 M68 48 l-6 12" stroke="#3a7347" stroke-width="2.5" fill="none"/>
<circle cx="84" cy="62" r="9" fill="#6fb87a"/>
<circle cx="86" cy="60" r="2.2" fill="#20301f"/>
<rect x="28" y="76" width="10" height="8" rx="4" fill="#6fb87a"/>
<rect x="60" y="76" width="10" height="8" rx="4" fill="#6fb87a"/>
<path d="M20 66 q-6 4 -2 8" stroke="#6fb87a" stroke-width="5" fill="none" stroke-linecap="round"/>`,
sun: `
<g stroke="#f5b800" stroke-width="4" stroke-linecap="round">
<path d="M50 8 v12 M50 80 v12 M8 50 h12 M80 50 h12 M20 20 l8 8 M72 72 l8 8 M80 20 l-8 8 M28 72 l-8 8"/>
</g>
<circle cx="50" cy="50" r="26" fill="#ffd93b"/>
<circle cx="41" cy="46" r="3" fill="#8a6a00"/><circle cx="59" cy="46" r="3" fill="#8a6a00"/>
<path d="M40 58 q10 8 20 0" stroke="#8a6a00" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
tree: `
<rect x="44" y="56" width="12" height="34" rx="4" fill="#8a5a3b"/>
<path d="M44 70 l-10 -8 M56 70 l10 -8" stroke="#8a5a3b" stroke-width="4" stroke-linecap="round"/>
<circle cx="50" cy="38" r="24" fill="#4a9e4a"/>
<circle cx="30" cy="48" r="14" fill="#5ab55a"/>
<circle cx="70" cy="48" r="14" fill="#3f8f3f"/>
<circle cx="40" cy="34" r="5" fill="#e63946"/><circle cx="62" cy="42" r="5" fill="#e63946"/>
<circle cx="52" cy="24" r="4.5" fill="#e63946"/>`,
kite: `
<path d="M50 10 L82 42 L50 74 L18 42z" fill="#e63946"/>
<path d="M50 10 L50 74 M18 42 L82 42" stroke="#fff" stroke-width="2.5"/>
<path d="M50 10 L82 42 L50 42z" fill="#f2a63b" opacity=".85"/>
<path d="M50 74 q6 10 -4 14 q-8 4 -2 10" stroke="#8a5a3b" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M46 84 l8 4 -8 4z" fill="#4aa8e0"/>
<path d="M44 92 l8 4 -8 4z" fill="#4aa8e0"/>`,
child: `
<circle cx="50" cy="34" r="16" fill="#f3c39b"/>
<path d="M34 30 q4 -14 16 -14 q12 0 16 14 q-8 -8 -16 -8 q-8 0 -16 8z" fill="#3a2a20"/>
<circle cx="44" cy="34" r="2.6" fill="#2b2b2b"/><circle cx="56" cy="34" r="2.6" fill="#2b2b2b"/>
<path d="M44 42 q6 5 12 0" stroke="#b5744e" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M32 76 q0 -20 18 -20 q18 0 18 20z" fill="#f2a63b"/>
<rect x="24" y="58" width="8" height="18" rx="4" fill="#f3c39b"/>
<rect x="68" y="58" width="8" height="18" rx="4" fill="#f3c39b"/>
<rect x="38" y="76" width="8" height="16" rx="4" fill="#4a90d9"/>
<rect x="54" y="76" width="8" height="16" rx="4" fill="#4a90d9"/>`,
tomato: `
<circle cx="50" cy="58" r="28" fill="#e63946"/>
<ellipse cx="40" cy="46" rx="7" ry="10" fill="#ff7a80" opacity=".55" transform="rotate(-20 40 46)"/>
<path d="M50 32 l-12 -6 l6 10 l-12 2 l12 6 l-4 10 l10 -8 l8 8 l-4 -10 l12 -6 l-12 -2 l6 -10z" fill="#4a9e4a"/>
<rect x="47" y="22" width="6" height="10" rx="3" fill="#3f8f3f"/>`,
rocket: `
<path d="M50 8 q14 18 14 40 l-28 0 q0 -22 14 -40z" fill="#e8ecf1"/>
<path d="M50 8 q14 18 14 40 l-14 0z" fill="#c9d2dc"/>
<circle cx="50" cy="34" r="7" fill="#4aa8e0" stroke="#2f6aa8" stroke-width="2"/>
<path d="M36 48 l-10 16 h10z" fill="#e63946"/>
<path d="M64 48 l10 16 h-10z" fill="#e63946"/>
<path d="M42 50 h16 v12 h-16z" fill="#f2a63b"/>
<path d="M44 62 q6 16 6 16 q0 0 6 -16z" fill="#ffb347"/>
<path d="M46 64 q4 10 4 10 q0 0 4 -10z" fill="#ffd93b"/>`,
frog: `
<circle cx="34" cy="34" r="12" fill="#6fb87a"/><circle cx="66" cy="34" r="12" fill="#6fb87a"/>
<circle cx="34" cy="34" r="7" fill="#fff"/><circle cx="66" cy="34" r="7" fill="#fff"/>
<circle cx="34" cy="34" r="3.4" fill="#20301f"/><circle cx="66" cy="34" r="3.4" fill="#20301f"/>
<ellipse cx="50" cy="60" rx="28" ry="22" fill="#5aa469"/>
<path d="M30 62 q20 14 40 0" stroke="#3a7347" stroke-width="2.5" fill="none"/>
<path d="M22 76 q-8 6 -2 10 q6 -2 6 -8z" fill="#6fb87a"/>
<path d="M78 76 q8 6 2 10 q-6 -2 -6 -8z" fill="#6fb87a"/>`,
envelope: `
<rect x="12" y="26" width="76" height="52" rx="6" fill="#fff6e6" stroke="#d9b98a" stroke-width="2.5"/>
<path d="M12 30 l38 26 38 -26" stroke="#d9b98a" stroke-width="2.5" fill="none" stroke-linejoin="round"/>
<path d="M12 76 l26 -22 M88 76 l-26 -22" stroke="#e8cda8" stroke-width="2" fill="none"/>
<circle cx="50" cy="52" r="5" fill="#e63946"/>`,
grapes: `
<path d="M50 22 q10 -10 20 -4 q-8 8 -20 4z" fill="#4a9e4a"/>
<path d="M50 24 q-2 -10 4 -14" stroke="#4a9e4a" stroke-width="3" fill="none" stroke-linecap="round"/>
<circle cx="36" cy="42" r="9" fill="#7b4bb7"/><circle cx="54" cy="40" r="9" fill="#6b3fa0"/>
<circle cx="46" cy="58" r="9" fill="#7b4bb7"/><circle cx="64" cy="56" r="9" fill="#6b3fa0"/>
<circle cx="34" cy="60" r="9" fill="#6b3fa0"/><circle cx="50" cy="74" r="9" fill="#7b4bb7"/>
<circle cx="68" cy="72" r="8" fill="#7b4bb7"/>`,
cloud: `
<circle cx="34" cy="56" r="18" fill="#fff" stroke="#c3d6e6" stroke-width="2"/>
<circle cx="54" cy="46" r="22" fill="#fff" stroke="#c3d6e6" stroke-width="2"/>
<circle cx="72" cy="58" r="15" fill="#fff" stroke="#c3d6e6" stroke-width="2"/>
<rect x="24" y="56" width="56" height="18" fill="#fff"/>
<path d="M34 62 h44" stroke="#e3eefa" stroke-width="3"/>
<path d="M34 82 l-4 8 M50 84 l-4 8 M66 82 l-4 8" stroke="#4aa8e0" stroke-width="3.5" stroke-linecap="round"/>`,
elephant: `
<ellipse cx="44" cy="56" rx="30" ry="24" fill="#9aa5b1"/>
<circle cx="68" cy="44" r="20" fill="#aab4bf"/>
<ellipse cx="56" cy="46" rx="10" ry="16" fill="#8f9aa6"/>
<path d="M82 50 q10 6 6 20 q-2 8 -8 6 q4 -10 0 -18z" fill="#aab4bf"/>
<path d="M86 74 q-2 8 -8 6 q2 -4 2 -8z" fill="#8f9aa6"/>
<circle cx="74" cy="38" r="3" fill="#2b3a45"/>
<path d="M84 56 l6 4" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
<rect x="24" y="74" width="10" height="16" rx="4" fill="#8f9aa6"/>
<rect x="48" y="74" width="10" height="16" rx="4" fill="#8f9aa6"/>
<path d="M16 48 q-6 6 -2 12" stroke="#8f9aa6" stroke-width="4" fill="none" stroke-linecap="round"/>`,
butterfly: `
<path d="M50 52 q-30 -34 -40 -14 q-8 18 34 26z" fill="#f06292"/>
<path d="M50 52 q30 -34 40 -14 q8 18 -34 26z" fill="#ba68c8"/>
<path d="M50 58 q-26 6 -28 24 q16 6 28 -16z" fill="#ffb347"/>
<path d="M50 58 q26 6 28 24 q-16 6 -28 -16z" fill="#f06292"/>
<rect x="47" y="40" width="6" height="42" rx="3" fill="#4a3b2a"/>
<circle cx="50" cy="36" r="6" fill="#4a3b2a"/>
<path d="M46 30 q-6 -10 -12 -10 M54 30 q6 -10 12 -10" stroke="#4a3b2a" stroke-width="2" fill="none" stroke-linecap="round"/>`,
strawberry: `
<path d="M50 84 q-30 -18 -30 -40 q0 -14 14 -14 q10 0 16 8 q6 -8 16 -8 q14 0 14 14 q0 22 -30 40z" fill="#e63946"/>
<path d="M50 30 l-14 -6 l6 8 l-12 2 l12 4 l-4 8 l12 -6 l8 6 l-4 -8 l12 -4 l-12 -2 l6 -8z" fill="#4a9e4a"/>
<circle cx="40" cy="52" r="2" fill="#fff"/><circle cx="56" cy="48" r="2" fill="#fff"/>
<circle cx="48" cy="62" r="2" fill="#fff"/><circle cx="62" cy="62" r="2" fill="#fff"/>
<circle cx="42" cy="70" r="2" fill="#fff"/><circle cx="54" cy="74" r="2" fill="#fff"/>`,
monkey: `
<circle cx="24" cy="50" r="12" fill="#8a5a3b"/><circle cx="76" cy="50" r="12" fill="#8a5a3b"/>
<circle cx="24" cy="50" r="7" fill="#d8a97a"/><circle cx="76" cy="50" r="7" fill="#d8a97a"/>
<circle cx="50" cy="48" r="26" fill="#a06a45"/>
<ellipse cx="50" cy="58" rx="20" ry="15" fill="#e0bb96"/>
<circle cx="40" cy="42" r="3.4" fill="#2b2b2b"/><circle cx="60" cy="42" r="3.4" fill="#2b2b2b"/>
<circle cx="50" cy="52" r="2.6" fill="#8a5a3b"/>
<path d="M42 64 q8 8 16 0" stroke="#8a5a3b" stroke-width="2.2" fill="none" stroke-linecap="round"/>`,
dog: `
<path d="M28 26 q-10 10 -6 30 q2 14 12 12 q8 -2 6 -16z" fill="#8a5a3b"/>
<path d="M72 26 q10 10 6 30 q-2 14 -12 12 q-8 -2 -6 -16z" fill="#8a5a3b"/>
<circle cx="50" cy="50" r="26" fill="#b07a4f"/>
<ellipse cx="50" cy="60" rx="16" ry="12" fill="#f0dcc4"/>
<circle cx="40" cy="44" r="3.2" fill="#2b2b2b"/><circle cx="60" cy="44" r="3.2" fill="#2b2b2b"/>
<ellipse cx="50" cy="54" rx="5" ry="4" fill="#3a2a20"/>
<path d="M50 58 q0 6 6 6" stroke="#3a2a20" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M50 60 q-6 8 -12 2 q6 4 12 -2z" fill="#f06292"/>`,
lemon: `
<ellipse cx="50" cy="56" rx="30" ry="22" fill="#ffe14d"/>
<path d="M20 56 q-6 -2 -6 -8 q6 2 8 6z" fill="#f5d000"/>
<path d="M80 56 q6 -2 6 -8 q-6 2 -8 6z" fill="#f5d000"/>
<ellipse cx="40" cy="46" rx="8" ry="5" fill="#fff59d" opacity=".8"/>
<path d="M56 34 q10 -10 20 -4 q-8 8 -20 4z" fill="#4a9e4a"/>`,
teddy: `
<circle cx="30" cy="32" r="10" fill="#c9944f"/><circle cx="70" cy="32" r="10" fill="#c9944f"/>
<circle cx="30" cy="32" r="4.5" fill="#e8c08a"/><circle cx="70" cy="32" r="4.5" fill="#e8c08a"/>
<circle cx="50" cy="48" r="26" fill="#d8a55e"/>
<ellipse cx="50" cy="58" rx="15" ry="11" fill="#f5e2c4"/>
<circle cx="40" cy="42" r="3.2" fill="#2b2b2b"/><circle cx="60" cy="42" r="3.2" fill="#2b2b2b"/>
<ellipse cx="50" cy="54" rx="4.5" ry="3.5" fill="#5a3b22"/>
<path d="M50 58 q-4 6 -8 1 M50 58 q4 6 8 1" stroke="#5a3b22" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M40 78 q10 6 20 0 l-4 10 h-12z" fill="#e63946"/>
<circle cx="50" cy="80" r="4" fill="#e63946"/>`,
banana: `
<path d="M20 34 q4 34 30 42 q20 6 32 -6 q-16 2 -26 -6 q-14 -10 -18 -30z" fill="#ffd93b"/>
<path d="M20 34 q4 34 30 42 q20 6 32 -6" fill="none" stroke="#e8b400" stroke-width="2.5"/>
<path d="M22 34 q-6 -4 -4 -8 q4 -2 6 4z" fill="#8a6a00"/>
<path d="M64 22 q6 2 8 8" stroke="#e8b400" stroke-width="2" fill="none"/>`,
bee: `
<ellipse cx="36" cy="34" rx="12" ry="9" fill="#e3f2fd" stroke="#9fc4dd" stroke-width="1.5" transform="rotate(-25 36 34)"/>
<ellipse cx="64" cy="34" rx="12" ry="9" fill="#e3f2fd" stroke="#9fc4dd" stroke-width="1.5" transform="rotate(25 64 34)"/>
<ellipse cx="50" cy="56" rx="20" ry="26" fill="#ffd93b"/>
<path d="M32 46 q18 6 36 0 M32 58 q18 6 36 0 M36 70 q14 4 28 0" stroke="#2b2b2b" stroke-width="5" fill="none"/>
<circle cx="42" cy="36" r="3" fill="#2b2b2b"/><circle cx="58" cy="36" r="3" fill="#2b2b2b"/>
<path d="M42 24 q-4 -10 2 -12 M58 24 q4 -10 -2 -12" stroke="#2b2b2b" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M50 82 l4 8 -8 0z" fill="#2b2b2b"/>`,
tiger: `
<circle cx="28" cy="30" r="9" fill="#f2a63b"/><circle cx="72" cy="30" r="9" fill="#f2a63b"/>
<circle cx="28" cy="30" r="4" fill="#e08f1c"/><circle cx="72" cy="30" r="4" fill="#e08f1c"/>
<circle cx="50" cy="50" r="28" fill="#f2a63b"/>
<path d="M32 30 q4 10 10 12 M68 30 q-4 10 -10 12 M26 48 h10 M74 48 h-10 M30 64 l10 -4 M70 64 l-10 -4" stroke="#2b2b2b" stroke-width="3.5" stroke-linecap="round" fill="none"/>
<ellipse cx="50" cy="60" rx="17" ry="13" fill="#fff6ea"/>
<circle cx="40" cy="46" r="3.2" fill="#2b2b2b"/><circle cx="60" cy="46" r="3.2" fill="#2b2b2b"/>
<path d="M50 54 l-4 4 h8z" fill="#e07b7b"/>
<path d="M50 58 q-5 6 -9 1 M50 58 q5 6 9 1" stroke="#2b2b2b" stroke-width="2" fill="none" stroke-linecap="round"/>`,
crescent: `
<path d="M64 12 A 38 38 0 1 0 64 88 A 30 30 0 1 1 64 12 Z" fill="#ffd93b" stroke="#e8b400" stroke-width="2"/>`,
rose: `
<path d="M50 60 q0 16 0 30" stroke="#4a9e4a" stroke-width="4" fill="none"/>
<path d="M50 76 q-14 -6 -16 -16 q14 2 16 16z" fill="#4a9e4a"/>
<path d="M50 70 q14 -4 16 -14 q-14 0 -16 14z" fill="#5ab55a"/>
<circle cx="50" cy="40" r="20" fill="#e05a7a"/>
<circle cx="50" cy="40" r="13" fill="#f06292"/>
<circle cx="50" cy="40" r="6" fill="#e05a7a"/>
<path d="M38 32 q12 -8 24 0 M36 44 q14 8 28 0" stroke="#c94a6a" stroke-width="2" fill="none"/>`,
hand: `
<path d="M34 84 q-10 -8 -10 -22 l0 -14 q0 -5 5 -5 q5 0 5 5 l0 8 l0 -30 q0 -5 5 -5 q5 0 5 5 l0 26 l0 -32 q0 -5 5 -5 q5 0 5 5 l0 32 l0 -26 q0 -5 5 -5 q5 0 5 5 l0 34 q0 14 -8 22z" fill="#f3c39b" stroke="#d99a72" stroke-width="2" stroke-linejoin="round"/>
<path d="M50 60 q-6 -6 -12 -2" stroke="#d99a72" stroke-width="2" fill="none" stroke-linecap="round"/>`,
};
function picSVG(key){
  return '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + (PICS[key] || PICS.rabbit) + '</svg>';
}
