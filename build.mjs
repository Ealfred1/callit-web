import fs from 'node:fs';
import * as icons from '@hugeicons/core-free-icons';

const kebab = (s) => s.replace(/[A-Z]/g, (m) => '-' + m.toLowerCase());
const svg = (name, size = 24) => {
  const data = icons[name];
  if (!data) throw new Error('Missing icon ' + name);
  const kids = data.map(([tag, attrs]) => {
    const a = Object.entries(attrs).filter(([k]) => k !== 'key').map(([k, v]) => `${kebab(k)}="${v}"`).join(' ');
    return `<${tag} ${a}/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" aria-hidden="true" focusable="false">${kids}</svg>`;
};

const marquee = ['near.svg|NEAR Intents', 'sol.svg|Solana', '|Stellar Soroban', '|Panta', '|Defuse', '|Groq', '|FossaPay']
  .map((s) => { const [img, t] = s.split('|'); return `<span class="mq-item">${img ? `<img src="assets/${img}" alt="">` : ''}${t}</span>`; }).join('');

let html = fs.readFileSync('src/index.template.html', 'utf8');
html = html.replace(/\{\{i:(\w+):(\d+)\}\}/g, (_, n, s) => svg(n, +s));
html = html.split('{{marquee}}').join(marquee);

const ICONS = {};
for (const n of ['UserGroupIcon', 'ChartLineData01Icon', 'BookOpen01Icon']) ICONS[n] = svg(n, 16);
const js = fs.readFileSync('src/app.js', 'utf8').replace('/*ICONS*/{}', JSON.stringify(ICONS));

fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', html);
fs.writeFileSync('dist/app.js', js);
fs.copyFileSync('src/styles.css', 'dist/styles.css');
fs.mkdirSync('dist/live', { recursive: true });
fs.copyFileSync('src/live/index.html', 'dist/live/index.html');
fs.cpSync('src/pitch/img', 'dist/pitch-img', { recursive: true });
fs.writeFileSync('dist/pitch.html', fs.readFileSync('src/pitch/index.html', 'utf8').replaceAll('img/', 'pitch-img/'));
for (const f of ['callit-pitch.pdf', 'callit-stellar-film.mp4']) if (fs.existsSync('src/media/' + f)) fs.copyFileSync('src/media/' + f, 'dist/' + f);
// bring in the Flutter web app (served at /app/) and the vercel config
if (fs.existsSync('../callitApp/build/web')) fs.cpSync('../callitApp/build/web', 'dist/app', { recursive: true });
{ const vc = JSON.parse(fs.readFileSync('vercel.json', 'utf8')); delete vc.buildCommand; delete vc.outputDirectory; fs.writeFileSync('dist/vercel.json', JSON.stringify(vc, null, 2)); } // dist is deployed prebuilt
console.log('built', (html.length / 1024).toFixed(1) + 'kB html');
