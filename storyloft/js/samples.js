/** Three original picture books, written and drawn in code, so that the shelf is never empty. */
export const SAMPLE_W = 900, SAMPLE_H = 1120;
const FONT = '"Baloo 2", "Trebuchet MS", sans-serif';
let c; // the page being drawn, 900 x 1120

const grad = (y0, y1, a, b) => { const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; };
const fill = (color, draw) => { c.fillStyle = color; c.beginPath(); draw(); c.fill(); };
const dot = (x, y, r, color) => fill(color, () => c.arc(x, y, r, 0, 7));
const oval = (x, y, a, b, color, turn = 0) => fill(color, () => c.ellipse(x, y, a, b, turn, 0, 7));
const poly = (color, ...p) => fill(color, () => { c.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); });
const line = (color, w, draw) => { c.strokeStyle = color; c.lineWidth = w; c.lineCap = c.lineJoin = 'round'; c.beginPath(); draw(); c.stroke(); };
const put = (x, y, s, draw, flip = 1) => { c.save(); c.translate(x, y); c.scale(s * flip, s); draw(); c.restore(); };
const rand = (n) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

const sky = (a, b, to = 820) => { c.fillStyle = grad(0, to, a, b); c.fillRect(0, 0, 900, 1120); };
const stars = (n, seed = 1, to = 520) => { for (let i = 0; i < n; i++) dot(rand(i + seed) * 900, rand(i * 3 + seed + 9) * to, 1.5 + rand(i * 7) * 3.5, '#fff6d6'); };
const moon = (x, y, r) => { dot(x, y, r * 1.7, 'rgba(255,243,200,.12)'); dot(x, y, r * 1.3, 'rgba(255,243,200,.16)'); dot(x, y, r, '#fff1bf'); dot(x - r * .3, y - r * .2, r * .18, '#f4dc98'); dot(x + r * .3, y + r * .3, r * .24, '#f4dc98'); dot(x + r * .25, y - r * .42, r * .1, '#f4dc98'); };
const sun = (x, y, r) => { dot(x, y, r * 1.6, 'rgba(255,220,90,.25)'); dot(x, y, r * 1.28, 'rgba(255,220,90,.35)'); dot(x, y, r, '#ffd23f'); };
const hill = (y, h, color, phase = 0) => fill(color, () => { c.moveTo(0, 1120); c.lineTo(0, y); for (let x = 0; x <= 900; x += 20) c.lineTo(x, y - Math.sin(x / 900 * 5 + phase) * h); c.lineTo(900, 1120); });
const sea = (y, a, b, light = 'rgba(255,255,255,.3)') => {
  c.fillStyle = grad(y, 1120, a, b); c.fillRect(0, y, 900, 1120 - y);
  for (let i = 0; i < 26; i++) { const d = rand(i + 4), yy = y + 14 + d * 330, x = rand(i * 5 + 2) * 900, w = 24 + d * 60; line(light, 2 + d * 4, () => { c.moveTo(x - w, yy); c.quadraticCurveTo(x - w / 2, yy - 9, x, yy); c.quadraticCurveTo(x + w / 2, yy + 9, x + w, yy); }); }
};
const cloud = (x, y, s, color = '#fff', shade = 'rgba(70,120,160,.18)') => put(x, y, s, () => { for (const [dy, k] of [[10, shade], [0, color]]) { dot(-70, dy, 44, k); dot(-18, -30 + dy, 62, k); dot(52, -12 + dy, 52, k); oval(0, 22 + dy, 122, 34, k); } });
const rain = (x, y, n, w, h) => { for (let i = 0; i < n; i++) { const a = x + (rand(i + x) - .5) * w, b = y + rand(i * 9 + 1) * h; line('#5fb7e5', 6, () => { c.moveTo(a, b); c.lineTo(a - 8, b + 30); }); } };
const tree = (x, y, s, leaf = '#2f8f5b') => put(x, y, s, () => { poly('#7a4a2b', -10, 0, 10, 0, 7, -90, -7, -90); dot(0, -130, 58, leaf); dot(-38, -98, 40, leaf); dot(38, -98, 40, leaf); dot(18, -146, 26, 'rgba(255,255,255,.16)'); });
const pine = (x, y, s, leaf = '#1f6f5c') => put(x, y, s, () => { poly('#6b4226', -8, 0, 8, 0, 8, -30, -8, -30); for (const [w, b] of [[62, -24], [50, -70], [36, -112]]) { poly(leaf, -w, b, w, b, 0, b - 84); poly('rgba(255,255,255,.1)', 0, b, w, b, 0, b - 84); } });
const peak = (x, y, w, h, color) => { poly(color, x - w, y, x + w, y, x, y - h); poly('rgba(20,40,80,.18)', x, y - h, x + w, y, x + w * .12, y); poly('#fff', x, y - h, x - w * .26, y - h * .74, x - w * .1, y - h * .79, x, y - h * .69, x + w * .12, y - h * .79, x + w * .26, y - h * .74); };
const house = (x, y, s, wall = '#fff3dc', roof = '#e0533d', lit = '#ffd86b') => put(x, y, s, () => { poly(wall, -70, 0, 70, 0, 70, -100, -70, -100); poly('rgba(40,40,80,.12)', 30, 0, 70, 0, 70, -100, 30, -100); poly(roof, -90, -96, 90, -96, 0, -178); poly('#8c3b2c', -18, 0, 18, 0, 18, -56, -18, -56); poly(lit, -54, -44, -28, -44, -28, -74, -54, -74); poly(lit, 32, -44, 58, -44, 58, -74, 32, -74); });
const lighthouse = (x, y, s, on = true) => put(x, y, s, () => {
  if (on) { poly('rgba(255,236,150,.32)', 0, -412, 900, -560, 900, -250); poly('rgba(255,236,150,.22)', 0, -412, -900, -520, -900, -290); }
  poly('#fff8ea', -72, 0, 72, 0, 44, -370, -44, -370); for (const [a, b] of [[0, -78], [-156, -234], [-300, -370]]) { const w = (v) => 72 + v * 28 / 370; poly('#dd4b39', -w(a), a, w(a), a, w(b), b, -w(b), b); }
  poly('rgba(20,30,70,.16)', 20, 0, 72, 0, 44, -370, 12, -370); poly('#26364d', -62, -370, 62, -370, 62, -386, -62, -386); poly(on ? '#ffe680' : '#9bb0c4', -34, -386, 34, -386, 34, -440, -34, -440); line('#26364d', 6, () => { c.moveTo(-34, -386); c.lineTo(-34, -440); c.moveTo(0, -386); c.lineTo(0, -440); c.moveTo(34, -386); c.lineTo(34, -440); }); poly('#dd4b39', -48, -438, 48, -438, 0, -490); poly('#26364d', -16, 0, 16, 0, 16, -44, -16, -44); dot(0, -44, 16, '#26364d'); });
