// ===========================================================
// SETUP
// ===========================================================
const isTouch = window.matchMedia('(hover: none)').matches;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ===========================================================
// CUSTOM CURSOR
// ===========================================================
if (!isTouch) {
  const dot = document.querySelector('.cursor-dot');
  const glow = document.querySelector('.cursor-glow');
  let mx = window.innerWidth / 2, my = window.innerHeight / 2;
  let gx = mx, gy = my;

  window.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
  });

  function animateGlow(){
    gx += (mx - gx) * 0.12;
    gy += (my - gy) * 0.12;
    glow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%,-50%)`;
    requestAnimationFrame(animateGlow);
  }
  animateGlow();

  document.querySelectorAll('a, button, .project-card, .fan-card').forEach(el => {
    el.addEventListener('mouseenter', () => { dot.style.transform += ' scale(2.2)'; dot.style.opacity = '0.6'; });
    el.addEventListener('mouseleave', () => { dot.style.opacity = '1'; });
  });
}

// ===========================================================
// NAV TOGGLE (mobile)
// ===========================================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', open);
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  navToggle.classList.remove('open');
}));

// ===========================================================
// SCROLL REVEAL
// ===========================================================
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

// ===========================================================
// HERO BLOB PARALLAX
// ===========================================================
if (!isTouch && !prefersReducedMotion) {
  const blobA = document.querySelector('.blob-a');
  const blobB = document.querySelector('.blob-b');
  const hero = document.querySelector('.hero');

  hero.addEventListener('mousemove', (e) => {
    const { innerWidth: w, innerHeight: h } = window;
    const px = (e.clientX / w - 0.5);
    const py = (e.clientY / h - 0.5);
    blobA.style.transform = `translate(${px * 40}px, ${py * 40}px)`;
    blobB.style.transform = `translate(${px * -50}px, ${py * -50}px)`;
  });

  // card fan tilt
  const fan = document.getElementById('cardFan');
  const cards = fan.querySelectorAll('.fan-card');
  fan.addEventListener('mousemove', (e) => {
    const rect = fan.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    cards.forEach(card => {
      const depth = parseFloat(card.dataset.depth);
      card.style.setProperty('--fan-lift', `${-py * 20 * depth}px`);
    });
  });
  fan.addEventListener('mouseleave', () => {
    cards.forEach(card => card.style.setProperty('--fan-lift', '0px'));
  });
}

// ===========================================================
// PROJECT DATA + THUMBNAIL SVGs
// ===========================================================
const projects = [
  {
    title: 'AI CSV Graph Visualization Platform',
    desc: 'An AI-powered platform for visualizing CSV data through interactive charts, natural language queries, and a conversational AI assistant — turning raw spreadsheets into readable insight.',
    tags: ['Jupyter Notebook', 'AI Chat', 'Data Viz'],
    link: 'https://github.com/SakinaMuzzammil/ai_csv_graph_visualization_platform',
    thumb: 'chart'
  },
  {
    title: 'Smart Parking System',
    desc: 'An Android-based system for vehicle registration, parking slot booking, digital ticket generation, payment management, and real-time availability tracking.',
    tags: ['Java', 'Android', 'Real-time'],
    link: 'https://github.com/SakinaMuzzammil/Smart_parking_system',
    thumb: 'parking'
  },
  {
    title: 'Face Detection System',
    desc: 'A Python-based real-time face detection system combining OpenCV, dlib, HOG, CNN, and SSD for robust image and video processing.',
    tags: ['Python', 'OpenCV', 'Computer Vision'],
    link: 'https://github.com/SakinaMuzzammil/face_detection_system',
    thumb: 'face'
  },
  {
    title: 'Fractal Tree Visualizer',
    desc: 'A recursive fractal tree generator built with Python Turtle Graphics, with configurable recursion depth, branch length, angle, and animation speed.',
    tags: ['Python', 'Turtle Graphics', 'Recursion'],
    link: 'https://github.com/SakinaMuzzammil/fractal_tree_visualizer',
    thumb: 'tree'
  },
  {
    title: 'Online Examination System',
    desc: 'A web-based exam platform built with PHP, MySQL, HTML, CSS and JavaScript — featuring secure authentication, exam management, and automated result processing.',
    tags: ['PHP', 'MySQL', 'JavaScript'],
    link: 'https://github.com/SakinaMuzzammil/online_examination_system',
    thumb: 'exam'
  }
];

function thumbSVG(kind){
  const common = 'width="100%" height="100%" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg"';
  // shared browser-window chrome so every thumbnail reads as a real product shot
  const chrome = `
    <rect x="14" y="14" width="272" height="172" rx="12" fill="#12121d" stroke="var(--border)" stroke-width="1.5"/>
    <rect x="14" y="14" width="272" height="26" rx="12" fill="#181826"/>
    <rect x="14" y="28" width="272" height="12" fill="#181826"/>
    <circle cx="30" cy="27" r="3.5" fill="#4a4560"/>
    <circle cx="42" cy="27" r="3.5" fill="#4a4560"/>
    <circle cx="54" cy="27" r="3.5" fill="#4a4560"/>
  `;
  switch(kind){
    case 'chart':
      return `<svg ${common}>
        <defs>
          <linearGradient id="gChart" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--violet)" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="var(--violet)" stop-opacity="0"/>
          </linearGradient>
        </defs>
        ${chrome}
        <g transform="translate(0,4)">
          <line x1="42" y1="70" x2="42" y2="160" stroke="var(--border)" stroke-width="1"/>
          <line x1="42" y1="160" x2="268" y2="160" stroke="var(--border)" stroke-width="1"/>
          <path d="M42,140 L80,110 L118,128 L156,80 L194,95 L232,55 L268,72 L268,160 L42,160 Z" fill="url(#gChart)"/>
          <polyline points="42,140 80,110 118,128 156,80 194,95 232,55 268,72" fill="none" stroke="var(--violet)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="156" cy="80" r="4" fill="var(--indigo)"/>
          <circle cx="232" cy="55" r="4" fill="var(--rose)"/>
          <rect x="200" y="58" width="58" height="30" rx="6" fill="#1b1b2b" stroke="var(--border)" stroke-width="1"/>
          <text x="229" y="70" font-family="JetBrains Mono" font-size="8" fill="var(--text-dim)" text-anchor="middle">TREND</text>
          <text x="229" y="82" font-family="JetBrains Mono" font-size="10" fill="var(--rose)" text-anchor="middle">+42.8%</text>
        </g>
      </svg>`;
    case 'parking':
      return `<svg ${common}>
        ${chrome}
        <g transform="translate(0,6)">
          <rect x="34" y="55" width="232" height="118" rx="6" fill="#14141f"/>
          ${[0,1,2,3].map(i => `
            <rect x="${44 + i*57}" y="65" width="47" height="98" rx="6"
              fill="${i===1 ? 'rgba(124,108,240,0.16)' : 'none'}"
              stroke="${i===1 ? 'var(--violet)' : 'var(--border)'}" stroke-width="${i===1?2.5:1.5}"/>
            <text x="${44 + i*57 + 23.5}" y="120" font-family="JetBrains Mono" font-size="20"
              fill="${i===1?'var(--violet)':'var(--text-dim)'}" text-anchor="middle" opacity="${i===1?1:0.5}">P${i+1}</text>
          `).join('')}
          <rect x="58" y="90" width="19" height="12" rx="2" fill="var(--rose)" opacity="0.85"/>
          <rect x="172" y="90" width="19" height="12" rx="2" fill="var(--text-dim)" opacity="0.4"/>
          <rect x="229" y="90" width="19" height="12" rx="2" fill="var(--text-dim)" opacity="0.4"/>
          <text x="150" y="182" font-family="JetBrains Mono" font-size="9" fill="var(--text-dim)" text-anchor="middle">2 / 4 SLOTS AVAILABLE</text>
        </g>
      </svg>`;
    case 'face':
      return `<svg ${common}>
        ${chrome}
        <g transform="translate(0,4)">
          <rect x="105" y="52" width="90" height="108" rx="16" fill="rgba(124,108,240,0.06)" stroke="var(--violet)" stroke-width="1.5" stroke-dasharray="5 4"/>
          <circle cx="132" cy="98" r="5" fill="var(--indigo)"/>
          <circle cx="168" cy="98" r="5" fill="var(--indigo)"/>
          <path d="M128 130 Q150 146 172 130" fill="none" stroke="var(--rose)" stroke-width="3" stroke-linecap="round"/>
          <path d="M105 68 v-16 a6 6 0 0 1 6 -6 h16" fill="none" stroke="var(--violet)" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M195 68 v-16 a6 6 0 0 0 -6 -6 h-16" fill="none" stroke="var(--violet)" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M105 144 v16 a6 6 0 0 0 6 6 h16" fill="none" stroke="var(--violet)" stroke-width="2.5" stroke-linecap="round"/>
          <path d="M195 144 v16 a6 6 0 0 1 -6 6 h-16" fill="none" stroke="var(--violet)" stroke-width="2.5" stroke-linecap="round"/>
          <rect x="60" y="88" width="30" height="20" rx="4" fill="#1b1b2b" stroke="var(--border)"/>
          <text x="75" y="101" font-family="JetBrains Mono" font-size="9" fill="var(--rose)" text-anchor="middle">98%</text>
          <line x1="105" y1="106" x2="60" y2="98" stroke="var(--border)" stroke-width="1"/>
        </g>
      </svg>`;
    case 'tree':
      return `<svg ${common}>
        ${chrome}
        <g transform="translate(0,6)" stroke-linecap="round" fill="none">
          <line x1="150" y1="168" x2="150" y2="128" stroke="var(--text-dim)" stroke-width="5"/>
          <line x1="150" y1="128" x2="112" y2="92" stroke="var(--violet)" stroke-width="4"/>
          <line x1="150" y1="128" x2="188" y2="92" stroke="var(--violet)" stroke-width="4"/>
          <line x1="112" y1="92" x2="88" y2="60" stroke="var(--violet)" stroke-width="3"/>
          <line x1="112" y1="92" x2="122" y2="55" stroke="var(--violet)" stroke-width="3"/>
          <line x1="188" y1="92" x2="178" y2="55" stroke="var(--violet)" stroke-width="3"/>
          <line x1="188" y1="92" x2="212" y2="60" stroke="var(--violet)" stroke-width="3"/>
          <line x1="88" y1="60" x2="76" y2="38" stroke="var(--indigo)" stroke-width="2"/>
          <line x1="88" y1="60" x2="98" y2="35" stroke="var(--indigo)" stroke-width="2"/>
          <line x1="122" y1="55" x2="115" y2="30" stroke="var(--indigo)" stroke-width="2"/>
          <line x1="122" y1="55" x2="135" y2="32" stroke="var(--indigo)" stroke-width="2"/>
          <line x1="178" y1="55" x2="165" y2="32" stroke="var(--indigo)" stroke-width="2"/>
          <line x1="178" y1="55" x2="188" y2="30" stroke="var(--indigo)" stroke-width="2"/>
          <line x1="212" y1="60" x2="202" y2="35" stroke="var(--indigo)" stroke-width="2"/>
          <line x1="212" y1="60" x2="224" y2="38" stroke="var(--indigo)" stroke-width="2"/>
        </g>
        <g fill="var(--rose)">
          <circle cx="76" cy="38" r="3"/><circle cx="98" cy="35" r="3"/>
          <circle cx="115" cy="30" r="3"/><circle cx="135" cy="32" r="3"/>
          <circle cx="165" cy="32" r="3"/><circle cx="188" cy="30" r="3"/>
          <circle cx="202" cy="35" r="3"/><circle cx="224" cy="38" r="3"/>
        </g>
        <text x="150" y="188" font-family="JetBrains Mono" font-size="9" fill="var(--text-dim)" text-anchor="middle">DEPTH: 4  ·  ANGLE: 28°</text>
      </svg>`;
    case 'exam':
      return `<svg ${common}>
        ${chrome}
        <g transform="translate(0,4)">
          <rect x="95" y="52" width="110" height="118" rx="8" fill="#14141f" stroke="var(--border)" stroke-width="1.5"/>
          <rect x="95" y="52" width="110" height="20" rx="8" fill="rgba(124,108,240,0.12)"/>
          <text x="150" y="66" font-family="JetBrains Mono" font-size="9" fill="var(--violet)" text-anchor="middle">SECTION 1 OF 3</text>
          ${[0,1,2].map(i => `
            <rect x="112" y="${86 + i*24}" width="12" height="12" rx="3" fill="${i<2?'var(--violet)':'none'}" stroke="var(--violet)" stroke-width="1.5"/>
            ${i<2 ? `<path d="M115 ${92+i*24} l3 3 l6 -7" stroke="#0b0b12" stroke-width="1.6" fill="none"/>` : ''}
            <line x1="132" y1="${92+i*24}" x2="188" y2="${92+i*24}" stroke="var(--text-dim)" stroke-width="2" stroke-linecap="round"/>
          `).join('')}
          <rect x="112" y="158" width="76" height="4" rx="2" fill="#1f1f30"/>
          <rect x="112" y="158" width="50" height="4" rx="2" fill="var(--rose)"/>
        </g>
        <text x="150" y="188" font-family="JetBrains Mono" font-size="9" fill="var(--text-dim)" text-anchor="middle">AUTO-GRADED · SECURE LOGIN</text>
      </svg>`;
    default:
      return '';
  }
}

const grid = document.getElementById('projectGrid');
projects.forEach((p, idx) => {
  const card = document.createElement('div');
  card.className = 'project-card reveal';
  card.innerHTML = `
    <div class="project-thumb">${thumbSVG(p.thumb)}</div>
    <div class="project-body">
      <h3>${p.title}</h3>
      <p>${p.desc.length > 90 ? p.desc.slice(0, 90) + '…' : p.desc}</p>
      <div class="project-tags">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
    </div>
  `;
  card.addEventListener('click', () => openModal(idx));

  // 3D tilt
  if (!isTouch && !prefersReducedMotion) {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  }

  grid.appendChild(card);
  io.observe(card);
});

// ===========================================================
// MODAL
// ===========================================================
const overlay = document.getElementById('modalOverlay');
const modalThumb = document.getElementById('modalThumb');
const modalTech = document.getElementById('modalTech');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalLink = document.getElementById('modalLink');
const modalClose = document.getElementById('modalClose');

function openModal(idx){
  const p = projects[idx];
  modalThumb.innerHTML = thumbSVG(p.thumb);
  modalTech.textContent = p.tags.join(' · ');
  modalTitle.textContent = p.title;
  modalDesc.textContent = p.desc;
  modalLink.href = p.link;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(){
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}
modalClose.addEventListener('click', closeModal);
overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });