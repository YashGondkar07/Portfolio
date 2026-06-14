/* ============================================================
   YASH GONDKAR PORTFOLIO - script.js
   Premium Dark Aurora – All Interactive Features
   ============================================================ */

'use strict';

/* ─── Loader ─────────────────────────────────────────────── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) {
      loader.classList.add('hidden');
      setTimeout(() => loader.remove(), 800);
    }
    initAll();
  }, 2000);
});

function initAll() {
  injectAuroraBlobs();
  initParticles();
  initTyping();
  initNavbar();
  initMobileMenu();
  initTheme();
  initRevealAnimations();
  initCounters();
  initSkillBars();
  initSkillFilter();
  initProjectFilter();
  initTestimonialSlider();
  initContactForm();
  initBackToTop();
  initFooterYear();
  initNavActiveLinks();
  initCertModal();
  initCardTiltEffect();
}

/* ─── Inject Aurora Blobs ─────────────────────────────────── */
function injectAuroraBlobs() {
  const existing = document.querySelector('.aurora-container');
  if (existing) return;

  const container = document.createElement('div');
  container.className = 'aurora-container';
  container.innerHTML = `
    <div class="aurora-blob aurora-blob-1"></div>
    <div class="aurora-blob aurora-blob-2"></div>
    <div class="aurora-blob aurora-blob-3"></div>
    <div class="aurora-blob aurora-blob-4"></div>
  `;
  document.body.insertBefore(container, document.body.firstChild);
}

/* ─── Particle Background ──────────────────────────────────── */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W = canvas.width  = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  let mouse = { x: W / 2, y: H / 2, active: false };

  // Aurora-themed colors
  const COLORS = ['#A855F7', '#38BDF8', '#22C55E', '#EC4899', '#06B6D4', '#818CF8'];
  const COUNT  = Math.min(90, Math.floor((W * H) / 15000));

  class Particle {
    constructor() { this.reset(true); }

    reset(init = false) {
      this.x        = Math.random() * W;
      this.y        = init ? Math.random() * H : H + 20;
      this.radius   = Math.random() * 2 + 0.4;
      this.color    = COLORS[Math.floor(Math.random() * COLORS.length)];
      this.speedX   = (Math.random() - 0.5) * 0.5;
      this.speedY   = -Math.random() * 0.6 - 0.15;
      this.opacity  = Math.random() * 0.6 + 0.1;
      this.life     = 0;
      this.maxLife  = Math.random() * 500 + 200;
      this.twinkle  = Math.random() * Math.PI * 2;
    }

    update() {
      // Subtle mouse attraction
      if (mouse.active) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          this.x += dx * 0.003;
          this.y += dy * 0.003;
        }
      }

      this.x += this.speedX;
      this.y += this.speedY;
      this.life++;
      this.twinkle += 0.06;

      if (this.life > this.maxLife || this.y < -20 || this.x < -20 || this.x > W + 20) {
        this.reset();
      }
    }

    draw() {
      const lifeRatio  = this.life / this.maxLife;
      const fadeAlpha  = Math.sin(lifeRatio * Math.PI);
      const twinkleAlpha = 0.8 + 0.2 * Math.sin(this.twinkle);
      const alpha = this.opacity * fadeAlpha * twinkleAlpha;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle   = this.color;
      ctx.shadowColor = this.color;
      ctx.shadowBlur  = 8 + this.radius * 3;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  const particles = Array.from({ length: COUNT }, () => new Particle());

  // Draw connections between nearby particles
  function drawConnections() {
    const maxDist = 130;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          ctx.save();
          ctx.globalAlpha = (1 - dist / maxDist) * 0.06;
          // Gradient line
          const grad = ctx.createLinearGradient(particles[i].x, particles[i].y, particles[j].x, particles[j].y);
          grad.addColorStop(0, particles[i].color);
          grad.addColorStop(1, particles[j].color);
          ctx.strokeStyle = grad;
          ctx.lineWidth   = 0.6;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  let animFrameId;
  function animate() {
    ctx.clearRect(0, 0, W, H);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    animFrameId = requestAnimationFrame(animate);
  }

  animate();

  window.addEventListener('resize', () => {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });

  document.addEventListener('mousemove', e => {
    mouse.x      = e.clientX;
    mouse.y      = e.clientY;
    mouse.active = true;
  });

  document.addEventListener('mouseleave', () => { mouse.active = false; });
}

/* ─── Typing Effect ───────────────────────────────────────── */
function initTyping() {
  const el = document.getElementById('typing-text');
  if (!el) return;

  const phrases = [
    'Computer Engineer',
    'Full Stack Developer',
    'Python Developer',
    'Data Engineer',
    'Problem Solver',
    'AI Enthusiast',
    'Open Source Contributor',
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let deleting  = false;

  function type() {
    const phrase = phrases[phraseIdx];

    if (!deleting) {
      el.textContent = phrase.slice(0, ++charIdx);
      if (charIdx === phrase.length) {
        deleting = true;
        setTimeout(type, 2200);
        return;
      }
    } else {
      el.textContent = phrase.slice(0, --charIdx);
      if (charIdx === 0) {
        deleting  = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(type, 450);
        return;
      }
    }

    setTimeout(type, deleting ? 55 : 100 + Math.random() * 40);
  }

  setTimeout(type, 900);
}

/* ─── Navbar Scroll Behavior ──────────────────────────────── */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* ─── Active Nav Links ────────────────────────────────────── */
function initNavActiveLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { threshold: 0.35, rootMargin: '-60px 0px -60px 0px' });

  sections.forEach(s => observer.observe(s));
}