const rock = (y, color = '#3c4a5e') => { fill(color, () => { c.moveTo(-10, 1120); c.lineTo(-10, y + 60); c.bezierCurveTo(120, y - 30, 260, y - 10, 360, y + 10); c.bezierCurveTo(520, y + 40, 560, y + 130, 700, y + 240); c.lineTo(700, 1120); }); };
const cat = (x, y, s, { flip = 1, coat = '#f08a3c', scarf = '#2a9d9a', asleep = false } = {}) => put(x, y, s, () => {
  line(coat, 26, () => { c.moveTo(60, -20); c.bezierCurveTo(140, -10, 140, -90, 104, -112); }); oval(0, -62, 68, 74, coat); oval(-6, -44, 36, 48, '#ffd9ae');
  poly(coat, -62, -178, -56, -246, -8, -208); poly(coat, 62, -178, 56, -246, 8, -208); poly('#ffb9a0', -50, -192, -48, -226, -22, -206); poly('#ffb9a0', 50, -192, 48, -226, 22, -206); oval(0, -162, 74, 62, coat); oval(0, -140, 40, 28, '#ffd9ae');
  for (const e of [-28, 28]) asleep ? line('#2b2233', 6, () => c.arc(e, -172, 12, .3, 2.8)) : (oval(e, -170, 10, 14, '#2b2233'), dot(e + 4, -175, 4, '#fff'));
  poly('#c2523f', -8, -152, 8, -152, 0, -142); line('#2b2233', 4, () => { c.moveTo(-14, -134); c.quadraticCurveTo(-6, -126, 0, -136); c.quadraticCurveTo(6, -126, 14, -134); });
  for (const e of [-1, 1]) line('#fff', 3, () => { c.moveTo(e * 34, -144); c.lineTo(e * 88, -152); c.moveTo(e * 34, -136); c.lineTo(e * 86, -130); }); for (const e of [-26, 0, 26]) line('#c9641f', 7, () => { c.moveTo(e * .8, -222); c.lineTo(e * .6, -204); });
  oval(0, -106, 58, 15, scarf); poly(scarf, 20, -106, 50, -102, 56, -44, 28, -48); oval(-30, 6, 28, 14, coat); oval(30, 6, 28, 14, coat); }, flip);
