/* ==========================================================================
   HAKAN CINEVIZ PORTFOLIO — JAVASCRIPT (AUTO-LOCALE & INTERACTIONS)
   ========================================================================== */

const translations = {
  tr: {
    nav_about: "Hakkımda",
    nav_projects: "Projeler",
    nav_stack: "Teknolojiler",
    nav_contact: "İletişim",

    hero_title_1: "Fikirleri koda,",
    hero_title_2: "akıcı araçlara ve sistemlere",
    hero_title_3: "dönüştürüyorum.",
    hero_bio: "Ben <strong>Hakan Cineviz</strong> (<code>@HakanBabus</code>). BEUN'de Bilgisayar Mühendisliği okuyorum; pratik geliştirici araçları, yapay zekâ iş akışları ve oyun sunucuları için yazılımlar üretmeyi seviyorum.",
    hero_btn_projects: "Projelerimi İncele",
    hero_btn_contact: "İletişime Geç",
    stat_repos: "GitHub Deposu",
    stat_stars: "Proje Yıldızı",
    stat_edu: "Bilgisayar Mühendisliği",

    about_tag: "Kısaca",
    about_title: "Neler geliştiriyorum?",
    about_summary: "Kullanıcıyı yormayan yerel geliştirici araçları, doğrulanabilir yapay zekâ iş akışları ve toplulukların işini kolaylaştıran oyun sunucusu eklentileri geliştiriyorum. Odağım; hızlı çalışan, anlaşılır ve gerçekten kullanılabilir yazılımlar üretmek.",
    repo_description_loading: "GitHub açıklaması yükleniyor…",
    about_story_badge: "Geliştirici & Sistem Tasarımcısı",
    about_story_heading: "Fikirleri kaba deneylerden alıp <span class=\"text-highlight\">kararlı ve akıcı araçlara</span> dönüştürüyorum.",
    about_story_body: "Bülent Ecevit Üniversitesi Bilgisayar Mühendisliği öğrencisiyim. Yazılım geliştirirken odağım; kullanıcıyı yormayan yerel araçlar, otonom alt ajanlarla çalışan yapay zekâ iş akışları ve yüksek performanslı sunucu altyapıları inşa etmek.",
    hl_1_t: "Local-First Mimarisi",
    hl_1_d: "Kullanıcı verisinin yerelde kaldığı, ultra hızlı masaüstü araçları.",
    hl_2_t: "Otonom Ajan Orkestrasyonu",
    hl_2_d: "Sınırlandırılmış alt ajanlar ve katı doğrulama adımlarıyla güvenilir kod üretimi.",
    pod_ai_t: "Multi-Agent & AI Orkestrasyonu",
    pod_ai_d: "LLM'leri basit birer metin üreticisi olarak değil; planlama, alt ajan yönetimi ve test odaklı doğrulama süreçlerine sahip sistemler olarak kullanıyorum.",
    pod_desktop_t: "Masaüstü & Kurgu Yazılımları",
    pod_desktop_d: "Hızlı ve hafif masaüstü video düzenleyicileri inşa ederek, video işleme yükünü yerel donanımda akıcı hale getiriyorum.",
    pod_server_t: "Sistem & Minecraft Sunucu Altyapısı",
    pod_server_d: "PocketMine-MP sunucu çekirdeği ve Bedrock protokolleri üzerinde yüksek performanslı PHP güvenlik ve otomasyon eklentileri geliştirdim.",

    projects_tag: "Çalışmalarım",
    projects_title: "Projeler",
    nav_dayvellum: "Dayvellum",
    dv_tag: "Öne Çıkan Proje",
    dv_badge: "Android · Flutter",
    dv_status: "Geliştirme aşamasında",
    dv_lead: "Defterin gibi çiz, yaz, sakla.",
    dv_text: "Dayvellum, çizimi ve notu bir araya getiren Android defter uygulaması. Defterlerin rafta durur, açınca gerçek bir kitap gibi sayfaları çevrilir.",
    dv_f1_t: "Kâğıt gibi çizim",
    dv_f1_d: "Sekiz kalem ucu, silgi, neon kalem ve şekil düzeltme. Sayfa kalabalıklaşsa bile akıcı kalır.",
    dv_f2_t: "Her şey tek sayfada",
    dv_f2_d: "Çizime fotoğraf, metin ve kontrol listesi ekle. Katmanlarla düzenle, istediğin an geri al.",
    dv_f3_t: "Sana uyan sayfa",
    dv_f3_d: "Geniş yatay sayfa ya da ayrı dikey yapraklar. Çizgili, kareli, noktalı kâğıt ve kişisel kapaklar.",
    dv_f4_t: "Verin cihazında",
    dv_f4_d: "Hesap ya da bulut gerekmez. Defterini <code>.dayvellum</code> dosyasıyla yedekle, başka cihaza taşı.",
    dv_f5_t: "Sana göre görünüm",
    dv_f5_d: "Açık ve koyu tema, Türkçe ve İngilizce.",
    dv_cap1: "Defter rafı",
    dv_cap2: "Keşfet: kapak galerisi",
    dv_note: "Tablet ve kalem testleri sürüyor. Ekran görüntüleri web önizlemesinden alınmıştır.",

    desc_quickgrab: "1000+ site için yt-dlp ve FFmpeg destekli modern Windows masaüstü video ve ses indirici.",
    rebrise_badge: "Minecraft Sunucusu",
    desc_rebrise: "Geliştirdiğim ve yönettiğim Minecraft sunucusu. PHP ve JavaScript yazmayı, sunucu ve oyun ekonomisi yönetimini bu projeyle öğrendim.",
    rebrise_tag: "Sunucu Yönetimi",
    rebrise_domain: "Eski alan adı",

    desc_agentmaxxing: "Ana context'i temiz tutan, açık LUNA worker packet'ları ve doğrulanabilir handoff'lar kullanan hafif Codex orkestrasyon skill'i.",
    desc_cutloc: "Hızlı masaüstü kurgu için geliştirilmiş React ve FFmpeg tabanlı yerel video düzenleyici.",
    modelcheck_badge: "3B Görüntüleyici",
    desc_modelcheck: "GLB modellerini tarayıcıda aç, kesit al ve sürümleri karşılaştır. Kodlama ajanları da komut satırından inceleme görselleri oluşturabilir ve etkileşimli bağlantılar paylaşabilir.",
    modelcheck_demo: "Canlı demoyu aç",
    desc_visionoffload: "Görsel işleri izole worker'lara devrederek ana ajan context'ini temiz tutan küçük bir Agent Skill.",
    desc_badword: "PocketMine-MP sunucuları için yapılandırılabilir sohbet filtreleme ve küfür engelleme eklentisi.",
    desc_easyannouncement: "PocketMine-MP sunucuları için otomatik zamanlayıcılı ve komut tabanlı duyuru yönetim eklentisi.",
    desc_hologramapi: "PocketMine-MP sunucuları için hologram ve yüzen metin yönetim kütüphanesi.",

    stack_tag: "Teknolojiler",
    stack_title: "Kullandığım Teknolojiler",
    stack_langs: "Diller",
    stack_frameworks: "Frameworkler & Kütüphaneler",
    stack_arch: "Mimariler & İş Akışları",

    contact_title: "Bana Doğrudan Ulaşın",
    contact_desc: "Staj, iş birliği, açık kaynak projeler veya fikir alışverişi için doğrudan e-posta atabilir veya LinkedIn üzerinden bağlantı kurabilirsiniz.",
    email_primary_label: "Birincil İletişim E-Postası",
    btn_copy: "Kopyala",
    footer_copy: "© 2026 Hakan Cineviz. GitHub Pages üzerinde barındırılmaktadır.",
    footer_top: "Yukarı Çık ↑",

    toast_copied: "✉️ E-posta adresi panoya kopyalandı: hakancineviz8@gmail.com"
  },

  en: {
    nav_about: "About",
    nav_projects: "Projects",
    nav_stack: "Tech Stack",
    nav_contact: "Contact",

    hero_title_1: "Turning ideas into code,",
    hero_title_2: "fluid developer tools,",
    hero_title_3: "and systems.",
    hero_bio: "I'm <strong>Hakan Cineviz</strong> (<code>@HakanBabus</code>), a Computer Engineering student at BEUN. I enjoy building practical developer tools, AI workflows, and software for game servers.",
    hero_btn_projects: "Explore Projects",
    hero_btn_contact: "Get in touch",
    stat_repos: "GitHub Repositories",
    stat_stars: "Project Stars",
    stat_edu: "Computer Engineering",

    about_tag: "In short",
    about_title: "What I build",
    about_summary: "I build local developer tools that stay out of the way, verifiable AI workflows, and game-server plugins that make communities easier to run. My focus is software that is fast, clear, and genuinely useful.",
    repo_description_loading: "Loading GitHub description…",
    about_story_badge: "Developer & Systems Designer",
    about_story_heading: "Turning ideas from rough prototypes into <span class=\"text-highlight\">stable, fluid software</span>.",
    about_story_body: "Computer Engineering student at Bülent Ecevit University. My focus centers on zero-friction local-first tools, bounded autonomous AI workflows, and high-throughput server infrastructures.",
    hl_1_t: "Local-First Architecture",
    hl_1_d: "High-speed desktop tools keeping all user data strictly on device.",
    hl_2_t: "Autonomous Agent Workflows",
    hl_2_d: "Reliable code synthesis via bounded subagents and test-driven verification.",
    pod_ai_t: "Multi-Agent & AI Orchestration",
    pod_ai_d: "Engineering LLMs into goal-driven systems featuring strict planning, subagent execution, and verification pipelines.",
    pod_desktop_t: "Desktop & Media Tooling",
    pod_desktop_d: "Building fast, lightweight desktop video editors that offload processing cleanly onto local hardware.",
    pod_server_t: "Systems & Minecraft Infrastructure",
    pod_server_d: "Developing high-performance PHP security, moderation, and automation plugins on PocketMine-MP and Bedrock protocols.",

    projects_tag: "Work",
    projects_title: "Projects",
    nav_dayvellum: "Dayvellum",
    dv_tag: "Featured Project",
    dv_badge: "Android · Flutter",
    dv_status: "In development",
    dv_lead: "Draw, write, keep. Like a real notebook.",
    dv_text: "Dayvellum is an Android notebook app that brings drawing and notes together. Your notebooks sit on a shelf and open like real books, with pages that turn.",
    dv_f1_t: "Drawing like paper",
    dv_f1_d: "Eight pen tips, eraser, neon pen and shape correction. Stays fluid even on crowded pages.",
    dv_f2_t: "Everything on one page",
    dv_f2_d: "Add photos, text and checklists to a drawing. Organize with layers and undo any time.",
    dv_f3_t: "Pages that fit you",
    dv_f3_d: "One wide landscape page or separate portrait leaves. Ruled, grid and dotted paper, personal covers.",
    dv_f4_t: "Your data stays on device",
    dv_f4_d: "No account or cloud needed. Back up a notebook as a <code>.dayvellum</code> file and move it to another device.",
    dv_f5_t: "Looks the way you like",
    dv_f5_d: "Light and dark themes, Turkish and English.",
    dv_cap1: "Notebook shelf",
    dv_cap2: "Discover: cover gallery",
    dv_note: "Tablet and stylus testing is ongoing. Screenshots are from the web preview.",

    desc_quickgrab: "Modern Windows desktop video & audio downloader for 1000+ sites powered by yt-dlp & FFmpeg.",
    rebrise_badge: "Minecraft Server",
    desc_rebrise: "A Minecraft server I developed and managed. Through this project, I learned PHP and JavaScript, server administration, and in-game economy management.",
    rebrise_tag: "Server Administration",
    rebrise_domain: "Former domain",

    desc_agentmaxxing: "Lightweight Codex orchestration skill that keeps the main context clean with explicit LUNA worker packets and verifiable handoffs.",
    desc_cutloc: "Experimental local-first video editor built with React, Fastify, and FFmpeg for desktop workflows.",
    modelcheck_badge: "3D Viewer",
    desc_modelcheck: "Open GLB files in the browser, explore cutaways, and compare revisions. Coding agents can render review images from the terminal and share interactive review links.",
    modelcheck_demo: "Open live demo",
    desc_visionoffload: "A tiny Agent Skill that keeps raw visual context out of the main session by offloading image work to isolated visual workers.",
    desc_badword: "Configurable chat filter and profanity blocking security plugin for PocketMine-MP.",
    desc_easyannouncement: "Automated scheduler and command announcement plugin for PocketMine-MP API 4-5.",
    desc_hologramapi: "Hologram and floating text virion library for PocketMine-MP servers.",

    stack_tag: "Technologies",
    stack_title: "Technologies & Tooling",
    stack_langs: "Languages",
    stack_frameworks: "Frameworks & Libraries",
    stack_arch: "Architectures & Workflows",

    contact_title: "Get In Touch Directly",
    contact_desc: "For internships, project collaborations, open-source work, or questions, feel free to send an email or connect on LinkedIn.",
    email_primary_label: "Primary Contact Email",
    btn_copy: "Copy",
    footer_copy: "© 2026 Hakan Cineviz. Hosted on GitHub Pages.",
    footer_top: "Back to Top ↑",

    toast_copied: "✉️ Email copied to clipboard: hakancineviz8@gmail.com"
  }
};