/* ─── Mobile Menu ─────────────────────────────────────────── */
function initMobileMenu() {
  const hamburger    = document.getElementById('hamburger');
  const mobileMenu   = document.getElementById('mobile-menu');
  const mobileOverlay= document.getElementById('mobile-overlay');
  const mobileClose  = document.getElementById('mobile-close');
  const mobileLinks  = document.querySelectorAll('.mobile-nav-link');

  if (!hamburger || !mobileMenu) return;

  function openMenu() {
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    mobileOverlay.style.display = 'block';
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = 'rotate(45deg) translateY(7px)';
    spans[1].style.opacity   = '0';
    spans[2].style.transform = 'rotate(-45deg) translateY(-7px)';
  }

  function closeMenu() {
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    mobileOverlay.style.display = 'none';
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity   = '';
    spans[2].style.transform = '';
  }

  hamburger.addEventListener('click', openMenu);
  mobileClose?.addEventListener('click', closeMenu);
  mobileOverlay.addEventListener('click', closeMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));
}

/* ─── Theme Toggle ────────────────────────────────────────── */
function initTheme() {
  const toggle = document.getElementById('theme-toggle');
  const icon   = document.getElementById('theme-icon');
  if (!toggle) return;

  const saved = localStorage.getItem('yg-theme') || 'dark';
  applyTheme(saved);

  toggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next    = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('yg-theme', next);
  });

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (icon) icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
  }
}

/* ─── Reveal on Scroll ────────────────────────────────────── */
function initRevealAnimations() {
  const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  if (!elements.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const siblings = Array.from(entry.target.parentElement?.children || []);
        const revealSiblings = siblings.filter(s =>
          s.classList.contains('reveal-up') ||
          s.classList.contains('reveal-left') ||
          s.classList.contains('reveal-right')
        );
        const idx   = revealSiblings.indexOf(entry.target);
        const delay = Math.max(0, idx * 90);
        setTimeout(() => {
          entry.target.classList.add('revealed');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  elements.forEach(el => observer.observe(el));
}

/* ─── Animated Counters ───────────────────────────────────── */
function initCounters() {
  const counters = document.querySelectorAll('[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target   = parseInt(el.getAttribute('data-target'), 10);
  const duration = 2200;
  const start    = performance.now();

  function update(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased    = 1 - Math.pow(1 - progress, 4); // quartic ease-out
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }

  requestAnimationFrame(update);
}

/* ─── Skill Bars ──────────────────────────────────────────── */
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-progress');
  if (!bars.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar   = entry.target;
        const width = bar.getAttribute('data-width');
        setTimeout(() => { bar.style.width = width + '%'; }, 200);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });

  bars.forEach(bar => observer.observe(bar));
}

/* ─── Skill Category Filter ───────────────────────────────── */
function initSkillFilter() {
  const filterBtns = document.querySelectorAll('.skills-filter .filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      skillCards.forEach((card, i) => {
        const cat  = card.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;

        if (show) {
          card.classList.remove('hidden');
          card.style.opacity   = '0';
          card.style.transform = 'scale(0.9) translateY(10px)';
          setTimeout(() => {
            card.style.transition = 'opacity 0.3s, transform 0.3s';
            card.style.opacity    = '1';
            card.style.transform  = '';
            // Re-animate bar
            const bar = card.querySelector('.skill-progress');
            if (bar) {
              bar.style.width = '0%';
              setTimeout(() => { bar.style.width = bar.getAttribute('data-width') + '%'; }, 100);
            }
          }, i * 40);
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

/* ─── Project Filter ──────────────────────────────────────── */
function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.project-filters .filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-project-filter');

      projectCards.forEach(card => {
        const techs = card.getAttribute('data-techs') || '';
        const show  = filter === 'all' || techs.includes(filter);

        card.style.transition = 'opacity 0.35s, transform 0.35s';
        if (show) {
          card.classList.remove('hidden');
          setTimeout(() => {
            card.style.opacity   = '1';
            card.style.transform = '';
          }, 20);
        } else {
          card.style.opacity   = '0';
          card.style.transform = 'scale(0.95) translateY(8px)';
          setTimeout(() => card.classList.add('hidden'), 350);
        }
      });
    });
  });
}

