/* ══════════════════════════════════════════════════════
   HAMDHY FARHAN – CYBERSECURITY & IT PORTFOLIO
   Interactive Engine & Cyber Terminal System
   ══════════════════════════════════════════════════════ */

/* ──────────────────────────────────────────────────────
   1. TOAST NOTIFICATION UTILITY
   ────────────────────────────────────────────────────── */
function showToast(message, icon = '✓') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = 'toast-msg';
  toast.innerHTML = `<span style="color:var(--c-accent);font-weight:bold;">${icon}</span> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('fadeout');
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

/* ──────────────────────────────────────────────────────
   2. COPY TO CLIPBOARD HANDLERS
   ────────────────────────────────────────────────────── */
function copyText(text, label = 'Copied to clipboard!') {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(label);
    }).catch(() => {
      fallbackCopy(text, label);
    });
  } else {
    fallbackCopy(text, label);
  }
}

function fallbackCopy(text, label) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.left = '-9999px';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    showToast(label);
  } catch (err) {
    showToast('Failed to copy', '✕');
  }
  document.body.removeChild(textArea);
}

// Bind all copy buttons and quick copy chips
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-copy]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const val = el.getAttribute('data-copy');
      const label = el.getAttribute('data-copy-label') || `Copied "${val}"!`;
      copyText(val, label);
    });
  });
});

/* ──────────────────────────────────────────────────────
   3. HERO CANVAS BACKGROUND WITH MOUSE REACTIVITY
   ────────────────────────────────────────────────────── */
(function initCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles = [], mouse = { x: -999, y: -999 };
  const PARTICLE_COUNT = 75;
  const COLORS = ['#00f5d4', '#7b2fff', '#ff4e8a', '#00c8ff'];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function mkParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 2 + 0.6,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      alpha: Math.random() * 0.6 + 0.15,
    };
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(mkParticle());
  }

  function drawGrid() {
    ctx.strokeStyle = 'rgba(0, 245, 212, 0.035)';
    ctx.lineWidth = 1;
    const step = 55;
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
        if (dist < 130) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0, 245, 212, ${0.08 * (1 - dist / 130)})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function tick() {
    ctx.clearRect(0, 0, W, H);

    // Deep Cyber Radial Gradient
    const grad = ctx.createRadialGradient(W * 0.35, H * 0.35, 10, W * 0.35, H * 0.35, H * 0.95);
    grad.addColorStop(0, 'rgba(10, 26, 48, 0.95)');
    grad.addColorStop(1, 'rgba(4, 10, 20, 1)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    drawGrid();
    drawConnections();

    for (const p of particles) {
      // Interactive mouse attraction
      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 200) {
        p.vx += dx * 0.00018;
        p.vy += dy * 0.00018;
      }
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.99;
      p.vy *= 0.99;

      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + Math.floor(p.alpha * 255).toString(16).padStart(2, '0');
      ctx.fill();
    }

    requestAnimationFrame(tick);
  }

  window.addEventListener('resize', () => { resize(); initParticles(); });
  window.addEventListener('mousemove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  window.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) {
      mouse.x = e.touches[0].clientX;
      mouse.y = e.touches[0].clientY;
    }
  });

  resize();
  initParticles();
  tick();
})();

/* ──────────────────────────────────────────────────────
   4. TYPEWRITER EFFECT
   ────────────────────────────────────────────────────── */
(function initTypewriter() {
  const el = document.getElementById('role-dynamic-text');
  if (!el) return;
  const roles = [
    'Cybersecurity & Networking Undergraduate',
    'Flutter & Offline-First App Developer',
    'HAMDHYTECH Software Creator',
    'Project Manager & IT Head @ EverZing Hub',
    'NextPOS & Attendiqo Platform Architect',
    'Ethical Hacking & Network Defense Enthusiast',
  ];
  let ri = 0, ci = 0, deleting = false;
  const SPEED_TYPE = 70, SPEED_DEL = 35, PAUSE = 2000;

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

/* ──────────────────────────────────────────────────────
   5. 3D CARD TILT ON MOUSE MOVE
   ────────────────────────────────────────────────────── */
(function init3DCard() {
  const card = document.getElementById('hero-3d-card');
  if (!card) return;
  const inner = card.querySelector('.card-inner');
  if (!inner) return;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotY = (x / rect.width) * 20;
    const rotX = -(y / rect.height) * 20;
    inner.style.transform = `rotateY(${rotY}deg) rotateX(${rotX}deg) scale(1.02)`;
  });

  card.addEventListener('mouseleave', () => {
    inner.style.transform = 'rotateY(0) rotateX(0) scale(1)';
  });
})();

/* ──────────────────────────────────────────────────────
   6. SCROLL REVEAL OBSERVER & SKILL BARS
   ────────────────────────────────────────────────────── */
(function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('revealed');
          // Animate skill bars
          const fills = entry.target.querySelectorAll('.skill-fill');
          fills.forEach(f => {
            f.style.setProperty('--w', f.getAttribute('data-width') || '85%');
            f.classList.add('animated');
          });
        }, delay);
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
})();

/* ──────────────────────────────────────────────────────
   7. SKILLS MATRIX FILTER TABS
   ────────────────────────────────────────────────────── */
(function initSkillTabs() {
  const tabs = document.querySelectorAll('.skill-tab');
  const categories = document.querySelectorAll('.skill-category');
  if (!tabs.length || !categories.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.getAttribute('data-filter');

      categories.forEach(cat => {
        const catType = cat.getAttribute('data-category');
        if (filter === 'all' || catType === filter) {
          cat.style.display = 'block';
        } else {
          cat.style.display = 'none';
        }
      });
    });
  });
})();

/* ──────────────────────────────────────────────────────
   8. PROJECT FILTER TABS
   ────────────────────────────────────────────────────── */
(function initProjectTabs() {
  const tabs = document.querySelectorAll('.proj-tab');
  const projects = document.querySelectorAll('.project-card');
  if (!tabs.length || !projects.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.getAttribute('data-filter');

      projects.forEach(card => {
        const catType = card.getAttribute('data-category');
        if (filter === 'all' || catType === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
})();

/* ──────────────────────────────────────────────────────
   9. NAVBAR, HAMBURGER & MOBILE DOCK SYNC
   ────────────────────────────────────────────────────── */
(function initNavSystem() {
  const nav = document.getElementById('navbar');
  const burger = document.getElementById('nav-burger-btn');
  const mobileMenu = document.getElementById('nav-mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const dockItems = document.querySelectorAll('.dock-item');

  function updateActiveNav() {
    const scrollY = window.scrollY;
    nav.classList.toggle('scrolled', scrollY > 30);

    const sections = ['hero', 'about', 'skills', 'experience', 'education', 'projects', 'contact'];
    let current = 'hero';

    for (const id of sections) {
      const el = document.getElementById(id);
      if (el) {
        const top = el.getBoundingClientRect().top;
        if (top <= 200) current = id;
      }
    }

    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${current}`);
    });

    dockItems.forEach(item => {
      const href = item.getAttribute('href');
      item.classList.toggle('active', href === `#${current}`);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(isOpen));
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        mobileMenu.setAttribute('aria-hidden', 'true');
      });
    });
  }
})();