// Automatic Locale Detection (Turkish for Turkish systems, English for all others by default)
function getInitialLanguage() {
  const saved = localStorage.getItem('pref_lang');
  if (saved && (saved === 'tr' || saved === 'en')) {
    return saved;
  }
  const browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
  return browserLang.startsWith('tr') ? 'tr' : 'en';
}

let currentLang = getInitialLanguage();

document.addEventListener('DOMContentLoaded', () => {
  initLanguageSwitcher();
  initClipboardActions();
  initSpotlight();
  initCardTilt();
  initSectionNavigation();
  fetchGitHubMetrics();
});

// Global language switcher function
window.switchLanguage = function(lang) {
  if (lang !== 'tr' && lang !== 'en') return;
  currentLang = lang;
  try {
    localStorage.setItem('pref_lang', lang);
  } catch (e) {}

  const langBtns = document.querySelectorAll('.lang-btn');
  langBtns.forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  document.querySelectorAll('[data-i18n]').forEach(el => {
    if (el.dataset.liveDescription === 'true') return;
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });

  document.documentElement.setAttribute('lang', lang);
};

function initLanguageSwitcher() {
  window.switchLanguage(currentLang);

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.lang-btn');
    if (btn) {
      e.preventDefault();
      const selected = btn.getAttribute('data-lang');
      if (selected) {
        window.switchLanguage(selected);
      }
    }
  });
}

