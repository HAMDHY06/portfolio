/* ══════════════════════════════════
   HAMDHY FARHAN – PORTFOLIO JS
   ══════════════════════════════════ */

/* ──────────────────────────────────
   1. CANVAS PARTICLE SYSTEM
────────────────────────────────── */
(function initCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], mouse = { x: -999, y: -999 };
  const PARTICLE_COUNT = 80;
  const COLORS = ['#00f5d4', '#7b2fff', '#ff4e8a', '#00c8ff'];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function mkParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 2 + 0.5,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.6 + 0.1,
    };
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(mkParticle());
  }

  function drawGrid() {
    ctx.strokeStyle = 'rgba(0,245,212,0.03)';
    ctx.lineWidth = 1;
    const step = 60;
    for (let x = 0; x < W; x += step) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += step) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
  }

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0,245,212,${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);

    // gradient bg
    const grad = ctx.createRadialGradient(W * 0.3, H * 0.4, 0, W * 0.3, H * 0.4, H * 0.8);
    grad.addColorStop(0, 'rgba(0,30,50,0.9)');
    grad.addColorStop(1, 'rgba(5,13,26,1)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    drawGrid();
    drawConnections();

    for (const p of particles) {
      // mouse attraction
      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 180) {
        p.vx += dx * 0.00015;
        p.vy += dy * 0.00015;
      }
      p.x += p.vx;
      p.y += p.vy;
      // damping
      p.vx *= 0.99;
      p.vy *= 0.99;
      // wrap
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + Math.floor(p.alpha * 255).toString(16).padStart(2, '0');
      ctx.fill();
      // glow
      ctx.shadowBlur = 8;
      ctx.shadowColor = p.color;
      ctx.fill();
      ctx.shadowBlur = 0;
    }

    requestAnimationFrame(tick);
  }

  window.addEventListener('resize', () => { resize(); });
  window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  resize();
  initParticles();
  tick();
})();

/* ──────────────────────────────────
   2. TYPEWRITER EFFECT
────────────────────────────────── */
(function initTypewriter() {
  const el = document.getElementById('role-dynamic-text');
  if (!el) return;
  const roles = [
    'Cybersecurity Enthusiast',
    'Networking Learner',
    'Ethical Hacker (in training)',
    'IT Leader',
    'Creative Entrepreneur',
    'Media Producer',
  ];
  let ri = 0, ci = 0, deleting = false;
  const SPEED_TYPE = 90, SPEED_DEL = 50, PAUSE = 2000;

  function type() {
    const role = roles[ri];
    if (!deleting) {
      el.textContent = role.slice(0, ++ci);
      if (ci === role.length) { deleting = true; setTimeout(type, PAUSE); return; }
    } else {
      el.textContent = role.slice(0, --ci);
      if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
    }
    setTimeout(type, deleting ? SPEED_DEL : SPEED_TYPE);
  }
  type();
})();

/* ──────────────────────────────────
   3. 3D CARD TILT
────────────────────────────────── */
(function init3DCard() {
  const card = document.getElementById('hero-3d-card');
  if (!card) return;
  const inner = card.querySelector('.card-inner');

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotY = (x / rect.width) * 22;
    const rotX = -(y / rect.height) * 22;
    inner.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg) scale(1.03)`;
  });

  card.addEventListener('mouseleave', () => {
    inner.style.transform = 'rotateY(0) rotateX(0) scale(1)';
  });
})();

/* ──────────────────────────────────
   4. SCROLL REVEAL
────────────────────────────────── */
(function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('revealed');
          // animate skill bars when skills section reveals
          const fills = entry.target.querySelectorAll('.skill-fill');
          fills.forEach(f => f.classList.add('animated'));
        }, delay);
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
})();

/* ──────────────────────────────────
   5. NAVBAR – scroll + mobile
────────────────────────────────── */
(function initNavbar() {
  const nav = document.getElementById('navbar');
  const burger = document.getElementById('nav-burger-btn');
  const mobile = document.getElementById('nav-mobile-menu');
  const links = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    // active link
    const sections = ['hero', 'about', 'skills', 'experience', 'education', 'projects', 'contact'];
    let current = '';
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < 120) current = id;
    }
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${current}`));
  });

  burger && burger.addEventListener('click', () => {
    const open = mobile.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
    mobile.setAttribute('aria-hidden', String(!open));
  });

  // close mobile on link click
  document.querySelectorAll('.mobile-link').forEach(a => {
    a.addEventListener('click', () => {
      mobile.classList.remove('open');
      burger && burger.setAttribute('aria-expanded', 'false');
      mobile.setAttribute('aria-hidden', 'true');
    });
  });
})();

/* ──────────────────────────────────
   6. SMOOTH SCROLL
────────────────────────────────── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ──────────────────────────────────
   7. CONTACT FORM
────────────────────────────────── */
(function initForm() {
  const form = document.getElementById('contact-form');
  const btnText = document.getElementById('btn-text');
  const successMsg = document.getElementById('form-success-msg');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Basic validation
    const name  = form.querySelector('#form-name').value.trim();
    const email = form.querySelector('#form-email').value.trim();
    const subj  = form.querySelector('#form-subject').value.trim();
    const msg   = form.querySelector('#form-message').value.trim();
    if (!name || !email || !subj || !msg) {
      successMsg.style.color = '#ff4e8a';
      successMsg.textContent = 'Please fill in all fields.';
      return;
    }
    // Simulate send
    if (btnText) btnText.textContent = 'Sending…';
    setTimeout(() => {
      if (btnText) btnText.textContent = 'Send Message';
      successMsg.style.color = 'var(--c-accent)';
      successMsg.textContent = '✓ Message sent! I\'ll get back to you soon.';
      form.reset();
      setTimeout(() => { successMsg.textContent = ''; }, 5000);
    }, 1200);
  });
})();

/* ──────────────────────────────────
   8. ANIMATED STAT COUNTERS
────────────────────────────────── */
(function initCounters() {
  const stats = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.textContent);
        let count = 0;
        const step = Math.ceil(target / 30);
        const interval = setInterval(() => {
          count = Math.min(count + step, target);
          el.textContent = count + '+';
          if (count >= target) clearInterval(interval);
        }, 50);
        observer.unobserve(el);
      }
    }
  }, { threshold: 0.5 });
  stats.forEach(s => observer.observe(s));
})();

/* ──────────────────────────────────
   9. PARTICLE HOVER DOTS (bg)
────────────────────────────────── */
(function initDots() {
  const container = document.getElementById('hero-particles');
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const dot = document.createElement('div');
    const size = Math.random() * 4 + 2;
    const colors = ['#00f5d4', '#7b2fff', '#ff4e8a'];
    dot.style.cssText = `
      position:absolute;
      width:${size}px; height:${size}px;
      border-radius:50%;
      background:${colors[Math.floor(Math.random()*3)]};
      opacity:${Math.random()*0.4+0.1};
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      animation: floatOrb ${4+Math.random()*6}s ease-in-out ${Math.random()*4}s infinite alternate;
      pointer-events:none;
    `;
    container.appendChild(dot);
  }
})();