/* ──────────────────────────────────────────────────────
   10. INTERACTIVE CYBER TERMINAL
   ────────────────────────────────────────────────────── */
(function initTerminal() {
  const termBody = document.getElementById('terminal-body');
  const termInput = document.getElementById('terminal-input');
  const termForm = document.getElementById('terminal-form');
  const chips = document.querySelectorAll('.t-chip');
  if (!termBody || !termInput) return;

  const COMMANDS = {
    help: () => `
<div class="term-line text-cyan">AVAILABLE COMMANDS:</div>
<div class="term-line">  <span class="text-green">about</span>       : Overview of Hamdhy Farhan & HAMDHYTECH</div>
<div class="term-line">  <span class="text-green">skills</span>      : Technical competencies, security & app toolset</div>
<div class="term-line">  <span class="text-green">apps</span>        : Developed software applications & systems</div>
<div class="term-line">  <span class="text-green">easypos</span>     : NextPOS / EasyPOS offline Flutter architecture</div>
<div class="term-line">  <span class="text-green">attendiqo</span>   : Attendiqo institute management SaaS blueprint</div>
<div class="term-line">  <span class="text-green">projects</span>    : All featured software, labs & IT work</div>
<div class="term-line">  <span class="text-green">edu</span>         : HND Cyber Security, Diplomas & Certifications</div>
<div class="term-line">  <span class="text-green">experience</span>  : IT Head @ EverZing Hub & Business leadership</div>
<div class="term-line">  <span class="text-green">github</span>      : GitHub repositories and development profile</div>
<div class="term-line">  <span class="text-green">contact</span>     : Direct phone, email, LinkedIn & GitHub info</div>
<div class="term-line">  <span class="text-green">cv</span>          : Open & preview the complete interactive CV</div>
<div class="term-line">  <span class="text-green">whoami</span>      : Current terminal session identity</div>
<div class="term-line">  <span class="text-green">clear</span>       : Purge the terminal output buffer</div>
`,
    about: () => `
<div class="term-line text-yellow">HAMDHY FARHAN [HAMDHYTECH PROFILE]</div>
<div class="term-line">Title: Cybersecurity &amp; Networking Undergraduate &bull; App Developer &bull; IT Head</div>
<div class="term-line">Location: Sri Lanka (Open to Global Remote / Relocation)</div>
<div class="term-line">Education: HND in Computing (Cyber Security) @ ESOFT Metro Campus</div>
<div class="term-line">Ventures: Project Manager &amp; IT Head @ EverZing Hub | Founder @ Zest Depot | Lead @ HAMDHYTECH</div>
<div class="term-line">Core Passion: Building resilient cybersecurity architectures, offline-first mobile apps (NextPOS), and cloud ecosystems.</div>
<div class="term-line text-cyan">Status: Available for Cybersecurity Internships, IT Roles &amp; Flutter App Development.</div>
`,
    skills: () => `
<div class="term-line text-cyan">TECHNICAL STACK &amp; CAPABILITIES:</div>
<div class="term-line">  [Cybersecurity] : Ethical Hacking Concepts, Threat Analysis, Vulnerability Auditing, ACL Hardening</div>
<div class="term-line">  [Networking]    : Cisco Packet Tracer, Subnetting (IPv4/IPv6), VLANs, LAN/WAN Architecture, Routing Protocols</div>
<div class="term-line">  [Software &amp; App]: Flutter, Dart, SQLite (sqflite), REST APIs, JavaScript/HTML5/CSS3, State Management</div>
<div class="term-line">  [IT &amp; Hardware] : System Troubleshooting, CCTV Surveillance Setup, Computer Hardware Maintenance</div>
<div class="term-line">  [Tools &amp; Media] : Git/GitHub, OBS Studio (Broadcasting), Adobe Photoshop, Microsoft Office Suite</div>
`,
    apps: () => `
<div class="term-line text-green">HAMDHYTECH SOFTWARE SUITE:</div>
<div class="term-line">  1. <span class="text-cyan">NextPOS (EasyPOS)</span> - Full offline-first Retail POS &amp; Inventory Engine (Flutter + SQLite)</div>
<div class="term-line">  2. <span class="text-cyan">Attendiqo &amp; Connect</span> - Institute &amp; School Management SaaS with QR scanning</div>
<div class="term-line">  3. <span class="text-cyan">Smart Leave Manager</span> - Enterprise HR absence workflow &amp; approval dashboard</div>
<div class="term-line text-yellow">Type <span class="text-green">easypos</span> or <span class="text-green">attendiqo</span> for in-depth engineering blueprints.</div>
`,
    easypos: () => `
<div class="term-line text-yellow">NextPOS / EasyPOS [SYSTEM ARCHITECTURE]:</div>
<div class="term-line">  • Stack: Flutter (Dart) + Embedded SQLite (sqflite) with zero-cloud dependency</div>
<div class="term-line">  • Checkout: Millisecond camera &amp; hardware barcode scanner, dynamic cart, split payments</div>
<div class="term-line">  • Inventory: Batch tracking, low-stock threshold triggers, multi-category organization</div>
<div class="term-line">  • Debt Engine: Customer credit ledger (Katha book), partial settlement, repayment history</div>
<div class="term-line">  • Thermal Printing: ESC/POS 58mm &amp; 80mm receipt generation with dynamic QR codes</div>
<div class="term-line">  • Data Safety: One-tap encrypted SQLite backup &amp; instant database restore</div>
`,
    nextpos: () => COMMANDS.easypos(),
    attendiqo: () => `
<div class="term-line text-yellow">Attendiqo [ALL-IN-ONE INSTITUTE ECOSYSTEM]:</div>
<div class="term-line">  • Core: QR-based millisecond attendance scanning for thousands of students</div>
<div class="term-line">  • Communication: Automated parent SMS notifications on student check-in/out</div>
<div class="term-line">  • Fee Billing: Invoice generator, payment receipts, fee arrears tracker</div>
<div class="term-line">  • Parent Portal: "Attendiqo Connect" mobile portal with live homework &amp; report cards</div>
`,
    smartleave: () => `
<div class="term-line text-yellow">Smart Leave Manager [ENTERPRISE HR WORKFLOW]:</div>
<div class="term-line">  • Role-Based Access: Multi-tier approval flows (Employee &rarr; Line Manager &rarr; HR Admin)</div>
<div class="term-line">  • Leave Accruals: Automated annual, medical, and casual leave quotas</div>
<div class="term-line">  • Real-Time Calendar: Team absence heatmap preventing shift understaffing</div>
`,
    projects: () => `
<div class="term-line text-green">ALL FEATURED PROJECTS:</div>
<div class="term-line">  1. <span class="text-cyan">NextPOS (EasyPOS)</span> - Flutter/SQLite Offline Retail Point of Sale</div>
<div class="term-line">  2. <span class="text-cyan">Attendiqo &amp; Connect</span> - Education SaaS &amp; Institute QR Attendance</div>
<div class="term-line">  3. <span class="text-cyan">Smart Leave Manager</span> - Corporate HR Absence &amp; Leave Portal</div>
<div class="term-line">  4. <span class="text-cyan">Enterprise Network &amp; Security Lab</span> - Cisco multi-VLAN topology &amp; ACLs</div>
<div class="term-line">  5. <span class="text-cyan">EverZing Hub IT Infrastructure</span> - Multi-client digital operations &amp; systems</div>
<div class="term-line">  6. <span class="text-cyan">Senpathi Athahita Project</span> - Community IT infrastructure deployment</div>
<div class="term-line">  7. <span class="text-cyan">CICRA &amp; MCDSSC Media Infrastructure</span> - Multi-cam live broadcasting pipeline</div>
`,
    edu: () => `
<div class="term-line text-violet">ACADEMIC &amp; PROFESSIONAL CREDENTIALS:</div>
<div class="term-line">  • <span class="text-cyan">HND in Computing (Specialized in Cyber Security)</span> - ESOFT Metro Campus (Ongoing)</div>
<div class="term-line">  • <span class="text-cyan">Specific Foundation in Cyber Security</span> - CICRA Campus (2024 - 2025)</div>
<div class="term-line">  • <span class="text-cyan">Networking Studies (CCENT/CCNA/CCNP/CEH)</span> - ATN Campus</div>
<div class="term-line">  • <span class="text-cyan">Diploma in Information Technology</span> - PSB University, Cambodia (via IMD Campus)</div>
<div class="term-line">  • <span class="text-cyan">Diploma in Leadership &amp; Management Studies</span> - IIIT (2023)</div>
<div class="term-line">  • <span class="text-cyan">Advanced Certificate in Cybersecurity</span> - Ceylon Campus (Distinction)</div>
<div class="term-line">  • <span class="text-cyan">Advanced Certificate in Robotics &amp; AI</span> - MARS Tech International</div>
<div class="term-line">  • <span class="text-cyan">G.C.E. Ordinary Level</span> - D. S. Senanayake College (3A, 4B, 2C)</div>
`,
    experience: () => `
<div class="term-line text-yellow">EXPERIENCE &amp; LEADERSHIP:</div>
<div class="term-line">  • <span class="text-cyan">Project Manager &amp; IT Head</span> @ EVERZING HUB (Feb 2026 – Present)</div>
<div class="term-line">  • <span class="text-cyan">Founder &amp; Business Owner</span> @ ZEST DEPOT (Jan 2025 – Present)</div>
<div class="term-line">  • <span class="text-cyan">Co-Founder &amp; Marketing Lead</span> @ LAHA GRAPHIX (Dec 2025 – Present)</div>
<div class="term-line">  • <span class="text-cyan">Customer Service Representative</span> @ Gamma Pizzakraft (May 2025 – Mar 2026)</div>
<div class="term-line">  • <span class="text-cyan">President &amp; Founder</span> @ Media Unit of CICRA (MUC) (2024 – 2025)</div>
`,
    github: () => `
<div class="term-line text-green">GITHUB REPOSITORIES &amp; CODEBASE:</div>
<div class="term-line">  Profile: <a href="https://github.com/HAMDHY06" target="_blank" class="text-cyan">https://github.com/HAMDHY06</a></div>
<div class="term-line">  Explore open-source Flutter apps, network topology configs, and cybersecurity repositories.</div>
`,
    hamdhytech: () => COMMANDS.about(),
    contact: () => `
<div class="term-line text-cyan">CONNECT DIRECTLY WITH HAMDHY:</div>
<div class="term-line">  Phone    : <a href="tel:+94761962660" class="text-green">+94 761 962660</a></div>
<div class="term-line">  Email    : <a href="mailto:farhanhamdhy@gmail.com" class="text-green">farhanhamdhy@gmail.com</a></div>
<div class="term-line">  LinkedIn : <a href="https://www.linkedin.com/in/hamdhytech/" target="_blank" class="text-cyan">linkedin.com/in/hamdhytech</a></div>
<div class="term-line">  GitHub   : <a href="https://github.com/HAMDHY06" target="_blank" class="text-violet">github.com/HAMDHY06</a></div>
<div class="term-line">  Location : Sri Lanka (Remote / Global Relocation Ready)</div>
`,
    cv: () => {
      openCvModal();
      return `<div class="term-line text-green">✓ Opened Curriculum Vitae modal.</div>`;
    },
    whoami: () => `
<div class="term-line text-cyan">Guest Terminal Session: Authenticated as [SecAnalyst@hamdhytech]</div>
<div class="term-line">System: HAMDHYTECH Cyber Core v2.6.4 | Terminal Ready</div>
`,
    date: () => `
<div class="term-line text-muted">System Time: ${new Date().toISOString()}</div>
`,
    matrix: () => `
<div class="term-line text-green">01001000 01000001 01001101 01000100 01001000 01011001 01010100 01000101 01000011 01001000</div>
<div class="term-line text-green">01001110 01000101 01011000 01010100 01010000 01001111 01010011 00100001</div>
<div class="term-line text-cyan">HAMDHYTECH: Offline-First Power &amp; Cybersecurity Precision.</div>
`,
  };

  function executeCommand(raw) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    // Add User prompt line
    const userLine = document.createElement('div');
    userLine.className = 'term-line';
    userLine.innerHTML = `<span class="text-cyan">visitor@hamdhytech:~$</span> <span class="term-command">${escapeHtml(raw)}</span>`;
    termBody.appendChild(userLine);

    if (cmd === 'clear') {
      termBody.innerHTML = '';
      return;
    }

    if (COMMANDS[cmd]) {
      const res = COMMANDS[cmd]();
      if (res) {
        const out = document.createElement('div');
        out.innerHTML = res;
        termBody.appendChild(out);
      }
    } else {
      const err = document.createElement('div');
      err.className = 'term-line text-red';
      err.innerHTML = `Command not recognized: "${escapeHtml(raw)}". Type <span class="text-yellow">help</span> for a list of available commands.`;
      termBody.appendChild(err);
    }

    termBody.scrollTop = termBody.scrollHeight;
  }

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  if (termForm) {
    termForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = termInput.value;
      termInput.value = '';
      executeCommand(val);
    });
  }

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const cmd = chip.getAttribute('data-cmd');
      if (cmd) executeCommand(cmd);
    });
  });
})();