/* --------------------------------------------------------------------------
   1. One-Click Copy Actions & Toast Notification
   -------------------------------------------------------------------------- */
function initClipboardActions() {
  const copyButtons = document.querySelectorAll('.copy-mail-btn');
  const email = "hakancineviz8@gmail.com";

  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(email).then(() => {
        const copyTextEl = btn.querySelector('.copy-text');
        const originalText = copyTextEl ? copyTextEl.innerText : null;

        if (copyTextEl) {
          copyTextEl.innerText = (currentLang === 'tr' ? 'Kopyalandı! ✓' : 'Copied! ✓');
          setTimeout(() => {
            if (originalText && originalText.includes('@')) {
              copyTextEl.innerText = email;
            } else {
              copyTextEl.innerText = translations[currentLang].btn_copy || 'Kopyala';
            }
          }, 2400);
        }

        showToast(translations[currentLang].toast_copied);
      });
    });
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.innerText = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

/* --------------------------------------------------------------------------
   2. Mouse Spotlight Follower
   -------------------------------------------------------------------------- */
function initSpotlight() {
  const spotlight = document.getElementById('cursor-spotlight');
  if (!spotlight) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    spotlight.remove();
    return;
  }

  let mouseX = 0, mouseY = 0;
  let currentX = 0, currentY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animate() {
    currentX += (mouseX - currentX) * 0.15;
    currentY += (mouseY - currentY) * 0.15;
    spotlight.style.left = `${currentX}px`;
    spotlight.style.top = `${currentY}px`;
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}