const boat = (x, y, s, sail = '#fff8ea', hull = '#dd4b39') => put(x, y, s, () => { poly('#7a4a2b', -5, -20, 5, -20, 5, -230, -5, -230); poly(sail, 12, -222, 12, -44, 124, -44); poly('#ffd23f', -12, -200, -12, -44, -86, -44); poly(hull, -130, -30, 140, -30, 96, 34, -92, 34); poly('rgba(20,30,70,.2)', -108, 10, 114, 10, 96, 34, -92, 34); });
const fish = (x, y, s, color = '#ff9f43', flip = 1) => put(x, y, s, () => { poly(color, 40, 0, 92, -34, 92, 34); oval(0, 0, 58, 34, color); oval(6, 8, 36, 16, 'rgba(255,255,255,.28)'); dot(-32, -8, 7, '#fff'); dot(-34, -8, 4, '#223'); }, flip);
const drop = (x, y, s, mood = 'happy') => put(x, y, s, () => { fill('#36a9e1', () => { c.moveTo(0, -110); c.bezierCurveTo(20, -60, 66, -30, 66, 18); c.arc(0, 18, 66, 0, Math.PI); c.bezierCurveTo(-66, -30, -20, -60, 0, -110); }); oval(-30, 14, 11, 24, 'rgba(255,255,255,.55)', .35); for (const e of [-16, 28]) { oval(e, 8, 8, 12, '#12314f'); dot(e + 3, 4, 3, '#fff'); } line('#12314f', 5, () => mood === 'wow' ? c.arc(6, 40, 8, 0, 7) : c.arc(6, 28, 16, .3, 2.8)); });
const owl = (x, y, s) => put(x, y, s, () => { oval(0, -80, 70, 88, '#7d5a8c'); oval(0, -58, 44, 58, '#d9c2e2'); poly('#7d5a8c', -58, -134, -56, -190, -14, -156); poly('#7d5a8c', 58, -134, 56, -190, 14, -156); for (const e of [-28, 28]) { dot(e, -112, 28, '#fff'); dot(e, -112, 15, '#2b2233'); dot(e + 5, -118, 5, '#fff'); } poly('#ffb02e', -10, -96, 10, -96, 0, -76); oval(-62, -66, 20, 52, '#664675', .2); oval(62, -66, 20, 52, '#664675', -.2); for (const e of [-22, 22]) oval(e, 6, 16, 8, '#ffb02e'); for (const [a, b] of [[-14, -50], [14, -50], [0, -32], [-20, -20], [20, -20]]) line('#a98bb6', 4, () => c.arc(a, b, 8, .2, 2.9)); });
const star = (x, y, r, color = '#ffd23f') => { fill(color, () => { for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .48 : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); }); };
const grass = (y, color, n = 40) => { for (let i = 0; i < n; i++) { const x = rand(i + 11) * 900, b = y + rand(i * 3) * 60; line(color, 5, () => { c.moveTo(x, b); c.lineTo(x + 6, b - 22); c.moveTo(x + 8, b); c.lineTo(x + 18, b - 16); }); } };
const NIGHT = ['#14245c', '#4b62b8'], DUSK = ['#31408f', '#f6a57c'], DAY = ['#7fd0f2', '#e6f8ff'];