/* ──────────────────────────────────────────────────────
   11. SYSTEM BLUEPRINT MODAL ENGINE
   ────────────────────────────────────────────────────── */
const BLUEPRINT_DATA = {
  nextpos: {
    title: 'NextPOS / EasyPOS Architecture Blueprint',
    badge: 'Flutter &amp; SQLite &bull; Production System',
    html: `
      <div class="bp-section">
        <h4 class="bp-title">App Architecture &amp; Core Vision</h4>
        <p class="bp-desc">
          NextPOS is a full-featured, offline-first Point of Sale (POS) &amp; Retail Inventory Management System engineered with Flutter and a local ACID SQLite database (sqflite). It eliminates dependency on cloud connectivity, empowering shops, pharmacies, cafes, and supermarkets to operate with zero downtime.
        </p>
      </div>

      <div class="bp-grid-2">
        <div class="bp-card">
          <div class="bp-card-head"><span class="bp-num">01</span> Fast Cashier Checkout</div>
          <p class="bp-card-text">
            Instant barcode scanning (device camera or external Bluetooth/USB laser scanners), dynamic real-time cart discounts, multi-payment tender (Cash, Card, Bank, Pay Later), and automatic balance computation.
          </p>
        </div>
        <div class="bp-card">
          <div class="bp-card-head"><span class="bp-num">02</span> Inventory &amp; Stock Intelligence</div>
          <p class="bp-card-text">
            Multi-tier category management, SKU/Barcode tracking, cost/selling price margin calculators, and automated low-stock and out-of-stock warning triggers.
          </p>
        </div>
        <div class="bp-card">
          <div class="bp-card-head"><span class="bp-num">03</span> Credit &amp; Debt (Katha) Ledger</div>
          <p class="bp-card-text">
            Dedicated customer accounts, balance tracking, credit limit enforcement, partial settlement logging, and direct one-click WhatsApp/SMS balance reminder statements.
          </p>
        </div>
        <div class="bp-card">
          <div class="bp-card-head"><span class="bp-num">04</span> ESC/POS Thermal Printing &amp; Reports</div>
          <p class="bp-card-text">
            Direct Bluetooth and USB thermal receipt printing (58mm and 80mm formats), customizable business logos, dynamic QR verification codes, and daily/monthly profit &amp; loss analytics.
          </p>
        </div>
      </div>

      <div class="bp-section mt-4">
        <h4 class="bp-title">Database &amp; Security Engineering</h4>
        <ul class="cv-bullet-list">
          <li><strong>Zero-Latency Local Engine:</strong> Fully embedded SQLite database eliminating network latency during peak cashier hours.</li>
          <li><strong>Data Portability:</strong> One-tap JSON/SQLite database export, automated daily encrypted backups, and rapid recovery.</li>
          <li><strong>Role-Based Staff Access:</strong> Cashier vs. Manager PIN security to prevent unauthorized discount overrides or transaction voiding.</li>
        </ul>
      </div>

      <div class="bp-actions mt-4">
        <a href="https://github.com/HAMDHY06" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
          <span>View Source on GitHub</span>
        </a>
      </div>
    `
  },
  attendiqo: {
    title: 'Attendiqo School Management Ecosystem',
    badge: 'Education SaaS &bull; QR Attendance Architecture',
    html: `
      <div class="bp-section">
        <h4 class="bp-title">System Overview</h4>
        <p class="bp-desc">
          Attendiqo is an all-in-one educational institute management platform engineered to automate student tracking, attendance processing, fee collection, and parent-institute communication.
        </p>
      </div>

      <div class="bp-grid-2">
        <div class="bp-card">
          <div class="bp-card-head"><span class="bp-num">01</span> Millisecond QR Attendance</div>
          <p class="bp-card-text">
            High-speed QR badge scanning allows thousands of students to be recorded in minutes, sending instant automated SMS notifications to parents when students enter or leave premises.
          </p>
        </div>
        <div class="bp-card">
          <div class="bp-card-head"><span class="bp-num">02</span> Attendiqo Connect Portal</div>
          <p class="bp-card-text">
            Dedicated mobile app portal for parents to review daily attendance history, academic marks, exam schedules, class announcements, and teacher feedback in real time.
          </p>
        </div>
        <div class="bp-card">
          <div class="bp-card-head"><span class="bp-num">03</span> Automated Fee &amp; Billing</div>
          <p class="bp-card-text">
            Monthly invoice generation, payment status flags (Paid/Pending/Overdue), printable receipt generator, and automated fee overdue reminders.
          </p>
        </div>
        <div class="bp-card">
          <div class="bp-card-head"><span class="bp-num">04</span> Teacher &amp; Exam Workflows</div>
          <p class="bp-card-text">
            Streamlined grading interfaces, term report card generation, exam scheduling, and teacher timetable management.
          </p>
        </div>
      </div>
    `
  },
  smartleave: {
    title: 'Smart Leave Manager System Architecture',
    badge: 'Enterprise HR Web Application',
    html: `
      <div class="bp-section">
        <h4 class="bp-title">HR Operations &amp; Absence Governance</h4>
        <p class="bp-desc">
          A centralized leave management dashboard built to replace manual email threads and paper forms with structured role-based approval pipelines.
        </p>
      </div>

      <div class="bp-grid-2">
        <div class="bp-card">
          <div class="bp-card-head"><span class="bp-num">01</span> Multi-Tier Approval Chain</div>
          <p class="bp-card-text">
            Employee submission triggers notifications to department line managers, with fallback escalations to HR administrators for policy compliance.
          </p>
        </div>
        <div class="bp-card">
          <div class="bp-card-head"><span class="bp-num">02</span> Quota Accruals &amp; Balances</div>
          <p class="bp-card-text">
            Automatic tracking of Annual, Medical, Casual, and Unpaid leave days with policy-based carry-over calculations at year-end.
          </p>
        </div>
        <div class="bp-card">
          <div class="bp-card-head"><span class="bp-num">03</span> Departmental Heatmap</div>
          <p class="bp-card-text">
            Visual calendar grid prevents overlapping absences in critical teams, guaranteeing continuous operational coverage.
          </p>
        </div>
        <div class="bp-card">
          <div class="bp-card-head"><span class="bp-num">04</span> Audit Trail &amp; Export</div>
          <p class="bp-card-text">
            Immutable logs of every approval, rejection, and comment with one-click Excel and PDF export for monthly payroll processing.
          </p>
        </div>
      </div>
    `
  }
};

