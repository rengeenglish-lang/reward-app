/** The built-in picture books, all original, so that the shelf is never empty. */
import { FONT, boat, c, cat, cloud, dot, drop, fill, fish, grad, hill, house, label, lighthouse, line, moon, oval, owl, peak, pine, poly, put, rain, rand, rock, sea, sky, star, stars, sun, tree, NIGHT, DUSK, DAY } from './art.js';
import { lv0a } from './lv0a.js';
import { lv0b } from './lv0b.js';
import { lv1a } from './lv1a.js';
import { lv1b } from './lv1b.js';
import { lv2a } from './lv2a.js';
import { lv2b } from './lv2b.js';
import { lv3a } from './lv3a.js';
import { lv3b } from './lv3b.js';
import { lv4a } from './lv4a.js';
import { lv4b } from './lv4b.js';
import { young } from './young.js';
import { mid1 } from './mid1.js';
import { mid2 } from './mid2.js';
import { teen1 } from './teen1.js';
import { teen2 } from './teen2.js';
import { collage } from './collage.js';
import { bold } from './bold.js';
import { bold7 } from './bold7.js';
import { playful7 } from './playful7.js';
import { peek7 } from './peek7.js';
import { scribble7 } from './scribble7.js';
import { quiet7 } from './quiet7.js';
import { cosy7 } from './cosy7.js';
import { collage7 } from './collage7.js';
import { playful } from './playful.js';
import { peek } from './peek.js';
import { scribble } from './scribble.js';
import { quiet } from './quiet.js';
import { cosy } from './cosy.js';

export const samples = [
  ...lv1a,
  ...lv2a,
  ...lv0a,
  ...lv3a,
  ...lv1b,
  ...lv2b,
  ...lv0b,
  ...lv3b,
  ...lv4a,
  ...lv4b,
  ...bold7,
  ...playful7,
  ...peek7,
  ...scribble7,
  ...quiet7,
  ...cosy7,
  ...collage7,
  ...bold,
  ...playful,
  ...peek,
  ...scribble,
  ...quiet,
  ...cosy,
  ...collage,
  ...young,
  ...mid1,
  ...mid2,
  ...teen1,
  ...teen2,
  { id: 'sample-lighthouse', title: 'The Lighthouse Cat', author: 'Storyloft', category: 'Stories', lang: 'en-GB', age: '6–8', level: 'A1', kind: 'Fiction', format: 'Picture book', ink: '#1d2c56', pages: [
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
  { id: 'sample-water', title: 'Where Does Rain Go?', author: 'Storyloft', category: 'Science', lang: 'en-GB', age: '6–8', level: 'A2', kind: 'Non-fiction', format: 'Picture book', ink: '#0e4a6b', pages: [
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
  { id: 'sample-stars', title: 'Pip Counts the Stars', author: 'Storyloft', category: 'Numbers', lang: 'en-GB', age: '3–5', level: 'Pre-A1', kind: 'Fiction', format: 'Picture book', ink: '#3b2457', pages: [
    { cover: 1, title: 'Pip Counts the Stars', draw() { sky('#3b2a7a', '#e58bb0'); stars(50, 20); star(180, 380, 46); star(700, 340, 60); star(560, 500, 34); hill(860, 50, '#4a2f6b', 1); hill(950, 30, '#372252', 3); pine(120, 900, 1.6, '#2d3f63'); pine(790, 920, 2, '#2d3f63'); owl(450, 920, 1.7); } },
    ...[['One', 'One bright star wakes up. “Hello,” says Pip the owl.'], ['Two', 'Two stars wink above the tall, dark trees.'], ['Three', 'Three stars dance over the sleepy hills.'], ['Four', 'Four stars peep in at the window. Shhh!'], ['Five', 'Five stars! Pip has one for every feather on her tail.']].map(([title, text], i) => ({ title, text, draw() {
      const tones = [['#2f3f95', '#f3a8a0'], ['#263a86', '#c990c4'], ['#22307a', '#8f86d0'], ['#1f2a68', '#6d7ac8'], ['#191f52', '#5160b0']][i]; sky(...tones); stars(24 + i * 8, 30 + i);
      const at = [[[450, 210]], [[270, 190], [640, 250]], [[200, 250], [450, 140], [700, 250]], [[150, 220], [360, 130], [560, 240], [760, 140]], [[120, 230], [290, 120], [460, 240], [630, 120], [790, 230]]][i]; at.forEach(([x, y], k) => { dot(x, y, 96, 'rgba(255,220,100,.16)'); star(x, y, i ? 62 : 104); c.fillStyle = '#7a4b00'; c.font = `800 ${i ? 40 : 66}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(k + 1, x, y + 6); });
      hill(600, 46, '#4a3f86', i); hill(690, 30, '#352c66', i + 2); if (i === 1) for (let k = 0; k < 6; k++) pine(70 + k * 155, 700 + (k % 2) * 30, 1.7, '#27405f'); if (i === 3) { house(640, 730, 1.9, '#f4d9c6', '#a03e55'); } else tree(120 + i * 30, 730, 1.3, '#3a5a72'); owl(i === 3 ? 260 : 480, 740, i === 1 ? 1.1 : 1.5); } })),
    { text: 'How many stars can you count? Look up tonight and see!', draw() { sky('#141a48', '#4456a6'); stars(150, 60, 640); star(250, 200, 40); star(660, 160, 52); star(470, 330, 34); star(780, 380, 30); star(120, 420, 28); hill(690, 34, '#2c2659', 1); owl(330, 740, 1.2); owl(580, 750, .9); } },
    { cover: 1, back: 1, title: 'Good night, Pip', draw() { sky('#141a48', '#5a4a94'); stars(120, 90, 900); moon(450, 460, 130); hill(920, 40, '#2c2659', 2); owl(450, 930, 1.1); } },
  ] },
];