/* ─── Testimonials Slider ─────────────────────────────────── */
function initTestimonialSlider() {
  const track        = document.getElementById('testimonials-track');
  const prevBtn      = document.getElementById('prev-btn');
  const nextBtn      = document.getElementById('next-btn');
  const dotsContainer= document.getElementById('slider-dots');
  if (!track) return;

  const cards = track.querySelectorAll('.testimonial-card');
  const total = cards.length;
  let current = 0;
  let autoInterval;
  let itemsVisible = window.innerWidth <= 768 ? 1 : 2;

  const totalDots = Math.ceil(total / itemsVisible);
  const dots = [];

  for (let i = 0; i < totalDots; i++) {
    const dot = document.createElement('button');
    dot.className = `slider-dot ${i === 0 ? 'active' : ''}`;
    dot.setAttribute('aria-label', `Testimonial ${i + 1}`);
    dot.addEventListener('click', () => goTo(i));
    dotsContainer?.appendChild(dot);
    dots.push(dot);
  }

  function goTo(idx) {
    current = Math.max(0, Math.min(idx, totalDots - 1));
    const cardWidth = (cards[0]?.getBoundingClientRect().width || 0) + 24;
    track.style.transform = `translateX(-${current * itemsVisible * cardWidth}px)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  const next = () => goTo((current + 1) % totalDots);
  const prev = () => goTo((current - 1 + totalDots) % totalDots);

  prevBtn?.addEventListener('click', () => { prev(); resetAuto(); });
  nextBtn?.addEventListener('click', () => { next(); resetAuto(); });

  function startAuto()  { autoInterval = setInterval(next, 4500); }
  function resetAuto()  { clearInterval(autoInterval); startAuto(); }
  startAuto();

  // Touch/swipe
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend',   e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) { diff > 0 ? next() : prev(); resetAuto(); }
  });

  window.addEventListener('resize', () => {
    itemsVisible = window.innerWidth <= 768 ? 1 : 2;
    goTo(0);
  });
}

/* ─── Contact Form → WhatsApp ─────────────────────────────── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const WHATSAPP_NUMBER = '919405562019';

  const fields = [
    { id: 'contact-name',    errorId: 'name-error',    validate: v => v.trim().length >= 2  ? '' : 'Please enter your full name (at least 2 characters).' },
    { id: 'contact-email',   errorId: 'email-error',   validate: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.' },
    { id: 'contact-subject', errorId: 'subject-error', validate: v => v.trim().length >= 3  ? '' : 'Subject must be at least 3 characters.' },
    { id: 'contact-message', errorId: 'message-error', validate: v => v.trim().length >= 20 ? '' : 'Message must be at least 20 characters.' },
  ];

  fields.forEach(({ id, errorId, validate }) => {
    const input   = document.getElementById(id);
    const errorEl = document.getElementById(errorId);
    if (!input) return;

    input.addEventListener('blur', () => showError(input, errorEl, validate(input.value)));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) showError(input, errorEl, validate(input.value));
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    fields.forEach(({ id, errorId, validate }) => {
      const input   = document.getElementById(id);
      const errorEl = document.getElementById(errorId);
      if (!input) return;
      const error = validate(input.value);
      showError(input, errorEl, error);
      if (error) valid = false;
    });

    if (!valid) return;

    const name    = document.getElementById('contact-name').value.trim();
    const email   = document.getElementById('contact-email').value.trim();
    const subject = document.getElementById('contact-subject').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    const waText = [
      `👋 *New Message from Portfolio*`, ``,
      `*Name:* ${name}`,
      `*Email:* ${email}`,
      `*Subject:* ${subject}`, ``,
      `*Message:*`, message,
    ].join('\n');

    const submitBtn  = document.getElementById('submit-btn');
    const btnText    = submitBtn?.querySelector('.btn-text');
    const btnLoading = submitBtn?.querySelector('.btn-loading');
    const successMsg = document.getElementById('form-success');

    if (submitBtn)  submitBtn.disabled      = true;
    if (btnText)    btnText.style.display   = 'none';
    if (btnLoading) btnLoading.style.display = 'flex';

    setTimeout(() => {
      const waURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;
      window.open(waURL, '_blank', 'noopener,noreferrer');

      if (submitBtn)  submitBtn.disabled      = false;
      if (btnText)    btnText.style.display   = 'flex';
      if (btnLoading) btnLoading.style.display = 'none';
      form.reset();
      if (successMsg) {
        successMsg.style.display = 'flex';
        setTimeout(() => { successMsg.style.display = 'none'; }, 6000);
      }
    }, 800);
  });

  function showError(input, errorEl, message) {
    if (!errorEl) return;
    if (message) {
      input.classList.add('error');
      errorEl.textContent = message;
      errorEl.classList.add('visible');
    } else {
      input.classList.remove('error');
      errorEl.textContent = '';
      errorEl.classList.remove('visible');
    }
  }
}

/* ─── Back to Top ─────────────────────────────────────────── */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ─── Footer Year ─────────────────────────────────────────── */
function initFooterYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ─── Smooth Nav Links ─────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});

/* ─── Card Tilt Effect ─────────────────────────────────────── */
function initCardTiltEffect() {
  const tiltCards = document.querySelectorAll('.project-card, .achievement-card, .skill-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect   = card.getBoundingClientRect();
      const centerX= rect.left + rect.width  / 2;
      const centerY= rect.top  + rect.height / 2;
      const rotX   = ((e.clientY - centerY) / (rect.height / 2)) * -4;
      const rotY   = ((e.clientX - centerX) / (rect.width  / 2)) * 4;
      card.style.transform    = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
      card.style.transition   = 'transform 0.1s ease';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform  = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
    });
  });
}

/* ─── Certificate Modal ───────────────────────────────────── */
function initCertModal() {
  // Use the SECOND modal (lower in HTML) which is the real one
  const allModals = document.querySelectorAll('#cert-modal');
  // Remove the first duplicate if it exists
  if (allModals.length > 1) allModals[0].remove();

  const modal    = document.getElementById('cert-modal');
  const overlay  = document.getElementById('cert-modal-overlay');
  const closeBtn = document.getElementById('cert-modal-close');
  if (!modal || !overlay || !closeBtn) return;

  const certCards  = document.querySelectorAll('.cert-card[data-cert-title]');
  const modalTitle = document.getElementById('cert-modal-title');
  const modalIssuer= document.getElementById('cert-modal-issuer');
  const modalYear  = document.getElementById('cert-modal-year');
  const modalIcon  = document.getElementById('cert-modal-icon');
  const imgWrapper = document.getElementById('cert-img-wrapper');
  const modalImg   = document.getElementById('cert-modal-img');
  const placeholder= document.getElementById('cert-placeholder');

  function openModal(card) {
    const title  = card.getAttribute('data-cert-title')  || '';
    const issuer = card.getAttribute('data-cert-issuer') || '';
    const year   = card.getAttribute('data-cert-year')   || '';
    const imgSrc = card.getAttribute('data-cert-img')    || '';

    const iconEl = card.querySelector('.cert-icon, .exp-dot');
    if (iconEl && modalIcon) {
      modalIcon.innerHTML = iconEl.innerHTML;
    }

    if (modalTitle)  modalTitle.textContent  = title;
    if (modalIssuer) modalIssuer.textContent = issuer;
    if (modalYear)   modalYear.textContent   = year;

    if (imgSrc && imgWrapper && modalImg) {
      modalImg.src             = imgSrc;
      modalImg.alt             = title + ' certificate';
      imgWrapper.style.display = 'block';
      if (placeholder) placeholder.style.display = 'none';
    } else {
      if (imgWrapper) imgWrapper.style.display = 'none';
      if (placeholder) {
        placeholder.style.display = 'block';
        const phTitle  = document.getElementById('cert-ph-title');
        const phIssuer = document.getElementById('cert-ph-issuer');
        const phYear   = document.getElementById('cert-ph-year');
        if (phTitle)  phTitle.textContent  = title;
        if (phIssuer) phIssuer.textContent = 'Issued by ' + issuer;
        if (phYear)   phYear.textContent   = year;
      }
    }

    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => {
      modal.classList.add('open');
      closeBtn.focus();
    });
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  certCards.forEach(card => {
    card.addEventListener('click', () => openModal(card));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(card); }
    });
  });

  overlay.addEventListener('click', closeModal);
  closeBtn.addEventListener('click', closeModal);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
}