function openBlueprintModal(key) {
  const data = BLUEPRINT_DATA[key] || BLUEPRINT_DATA['nextpos'];
  const modal = document.getElementById('proj-blueprint-modal');
  const titleEl = document.getElementById('proj-modal-title');
  const badgeEl = document.getElementById('proj-modal-badge');
  const bodyEl = document.getElementById('proj-modal-body-content');

  if (!modal) return;

  if (titleEl) titleEl.textContent = data.title;
  if (badgeEl) badgeEl.innerHTML = data.badge;
  if (bodyEl) bodyEl.innerHTML = data.html;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeBlueprintModal() {
  const modal = document.getElementById('proj-blueprint-modal');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

(function initBlueprintTriggers() {
  const modal = document.getElementById('proj-blueprint-modal');
  const closeBtn = document.getElementById('proj-modal-close-btn');

  document.querySelectorAll('[data-blueprint]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const key = btn.getAttribute('data-blueprint');
      openBlueprintModal(key);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeBlueprintModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeBlueprintModal();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeBlueprintModal();
  });
})();

/* ──────────────────────────────────────────────────────
   12. CV MODAL INTERACTION & PRINT
   ────────────────────────────────────────────────────── */
function openCvModal() {
  const modal = document.getElementById('cv-modal');
  if (modal) {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
}

function closeCvModal() {
  const modal = document.getElementById('cv-modal');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
}

(function initCvModal() {
  const modal = document.getElementById('cv-modal');
  const closeBtn = document.getElementById('cv-close-btn') || document.getElementById('cv-modal-close-btn');
  const printBtn = document.getElementById('cv-print-btn');
  const downloadBtn = document.getElementById('cv-download-btn');
  const openButtons = document.querySelectorAll('.btn-open-cv');

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openCvModal();
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeCvModal);

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeCvModal();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCvModal();
  });

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      window.print();
    });
  }
})();