export const samples = [
  { id: 'sample-lighthouse', title: 'The Lighthouse Cat', author: 'Storyloft', category: 'Stories', lang: 'en-GB', ink: '#1d2c56', pages: [
    { cover: 1, title: 'The Lighthouse Cat', draw() { sky(...NIGHT); stars(60); moon(150, 330, 62); sea(800, '#27509c', '#142b66'); rock(760, '#2a3857'); lighthouse(560, 830, 1.02); cat(260, 860, 1.05); } },
    { text: 'Biscuit lived at the top of a tall, tall lighthouse. Every night, she watched the sea.', draw() { sky(...DUSK); stars(16, 3, 200); sea(660, '#4766b8', '#2d4591'); rock(560); lighthouse(230, 610, .98); boat(730, 700, .42); } },
    { text: 'Click! The big light went round and round. It said to the ships, “This way! This way!”', draw() { sky(...NIGHT); stars(50, 5); sea(640, '#27509c', '#1b3a80'); lighthouse(450, 790, 1.25); boat(130, 700, .4); boat(780, 690, .36, '#ffe9c7', '#2a9d9a'); } },
    { text: 'But one stormy night, the light went out. The sea was black. Biscuit could not see a thing.', draw() { sky('#141a33', '#39456f'); cloud(200, 170, 1.7, '#56618a', '#333c60'); cloud(660, 130, 1.9, '#4a557d', '#2c3557'); rain(450, 230, 60, 900, 380); sea(640, '#232f59', '#161e3d', 'rgba(255,255,255,.14)'); lighthouse(640, 760, .95, false); } },
    { text: 'Toot! Toot! A little boat was lost in the waves. “Help!” called the sailor.', draw() { sky('#1a2142', '#4a578a'); cloud(720, 150, 1.7, '#56618a', '#333c60'); rain(450, 210, 50, 900, 380); sea(560, '#2c3d74', '#1a2450', 'rgba(255,255,255,.22)'); c.save(); c.translate(430, 620); c.rotate(-.17); boat(0, 0, 1.45); c.restore(); sea(690, '#263669', '#1a2450', 'rgba(255,255,255,.22)'); } },
    { text: 'Biscuit ran down one hundred steps. She found a lantern, and she held it up high.', draw() { sky('#4a3a5e', '#7b5a72'); for (let y = 0; y < 9; y++) for (let x = -1; x < 7; x++) line('rgba(255,255,255,.07)', 4, () => c.rect(x * 150 + (y % 2) * 75, y * 92, 150, 92)); dot(620, 330, 330, 'rgba(255,225,120,.16)'); dot(620, 330, 210, 'rgba(255,225,120,.24)'); for (let i = 0; i < 7; i++) poly('#2f2540', i * 130, 800, i * 130, 520 + i * 40, 900, 520 + i * 40, 900, 800); cat(330, 680, 1.65); line('#26364d', 9, () => c.arc(620, 262, 34, Math.PI, 0)); poly('#26364d', 572, 262, 668, 262, 668, 280, 572, 280); poly('#ffe680', 582, 280, 658, 280, 658, 384, 582, 384); oval(620, 344, 18, 30, '#ff9f43'); poly('#26364d', 572, 384, 668, 384, 668, 402, 572, 402); line('#f08a3c', 32, () => { c.moveTo(430, 510); c.quadraticCurveTo(530, 470, 600, 404); }); } },
    { text: '“Meow! This way!” The sailor saw the tiny light, and the boat came safely home.', draw() { sky(...NIGHT); stars(40, 8); moon(740, 160, 60); sea(620, '#27509c', '#1b3a80'); rock(570, '#2a3857'); dot(270, 420, 200, 'rgba(255,230,130,.2)'); cat(190, 600, 1.15); poly('#ffe680', 262, 400, 300, 400, 300, 452, 262, 452); poly('#26364d', 256, 388, 306, 388, 306, 402, 256, 402); boat(660, 690, 1.05); } },
    { text: 'Now two lights shine on the sea at night. One is very big. And one is very, very brave.', draw() { sky(...DUSK); stars(20, 2, 240); sea(660, '#4766b8', '#2d4591'); rock(590); lighthouse(190, 640, .92); cat(430, 690, .95, { asleep: true }); boat(740, 730, .5); } },
    { cover: 1, back: 1, title: 'The end', draw() { sky(...NIGHT); stars(80, 12, 900); moon(450, 440, 150); cat(450, 900, 1.05, { asleep: true }); } },
  ] },
  { id: 'sample-water', title: 'Where Does Rain Go?', author: 'Storyloft', category: 'Science', lang: 'en-GB', ink: '#0e4a6b', pages: [
    { cover: 1, title: 'Where Does Rain Go?', draw() { sky('#39b3e6', '#c9f0fb'); cloud(250, 370, 1.35); cloud(700, 330, 1.1); rain(450, 430, 34, 760, 200); hill(860, 40, '#74c365', 1); hill(940, 30, '#4da657', 3); drop(450, 800, 2); } },
    { text: 'This is Plip. Plip is a drop of rain. Plip lives in a big, soft cloud.', draw() { sky(...DAY); sun(760, 130, 74); cloud(440, 440, 3.1); drop(440, 400, 1.35); cloud(150, 150, .8); } },
    { text: 'The cloud gets heavy. Down, down, down comes the rain! Plip lands on a mountain.', draw() { sky('#8fb9d6', '#dcecf4'); cloud(250, 150, 1.6, '#e8eef4'); cloud(680, 130, 1.5, '#d7e1ea'); rain(450, 230, 44, 820, 260); peak(230, 830, 330, 460, '#7f93b8'); peak(640, 830, 380, 560, '#6c82ab'); drop(630, 330, .8, 'wow'); } },
    { text: 'Plip slides into a stream. The stream runs down the mountain and becomes a river.', draw() { sky(...DAY); peak(190, 520, 260, 340, '#7f93b8'); hill(520, 36, '#8fd07a', 0); hill(610, 28, '#66b85f', 2); fill('#4bb4e6', () => { c.moveTo(196, 470); c.bezierCurveTo(330, 560, 120, 600, 330, 650); c.bezierCurveTo(520, 700, 420, 760, 380, 830); c.lineTo(900, 830); c.bezierCurveTo(820, 720, 620, 640, 420, 600); c.bezierCurveTo(260, 560, 380, 520, 216, 470); }); tree(720, 600, 1); tree(820, 650, 1.2); pine(80, 690, 1.1); drop(560, 720, .85); } },
    { text: 'The river visits farms and towns. People, plants and animals all need its water.', draw() { sky(...DAY); sun(130, 130, 60); hill(500, 30, '#a5da83', 1); house(210, 540, 1); house(400, 520, .8, '#ffe7ea', '#2a9d9a'); tree(560, 540, 1); tree(660, 560, .8, '#46a565'); hill(610, 12, '#6fbf62', 2); c.fillStyle = grad(640, 830, '#5cc2ee', '#2f97cf'); c.fillRect(0, 650, 900, 200); fish(300, 730, .7); fish(680, 760, .6, '#ff6f61', -1); drop(480, 715, .6); } },
    { text: 'At last, the river meets the sea. “Hello, fish!” says Plip. “Hello, whale!”', draw() { sky('#2aa7df', '#0f5f9e'); for (let i = 0; i < 6; i++) poly('rgba(255,255,255,.07)', i * 170 - 60, 0, i * 170 + 30, 0, i * 170 - 80, 830, i * 170 - 260, 830); put(560, 500, 1.6, () => { oval(0, 0, 200, 110, '#1b4b86'); oval(-20, 46, 160, 56, '#cfe5f3'); poly('#1b4b86', 180, -20, 300, -110, 280, -10, 310, 60); dot(-120, -8, 11, '#fff'); dot(-122, -8, 6, '#0b1f3b'); line('#0b1f3b', 5, () => c.arc(-150, 26, 34, .2, 1.4)); }); fish(200, 200, 1); fish(330, 270, .7, '#ff6f61'); fish(720, 210, .8, '#ffd23f', -1); drop(170, 520, .9, 'wow'); for (let i = 0; i < 14; i++) line('rgba(255,255,255,.4)', 4, () => c.arc(rand(i) * 900, rand(i + 40) * 800, 6 + rand(i + 5) * 12, 0, 7)); } },
    { text: 'The sun warms the sea. Plip feels light and floats up as water vapour. Up, up, up!', draw() { sky('#ffc75f', '#fff0cf'); sun(450, 180, 110); sea(610, '#36a9e1', '#1c78b8'); for (let i = 0; i < 7; i++) line('rgba(255,255,255,.75)', 11, () => { const x = 100 + i * 118; c.moveTo(x, 580); c.bezierCurveTo(x + 46, 540, x - 46, 490, x, 440); c.bezierCurveTo(x + 40, 400, x - 30, 370, x, 330); }); c.globalAlpha = .8; drop(450, 460, 1); c.globalAlpha = 1; } },
    { text: 'High in the cold sky, Plip meets other drops. Together they make a cloud, and it all begins again!', draw() { sky('#5cc0ee', '#dff5fd'); cloud(450, 470, 3.3); drop(290, 440, .85); drop(450, 400, 1.05); drop(610, 450, .8, 'wow'); cloud(160, 150, .8); cloud(760, 140, .9); } },
    { text: '', title: 'The water cycle', draw() { sky(...DAY); sun(110, 120, 60); cloud(620, 150, 1.5); rain(640, 240, 16, 220, 150); peak(700, 660, 260, 330, '#7f93b8'); hill(650, 14, '#74c365', 1); fill('#3aa6df', () => { c.moveTo(0, 660); c.quadraticCurveTo(330, 640, 480, 830); c.lineTo(0, 830); }); const arrow = (d, x, y, a) => { line('#e4572e', 12, d); c.save(); c.translate(x, y); c.rotate(a); poly('#e4572e', 0, -26, 40, 0, 0, 26); c.restore(); }; arrow(() => { c.moveTo(170, 600); c.quadraticCurveTo(190, 330, 380, 220); }, 372, 224, -.5); arrow(() => { c.moveTo(560, 640); c.quadraticCurveTo(480, 700, 420, 724); }, 428, 720, 2.75); label('rises', 160, 380); label('rain', 800, 330); label('river', 580, 740); label('sea', 130, 760); } },
    { cover: 1, back: 1, title: 'Drip, drop, goodbye!', draw() { sky('#39b3e6', '#c9f0fb'); cloud(450, 420, 2.2); hill(900, 40, '#74c365', 1); drop(450, 820, 1.4); } },
  ] },
  { id: 'sample-stars', title: 'Pip Counts the Stars', author: 'Storyloft', category: 'Numbers', lang: 'en-GB', ink: '#3b2457', pages: [
    { cover: 1, title: 'Pip Counts the Stars', draw() { sky('#3b2a7a', '#e58bb0'); stars(50, 20); star(180, 380, 46); star(700, 340, 60); star(560, 500, 34); hill(860, 50, '#4a2f6b', 1); hill(950, 30, '#372252', 3); pine(120, 900, 1.6, '#2d3f63'); pine(790, 920, 2, '#2d3f63'); owl(450, 920, 1.7); } },
    ...[['One', 'One bright star wakes up. “Hello,” says Pip the owl.'], ['Two', 'Two stars wink above the tall, dark trees.'], ['Three', 'Three stars dance over the sleepy hills.'], ['Four', 'Four stars peep in at the window. Shhh!'], ['Five', 'Five stars! Pip has one for every feather on her tail.']].map(([title, text], i) => ({ title, text, draw() {
      const tones = [['#2f3f95', '#f3a8a0'], ['#263a86', '#c990c4'], ['#22307a', '#8f86d0'], ['#1f2a68', '#6d7ac8'], ['#191f52', '#5160b0']][i]; sky(...tones); stars(24 + i * 8, 30 + i);
      const at = [[[450, 210]], [[270, 190], [640, 250]], [[200, 250], [450, 140], [700, 250]], [[150, 220], [360, 130], [560, 240], [760, 140]], [[120, 230], [290, 120], [460, 240], [630, 120], [790, 230]]][i]; at.forEach(([x, y], k) => { dot(x, y, 96, 'rgba(255,220,100,.16)'); star(x, y, i ? 62 : 104); c.fillStyle = '#7a4b00'; c.font = `800 ${i ? 40 : 66}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(k + 1, x, y + 6); });
      hill(600, 46, '#4a3f86', i); hill(690, 30, '#352c66', i + 2); if (i === 1) for (let k = 0; k < 6; k++) pine(70 + k * 155, 700 + (k % 2) * 30, 1.7, '#27405f'); if (i === 3) { house(640, 730, 1.9, '#f4d9c6', '#a03e55'); } else tree(120 + i * 30, 730, 1.3, '#3a5a72'); owl(i === 3 ? 260 : 480, 740, i === 1 ? 1.1 : 1.5); } })),
    { text: 'How many stars can you count? Look up tonight and see!', draw() { sky('#141a48', '#4456a6'); stars(150, 60, 640); star(250, 200, 40); star(660, 160, 52); star(470, 330, 34); star(780, 380, 30); star(120, 420, 28); hill(690, 34, '#2c2659', 1); owl(330, 740, 1.2); owl(580, 750, .9); } },
    { cover: 1, back: 1, title: 'Good night, Pip', draw() { sky('#141a48', '#5a4a94'); stars(120, 90, 900); moon(450, 460, 130); hill(920, 40, '#2c2659', 2); owl(450, 930, 1.1); } },
  ] },
];
function label(text, x, y) { c.font = `800 44px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 12; c.lineJoin = 'round'; c.strokeStyle = '#fff'; c.strokeText(text, x, y); c.fillStyle = '#0e4a6b'; c.fillText(text, x, y); }
function wrap(text, width) { const out = ['']; for (const w of text.split(' ')) { const t = out.at(-1) ? `${out.at(-1)} ${w}` : w; if (c.measureText(t).width > width && out.at(-1)) out.push(w); else out[out.length - 1] = t; } return out; }

export function drawSample(ctx, book, index, w, h) {
  const page = book.pages[index]; c = ctx;
  c.save(); c.scale(w / SAMPLE_W, h / SAMPLE_H); c.fillStyle = '#fffdf7'; c.fillRect(0, 0, 900, 1120);
  c.save(); if (!page.cover) { c.beginPath(); c.rect(0, 0, 900, 800); c.clip(); } page.draw(); c.restore();
  c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  if (page.cover) {
    c.font = `800 ${page.back ? 76 : 104}px ${FONT}`; const lines = wrap(page.title, 780);
    lines.forEach((t, i) => { const y = (page.back ? 160 : 150) + i * 98; c.lineWidth = 18; c.lineJoin = 'round'; c.strokeStyle = book.ink; c.strokeText(t, 450, y); c.fillStyle = '#fff'; c.fillText(t, 450, y); });
  } else {
    c.fillStyle = book.ink; let y = 885;
    if (page.title) { c.font = `800 64px ${FONT}`; c.fillText(page.title, 450, y); y += 64; }
    c.font = `600 41px ${FONT}`; const lines = wrap(page.text, 740); if (!page.title) y += (3 - lines.length) * 24;
    lines.forEach((t, i) => c.fillText(t, 450, y + i * 54));
    c.font = `600 26px ${FONT}`; c.globalAlpha = .55; c.fillText(index + 1, index % 2 ? 60 : 840, 1085); c.globalAlpha = 1;
  }
  c.restore();
}
