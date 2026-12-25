/* Turkish lives in index.html. English lives here, keyed by data-i / data-alt / data-label. */
const EN = {
  title: 'Hakan Cineviz: Meshwork and other projects',
  desc: 'Hakan Cineviz (HakanBabus), Computer Engineering student at BEUN. Meshwork, a 3D engine for AI agents, plus desktop tools and game-server software.',
  skip: 'Skip to projects', nav_label: 'Main navigation', menu: 'Menu',
  nav_more: 'More projects', nav_about: 'About', nav_contact: 'Contact',
  hero_title: 'Turning ideas into code, fluid developer tools, and systems.',
  hero_bio: "I'm Hakan Cineviz (@HakanBabus), a Computer Engineering student at BEUN. I enjoy building developer tools, AI workflows, and software for game servers.",
  hero_cta: 'See Meshwork', hero_contact: 'Get in touch',
  fern_alt: 'Fern, a yellow robot holding a blue watering can beside a clay flower pot',
  fern_note: 'This is Fern, made with Meshwork. Drag to turn it.', replay: 'Water again',
  mw_lead: '3D models your AI agent can actually finish.',
  mw_text: 'You write one sentence and the agent builds the model in Python. Meshwork checks every step and sends unfinished work back. You end up with a textured GLB file and a path-traced picture.',
  mw_cta: 'View on GitHub', mw_mit: 'MIT license',
  room_alt: 'Living room at dusk with a lit fireplace, a cream sofa, a patterned rug, and warm lamps',
  room_q: 'Build a cozy modern living room.',
  room_note: 'One sentence, 12 minutes, Claude Sonnet 5.6. Touched up since: three blankets lowered by 1 cm and a better floor material.',
  box_alt: 'A worn red toolbox with its lid open',
  move_t: 'Models can move',
  move_d: 'A lid that opens, a crank that turns, a stalk that bends, a product that assembles itself. The movement is inside the GLB and is checked before it ships. A door that swings through its frame is refused.',
  move_l: 'Open the lid',
  after_alt: 'Final: a detailed blue chronograph on a leather strap',
  before_alt: 'First round: the watch dial is buried under bare steel',
  compare: 'Compare before and after', before: 'Before', after: 'After',
  gate_t: 'It says no until the work holds up',
  gate_d: 'Every model passes six gates. On this watch every number was right, but the dial was buried under steel. The last gate made the agent look at the picture, and the mistake was found.',
  gates: '<li>Brief</li><li>Build</li><li>Spec</li><li>Mesh</li><li>Craft</li><li>Look</li>',
  gate_n: 'The mistake on the left was recreated for this picture.',
  film_alt: 'Silent film: a boat in a storm, a keeper lighting the lamp, and the boat at the jetty in the morning',
  film_t: 'One Light Is Enough',
  film_d: 'A silent cut from a 30-second film. Meshwork made the lighthouse islet and the boat. The sea, sky, light, and camera come from a separate renderer written for the film.',
  film_play: 'Play film', film_pause: 'Pause film',
  gal_t: 'All of it written in Python',
  g1: 'Gramophone', g2: 'Blossom shrine', g3: 'Stadium, 12,904 seats', g4: 'Arcade cabinet', g5: 'Alpine valley',
  g1_alt: 'Antique gramophone with a brass horn', g2_alt: 'Red torii gate and a small shrine under a cherry tree', g3_alt: 'Football stadium lit up at night', g4_alt: 'Arcade cabinet with a glowing marquee', g5_alt: 'Alpine valley with a forest and a watchtower',
  try_t: 'Try it yourself', try_d: 'You need git and uv. This builds the arcade cabinet and opens it in your browser.',
  copy: 'Copy', copied: 'Copied', copy_fail: 'Could not copy',
  more_t: 'More projects', gr_desk: 'Desktop', gr_ai: 'AI', gr_old: 'Archive',
  d_quickgrab: 'Modern Windows desktop video and audio downloader for 1000+ sites, powered by yt-dlp and FFmpeg.',
  latest: 'Download the latest release',
  d_cutloc: 'Experimental local-first video editor built with React, Fastify, and FFmpeg for desktop workflows.',
  d_agent: 'Lightweight Codex orchestration skill. It hands work to subagents in explicit packets, keeps the main context clean, and makes handoffs verifiable.',
  d_vision: 'A tiny Agent Skill that keeps the main context clean by handing image work to separate visual workers.',
  d_rebrise: 'A Minecraft server I developed and managed. Through this project I learned PHP and JavaScript, server administration, and in-game economy management.',
  rb_tags: 'PHP, JavaScript, server administration. Former domain:',
  d_badword: 'Configurable chat filter and profanity blocking plugin for PocketMine-MP servers.',
  d_easy: 'Scheduled and command-based announcement plugin for PocketMine-MP servers.',
  d_holo: 'Hologram and floating text library for PocketMine-MP servers.',
  d_modelcheck: 'A viewer that opens GLB models in the browser, cuts sections, and compares revisions. No longer developed.',
  demo: 'Open the demo',
  dv_lead: 'Draw, write, keep. Like a real notebook.',
  dv_text: 'Dayvellum is an Android notebook app that brings drawing and notes together. Your notebooks sit on a shelf and open like real books, with pages that turn.',
  dv_status: 'In development.', dv_a1: 'Dayvellum notebook shelf', dv_a2: 'Dayvellum Discover screen: cover gallery',
  dv_c1: 'Notebook shelf', dv_c2: 'Discover: cover gallery',
  f1t: 'Drawing like paper', f1d: 'Eight pen tips, eraser, neon pen and shape correction. Stays fluid even on crowded pages.',
  f2t: 'Everything on one page', f2d: 'Add photos, text and checklists to a drawing. Organize with layers and undo any time.',
  f3t: 'Pages that fit you', f3d: 'One wide landscape page or separate portrait leaves. Ruled, grid and dotted paper, personal covers.',
  f4t: 'Your data stays on device', f4d: 'No account or cloud needed. Back up a notebook as a .dayvellum file and move it to another device.',
  f5t: 'Looks the way you like', f5d: 'Light and dark themes, Turkish and English.',
  dv_note: 'Tablet and stylus testing is ongoing. Screenshots are from the web preview.',
  ab_t: 'What I build',
  ab_d: 'I build local developer tools that stay out of the way, verifiable AI workflows, and game-server plugins that make communities easier to run. My focus is software that is fast, clear, and genuinely useful.',
  st_lang: 'Languages', st_fw: 'Frameworks and libraries', st_arch: 'Architectures and workflows',
  st_arch_d: 'Multi-agent AI systems, local-first tooling, game server scripting, desktop workflows',
  ct_t: 'Get in touch directly',
  ct_d: 'For internships, collaborations, open-source work, or an exchange of ideas, send an email or connect on LinkedIn.',
  foot: '© 2026 Hakan Cineviz. Hosted on GitHub Pages.', up: 'Back to top'
};
const TR = { film_pause: 'Filmi durdur', copied: 'Kopyalandı', copy_fail: 'Kopyalanamadı' };

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const meta = $('meta[name=description]');
TR.title = document.title;
TR.desc = meta.content;

const slots = [
  ...$$('[data-i]').map(e => [e.dataset.i, v => { e.innerHTML = v; }, e.innerHTML]),
  ...$$('[data-alt]').map(e => [e.dataset.alt, v => { e.alt = v; }, e.alt]),
  ...$$('[data-label]').map(e => [e.dataset.label, v => e.setAttribute('aria-label', v), e.getAttribute('aria-label')])
];
for (const [k, , v] of slots) TR[k] ??= v;

let lang = 'tr';
let totals = null;
const t = k => (lang === 'tr' ? TR : EN)[k];

function store(k, v) {
  try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; }
}
function setLang(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.title = t('title');
  meta.content = t('desc');
  for (const [k, put] of slots) put(t(k));
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  filmLabel();
  showTotals();
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => { store('pref_lang', b.dataset.lang); setLang(b.dataset.lang); }));

/* menu */
const burger = $('.burger'), menu = $('#menu');
const openMenu = on => { menu.classList.toggle('open', on); burger.setAttribute('aria-expanded', on); };
burger.addEventListener('click', () => openMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => e.target.closest('a') && openMenu(false));
document.addEventListener('click', e => e.target.closest('.top') || openMenu(false));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('open')) { openMenu(false); burger.focus(); }
});
const spy = new IntersectionObserver(es => es.forEach(e => {
  const a = $(`#menu a[href="#${e.target.id}"]`);
  if (e.isIntersecting) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
}), { rootMargin: '-45% 0px -54% 0px' });
$$('#menu a').forEach(a => spy.observe($(a.getAttribute('href'))));