/* --------------------------------------------------------------------------
   3. 3D Card Tilt Micro-Interactions
   -------------------------------------------------------------------------- */
function initCardTilt() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const cards = document.querySelectorAll('.compact-card, .about-card, .channel-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -3;
      const rotateY = ((x - centerX) / centerX) * 3;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
    });
  });
}

/* --------------------------------------------------------------------------
   4. Active navigation
   -------------------------------------------------------------------------- */
function initSectionNavigation() {
  const links = document.querySelectorAll('.nav-link[href^="#"]');
  const sections = [...links]
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (!('IntersectionObserver' in window) || !sections.length) return;

  const observer = new IntersectionObserver(entries => {
    const current = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!current) return;
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current.target.id}`);
    });
  }, { rootMargin: '-28% 0px -58% 0px', threshold: [0.1, 0.35, 0.6] });

  sections.forEach(section => observer.observe(section));
}

/* --------------------------------------------------------------------------
   5. Live GitHub Repos & Stars Fetcher
   -------------------------------------------------------------------------- */
async function fetchGitHubMetrics() {
  const repoStat = document.getElementById('stat-repos');
  const starStat = document.getElementById('stat-stars');

  try {
    const res = await fetch('https://api.github.com/users/HakanBabus/repos?per_page=100');
    if (res.ok) {
      const repos = await res.json();
      if (Array.isArray(repos) && repos.length > 0) {
        // 1. Dinamik Toplam Repo Sayısı
        if (repoStat) {
          repoStat.innerText = `${repos.length}+`;
        }

        // 2. Dinamik Toplam Yıldız Sayısı ve Repo Eşleştirme
        let totalStars = 0;
        const starMap = {};

        repos.forEach(repo => {
          const stars = repo.stargazers_count || 0;
          totalStars += stars;
          starMap[repo.name.toLowerCase()] = stars;
        });

        if (starStat) {
          starStat.innerText = `⭐ ${totalStars}+`;
        }

        // 3. Each card gets the live GitHub description and star count.
        document.querySelectorAll('.compact-card[data-repo]').forEach(card => {
          const repoKey = card.getAttribute('data-repo').toLowerCase();
          const repo = repos.find(item => item.name.toLowerCase() === repoKey);
          if (repo) {
            const starBadge = card.querySelector('.compact-star');
            if (starBadge) {
              starBadge.innerText = `⭐ ${repo.stargazers_count || 0}`;
            }

            const description = card.querySelector('[data-repo-description]');
            if (description && typeof repo.description === 'string' && repo.description.trim()) {
              description.textContent = repo.description.trim();
              description.dataset.liveDescription = 'true';
            }
          }
        });
      }
    }
  } catch (err) {
    console.log('GitHub API offline / rate-limited, fallback values in use.');
  }
}