/* ──────────────────────────────────────────────────────
   12. CONTACT FORM SIMULATION & VALIDATION
   ────────────────────────────────────────────────────── */
(function initContactForm() {
  const form = document.getElementById('contact-form');
  const btn = document.getElementById('contact-submit-btn');
  const btnText = document.getElementById('btn-text');
  const msgNote = document.getElementById('form-success-msg');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#form-name')?.value.trim();
    const email = form.querySelector('#form-email')?.value.trim();
    const subject = form.querySelector('#form-subject')?.value.trim();
    const message = form.querySelector('#form-message')?.value.trim();

    if (!name || !email || !subject || !message) {
      if (msgNote) {
        msgNote.style.color = '#ff4e8a';
        msgNote.textContent = 'Please fill out all required fields.';
      }
      return;
    }

    if (btnText) btnText.textContent = 'Sending Transmission...';
    if (btn) btn.disabled = true;

    setTimeout(() => {
      if (btnText) btnText.textContent = 'Send Transmission';
      if (btn) btn.disabled = false;
      if (msgNote) {
        msgNote.style.color = 'var(--c-accent)';
        msgNote.textContent = `✓ Transmission received! Thank you ${name}, I'll respond within 24 hours.`;
      }
      showToast(`Transmission received from ${name}!`);
      form.reset();
      setTimeout(() => {
        if (msgNote) msgNote.textContent = '';
      }, 6000);
    }, 1200);
  });
})();

/* ──────────────────────────────────────────────────────
   13. ANIMATED STAT COUNTERS
   ────────────────────────────────────────────────────── */
(function initCounters() {
  const stats = document.querySelectorAll('.stat-num');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        const el = entry.target;
        const targetStr = el.textContent.replace(/[^0-9]/g, '');
        const target = parseInt(targetStr, 10) || 0;
        let count = 0;
        const step = Math.max(1, Math.ceil(target / 25));
        const interval = setInterval(() => {
          count = Math.min(count + step, target);
          el.textContent = count + '+';
          if (count >= target) clearInterval(interval);
        }, 40);
        observer.unobserve(el);
      }
    }
  }, { threshold: 0.5 });
  stats.forEach(s => observer.observe(s));
})();
