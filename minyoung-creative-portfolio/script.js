const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const projectData = [
  {
    index: "PROJECT 01",
    title: "Stock Campaign Visuals",
    lead: "빠르게 소비되는 투자 정보를 강한 주목도와 명확한 정보 구조로 재구성한 콘텐츠 디자인입니다.",
    role: "Visual Design · Art Direction",
    tools: "Photoshop · Illustrator",
    year: "2026",
    theme: "linear-gradient(145deg,#102c46,#6399c4)",
    preview: "MARKET\\A SIGNAL"
  },
  {
    index: "PROJECT 02",
    title: "Form & Fabric",
    lead: "차분한 소재감과 에디토리얼 레이아웃을 결합해 패션 브랜드의 분위기를 보여주는 커머스 콘셉트입니다.",
    role: "Brand Concept · Web Design",
    tools: "Photoshop · HTML · CSS",
    year: "2026",
    theme: "linear-gradient(145deg,#e9e1d7,#9b826c)",
    preview: "FORM\\A FABRIC"
  },
  {
    index: "PROJECT 03",
    title: "Corporate Guide System",
    lead: "사내 공간 안내, 좌석 배치, 공지물을 하나의 시각 체계로 정리해 정보 접근성과 통일감을 높인 프로젝트입니다.",
    role: "Information Design",
    tools: "Illustrator · Photoshop",
    year: "2026",
    theme: "linear-gradient(145deg,#cfe6f4,#6f9fc0)",
    preview: "SPACE\\A GUIDE"
  },
  {
    index: "PROJECT 04",
    title: "Monthly Content Archive",
    lead: "월별 프로모션의 변화는 살리면서 브랜드 인상은 유지되도록 숫자, 컬러, 정보 모듈을 시스템화한 작업입니다.",
    role: "Campaign Design · Editorial",
    tools: "Photoshop · Illustrator",
    year: "2026",
    theme: "linear-gradient(145deg,#d9eaf5,#719fc0)",
    preview: "MONTHLY\\A ARCHIVE"
  }
];

window.addEventListener("load", () => {
  window.setTimeout(() => $(".loader")?.classList.add("is-hidden"), 300);
});

// Header and mobile navigation
const header = $(".site-header");
const menuButton = $(".menu-toggle");
const nav = $(".nav");

window.addEventListener("scroll", () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 30);
}, { passive: true });

menuButton?.addEventListener("click", () => {
  const open = menuButton.classList.toggle("is-open");
  nav?.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
});

$$('.nav a').forEach(link => link.addEventListener('click', () => {
  nav?.classList.remove('is-open');
  menuButton?.classList.remove('is-open');
  menuButton?.setAttribute('aria-expanded', 'false');
}));

// Reveal animation
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

$$('.reveal, .reveal-text').forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
  revealObserver.observe(element);
});

// Custom cursor
const dot = $(".cursor-dot");
const ring = $(".cursor-ring");
let mouseX = 0;
let mouseY = 0;
let ringX = 0;
let ringY = 0;

window.addEventListener("pointermove", (event) => {
  mouseX = event.clientX;
  mouseY = event.clientY;
  if (dot) dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
});

function renderCursor() {
  ringX += (mouseX - ringX) * 0.16;
  ringY += (mouseY - ringY) * 0.16;
  if (ring) ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
  requestAnimationFrame(renderCursor);
}
renderCursor();

$$('a, button, .project-card, .skill-chip').forEach((element) => {
  element.addEventListener('pointerenter', () => ring?.classList.add('is-hover'));
  element.addEventListener('pointerleave', () => ring?.classList.remove('is-hover'));
});

// Magnetic hover
$$('.magnetic').forEach((element) => {
  element.addEventListener('pointermove', (event) => {
    if (window.matchMedia('(max-width: 900px)').matches) return;
    const rect = element.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    element.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
  });
  element.addEventListener('pointerleave', () => {
    element.style.transform = '';
  });
});

// Parallax orbs
window.addEventListener('pointermove', (event) => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const x = event.clientX - window.innerWidth / 2;
  const y = event.clientY - window.innerHeight / 2;
  $$('[data-parallax]').forEach((element) => {
    const amount = Number(element.dataset.parallax || 0);
    element.style.transform = `translate(${x * amount}px, ${y * amount}px)`;
  });
});

// Tilt portrait
const tiltCard = $('.tilt-card');
tiltCard?.addEventListener('pointermove', (event) => {
  if (window.matchMedia('(max-width: 900px)').matches) return;
  const rect = tiltCard.getBoundingClientRect();
  const px = (event.clientX - rect.left) / rect.width - .5;
  const py = (event.clientY - rect.top) / rect.height - .5;
  tiltCard.style.transform = `perspective(900px) rotateY(${px * 8}deg) rotateX(${py * -8}deg)`;
});
tiltCard?.addEventListener('pointerleave', () => tiltCard.style.transform = '');

// Drag-to-scroll project rail
const rail = $('.project-rail');
let dragging = false;
let dragStartX = 0;
let scrollStart = 0;

rail?.addEventListener('pointerdown', (event) => {
  if (event.target.closest('button')) return;
  dragging = true;
  dragStartX = event.clientX;
  scrollStart = rail.scrollLeft;
  rail.classList.add('is-dragging');
  rail.setPointerCapture(event.pointerId);
});

rail?.addEventListener('pointermove', (event) => {
  if (!dragging) return;
  rail.scrollLeft = scrollStart - (event.clientX - dragStartX) * 1.35;
});

function stopDragging() {
  dragging = false;
  rail?.classList.remove('is-dragging');
}
rail?.addEventListener('pointerup', stopDragging);
rail?.addEventListener('pointercancel', stopDragging);
rail?.addEventListener('lostpointercapture', stopDragging);

rail?.addEventListener('wheel', (event) => {
  if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
    rail.scrollLeft += event.deltaY;
    event.preventDefault();
  }
}, { passive: false });

// Project detail modal
const modal = $('.project-modal');
const modalPreview = $('.modal-preview');

function openProject(index) {
  const project = projectData[index];
  if (!project || !modal) return;
  $('.modal-index').textContent = project.index;
  $('.modal-content h2').textContent = project.title;
  $('.modal-lead').textContent = project.lead;
  const values = $$('.modal-content dd');
  values[0].textContent = project.role;
  values[1].textContent = project.tools;
  values[2].textContent = project.year;
  modalPreview.style.background = project.theme;
  modalPreview.style.setProperty('--preview-copy', `"${project.preview}"`);
  modal.showModal();
  document.body.classList.add('modal-open');
}

$$('.project-card').forEach(card => {
  $('.project-open', card)?.addEventListener('click', () => openProject(Number(card.dataset.project)));
});

$('.modal-close')?.addEventListener('click', () => modal?.close());
modal?.addEventListener('click', (event) => {
  const rect = modal.getBoundingClientRect();
  const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  if (outside) modal.close();
});
modal?.addEventListener('close', () => document.body.classList.remove('modal-open'));