/* copy */
let toastTimer;
$$('[data-copy]').forEach(b => b.addEventListener('click', async () => {
  const box = $('#toast');
  let ok = true;
  try { await navigator.clipboard.writeText($(b.dataset.copy).textContent.trim()); } catch { ok = false; }
  box.textContent = t(ok ? 'copied' : 'copy_fail');
  box.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove('on'), 2200);
}));

/* before / after */
const cmp = $('#compare'), cmpIn = $('input', cmp);
const slide = () => {
  const p = cmpIn.value / 100;
  cmp.style.setProperty('--x', `calc(22px + (100% - 44px) * ${p})`);
};
cmpIn.addEventListener('input', slide);
slide();

/* film: plays while on screen, unless the visitor stopped it or prefers less motion */
const film = $('#film'), filmBtn = $('#film-btn');
const saver = navigator.connection?.saveData === true;
let filmWanted = !calm.matches && !saver, filmSeen = false;
function filmLabel() { filmBtn.textContent = t(film.paused ? 'film_play' : 'film_pause'); }
const runFilm = () => { if (filmWanted && filmSeen) film.play().catch(() => {}); else film.pause(); };
film.addEventListener('play', filmLabel);
film.addEventListener('pause', filmLabel);
filmBtn.addEventListener('click', () => { filmWanted = film.paused; filmSeen = true; runFilm(); });
new IntersectionObserver(([e]) => { filmSeen = e.isIntersecting; runFilm(); }, { threshold: 0.25 }).observe(film);

/* GitHub stars, asked for once per visit */
function showTotals() {
  const el = $('#totals');
  if (!totals) return;
  el.hidden = false;
  el.textContent = lang === 'tr'
    ? `GitHub'da ${totals.repos} açık depo, ${totals.stars} yıldız.`
    : `${totals.repos} public repositories and ${totals.stars} stars on GitHub.`;
}
async function github() {
  let list = null;
  try { list = JSON.parse(sessionStorage.getItem('gh')); } catch { /* storage blocked */ }
  if (!list) {
    try {
      const r = await fetch('https://api.github.com/users/HakanBabus/repos?per_page=100');
      if (!r.ok) return;
      list = (await r.json()).map(x => [x.name, x.stargazers_count]);
      sessionStorage.setItem('gh', JSON.stringify(list));
    } catch { if (!list) return; }
  }
  const map = new Map(list);
  totals = { repos: list.length, stars: list.reduce((s, x) => s + x[1], 0) };
  showTotals();
  $$('.stars').forEach(e => {
    const n = map.get(e.dataset.repo);
    if (n > 0) { e.textContent = `★ ${n}`; e.hidden = false; }
  });
}

const saved = store('pref_lang');
setLang(saved === 'tr' || saved === 'en' ? saved : navigator.language.toLowerCase().startsWith('tr') ? 'tr' : 'en');

/* 3D: posters stay when WebGL is missing or the visitor saves data */
addEventListener('load', () => {
  github();
  if (saver) return;
  const start = () => import('./scene.js?v=5.0').then(m => m.start(calm)).catch(e => console.warn('3D off:', e.message));
  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 1500 }); else setTimeout(start, 300);
});
