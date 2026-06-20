// ===== Navbar scroll + mobile menu =====
const navbar = document.getElementById('navbar');
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const iconMenu = document.getElementById('iconMenu');
const iconClose = document.getElementById('iconClose');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
});

menuBtn.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('open');
  iconMenu.style.display = open ? 'none' : '';
  iconClose.style.display = open ? '' : 'none';
});
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
  iconMenu.style.display = '';
  iconClose.style.display = 'none';
}));

// ===== Typing animation =====
const roles = ['AI Student'];
const typedEl = document.getElementById('typed');
let rIdx = 0, cIdx = 0, deleting = false;
function tick() {
  const word = roles[rIdx % roles.length];
  if (!deleting) {
    cIdx++;
    typedEl.textContent = word.slice(0, cIdx);
    if (cIdx === word.length) { deleting = true; return setTimeout(tick, 1400); }
    setTimeout(tick, 95);
  } else {
    cIdx--;
    typedEl.textContent = word.slice(0, cIdx);
    if (cIdx === 0) { deleting = false; rIdx++; }
    setTimeout(tick, 45);
  }
}
tick();

// ===== Reveal on scroll =====
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ===== Skills =====
const skillGroups = [
  { 
    title: 'AI & Data', 
    items: [
      { 
        n: 'Machine Learning',
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v12"/><path d="M6 12h12"/></svg>`
      },
      { 
        n: 'Supervised ML',
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`
      },
      { 
        n: 'NLP',
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`
      },
      { 
        n: 'Prompt Engineering',
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`
      },
      { 
        n: 'Data Analysis',
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`
      }
    ]
  },
  { 
    title: 'Programming & Web', 
    items: [
      { 
        n: 'Python',
        svg: `<svg width="24" height="24" viewBox="0 0 448 512" fill="currentColor"><path d="M439.4 153.1c0-26.8-21.3-48.4-47.4-48.4h-50.6V56.3c0-31.1-25.1-56.3-56.3-56.3h-101.3c-31.1 0-56.3 25.1-56.3 56.3v48.4H77.9c-26.1 0-47.4 21.6-47.4 48.4v50.6h48.4c31.1 0 56.3 25.1 56.3 56.3v101.3c0 31.1 25.1 56.3 56.3 56.3h101.3c31.1 0 56.3-25.1 56.3-56.3V307h50.6c26.1 0 47.4-21.6 47.4-48.4v-105.5zM224 44.4c8.4 0 15.2 6.8 15.2 15.2s-6.8 15.2-15.2 15.2-15.2-6.8-15.2-15.2 6.8-15.2 15.2-15.2zm-67.6 225.2c-8.4 0-15.2-6.8-15.2-15.2s6.8-15.2 15.2-15.2 15.2 6.8 15.2 15.2-6.8 15.2-15.2 15.2z"/></svg>`
      },
      { 
        n: 'SQL / NoSQL',
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>`
      },
      { 
        n: 'DSA',
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12"/><path d="M6 8h12"/><path d="M6 13h12"/><path d="M6 18h12"/><path d="M11 3v15"/></svg>`
      },
      { 
        n: 'Frontend Dev',
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/><line x1="14" y1="4" x2="10" y2="20"/></svg>`
      },
      { 
        n: 'Canva',
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/></svg>`
      }
    ]
  },
  { 
    title: 'Core Competencies', 
    items: [
      { 
        n: 'Team Collaboration',
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
      },
      { 
        n: 'Problem Solving',
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`
      },
      { 
        n: 'Time Management',
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`
      },
      { 
        n: 'Communication',
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`
      },
      { 
        n: 'Analytical Thinking',
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>`
      },
      { 
        n: 'Adaptability',
        svg: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>`
      }
    ]
  }
];

const sgEl = document.getElementById('skillGroups');
if (sgEl) {
  skillGroups.forEach(g => {
    const wrap = document.createElement('div');
    wrap.className = 'skill-group reveal';
    wrap.innerHTML = `
      <div class="row"><h3>${g.title}</h3><div class="line"></div></div>
      <div class="skill-grid">
        ${g.items.map(s => `
          <div class="skill-card">
            <div class="icon" style="display: flex; align-items: center; justify-content: center; color: var(--gold); fill: currentColor;">
              ${s.svg}
            </div>
            <span>${s.n}</span>
          </div>
        `).join('')}
      </div>`;
    sgEl.appendChild(wrap);
    if (typeof io !== 'undefined') io.observe(wrap);
  });
}

// ===== PROJECTS CATEGORIZATION ENGINE =====
const majorProjects = [
  { 
    title: 'Kitty-Click', 
    tag: 'Web-fun-Cam',
    desc: '"A fun and interactive web app to click Polaroid-style photos, decorate them with cute stickers, and add custom text to create perfect memories."',
    tags: ['HTML', 'CSS', 'JavaScript'], 
    hue: 'amber',
    demoLink: 'https://kitty-clicks.netlify.app/',
    sourceLink: 'https://github.com/swati-panc/kittyclicks-polaroid-studio'
  },
  {
     title: 'AirDraw', 
     tag: '"Draw in the Air, Capture the Flair."',
     desc: 'An AI web app using Google MediaPipe & HTML5 Canvas to draw touchlessly in the air using finger tracking. Users can customize brush colors/sizes, clear the canvas, and instantly click & download a merged photo of their live webcam feed layered with their digital artwork.',
     tags: ['HTML5', 'JavaScript',  'CSS', 'Google MediaPipe'], 
     hue: 'orange',
     demoLink: 'https://aidrawstudio.netlify.app/',
     sourceLink: 'https://github.com/swati-panc/AirDraw-Studio'
   }
];

const miniProjects = [
  { 
    title: 'LockLeaf', 
    tag: 'Password Management System',
    desc: 'A Python-based password manager with secure storage, random password generation, and quick retrieval of saved credentials.',
    tags: ['Python','Streamlit'], hue: 'amber', demoLink: 'https://lockleaf.netlify.app/', sourceLink: 'https://github.com/swati-panc/Lockleaf' 
  },
  { 
    title: 'EduTrack', 
    tag: 'Student Management System',
    desc: 'A Python application that lets users store student details, view records, and check academic results efficiently.',
    tags: ['Python'], hue: 'yellow', demoLink: 'https://getedutrack.netlify.app/', sourceLink: 'https://github.com/swati-panc/EduTrack' 
  },
  { 
    title: 'SpendWise', 
    tag: 'Personal Expense Tracker',
    desc: 'A web app built with HTML, CSS, and JavaScript that lets users add categorized transactions and track income & expenses.',
    tags: ['HTML','CSS','JavaScript'], hue: 'orange', demoLink: 'https://getyourspending.netlify.app/', sourceLink: 'https://github.com/swati-panc/SpendWise/tree/main' 
  }
];

function renderProjectCards(dataArray, targetGridId) {
  const targetGrid = document.getElementById(targetGridId);
  if (!targetGrid) return;
  
  dataArray.forEach(p => {
    const card = document.createElement('article');
    card.className = 'proj-card reveal';
    card.innerHTML = `
      <div class="proj-banner ${p.hue}">
        <div class="glow-spot"></div>
        <div class="label gold-text">${p.title}</div>
      </div>
      <div class="proj-body">
        <p class="proj-tag-top">${p.tag}</p>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="tag-row">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <div class="proj-links">
          <a href="${p.demoLink}">↗ View Demo</a>
          <a href="${p.sourceLink}">⌥ Source</a>
        </div>
      </div>`;
    targetGrid.appendChild(card);
    if (typeof io !== 'undefined') io.observe(card);
  });
}
renderProjectCards(majorProjects, 'majorProjectGrid');
renderProjectCards(miniProjects, 'projectGrid');

// ===== Timeline =====
const timeline = [
  { year: 'June 2024 — Apr 2027 (expected)', title: 'B.Sc. in Artificial Intelligence',
    org: 'KES Shroff College, University of Mumbai',
    desc: 'Current SGPA: 9.0. Coursework spans Python, machine learning, data structures, databases, and cloud computing.' },
  { year: '2025 — Present', title: 'Technical Sub Head',
    org: 'Zero Gravity Club, KES Shroff College',
    desc: 'Lead ideation for tech-focused events, manage event workflows, handle technical operations, and coordinate team activities.' },
  { year: '2024 — Present', title: 'Volunteer & Creative Team Lead',
    org: 'Antarang — Cultural Event, KES Shroff College',
    desc: 'Collaborate with team members to plan and execute creative concepts on deadline, owning visual presentation and overall event aesthetics.' },
];
const tl = document.getElementById('timeline');
if (tl) {
  timeline.forEach(it => {
    const el = document.createElement('div');
    el.className = 'tl-item reveal';
    el.innerHTML = `<div class="tl-text">
      <p class="tl-year">${it.year}</p>
      <h3 class="tl-title">${it.title}</h3>
      <p class="tl-org">${it.org}</p>
      <p class="tl-desc">${it.desc}</p>
    </div>`;
    tl.appendChild(el);
    if (typeof io !== 'undefined') io.observe(el);
  });
}

// ===== Interests =====
const interests = [
  { 
    t: 'Painting', 
    d: 'Color, texture, and quiet weekends with a brush.',
    svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 14.7255 3.09032 17.1962 4.85857 19C5.00406 18.2323 5.34094 17.5212 5.83642 16.9454C6.63462 16.0178 7.80251 15.4489 9.04167 15.4489H14.9583C16.1975 15.4489 17.3654 16.0178 18.1636 16.9454C18.6591 17.5212 18.9959 18.2323 19.1414 19M12 11C13.6569 11 15 9.65685 15 8C15 6.34315 13.6569 5 12 5C10.3431 5 9 6.34315 9 8C9 9.65685 10.3431 11 12 11z"/></svg>`
  },
  { 
    t: 'Dancing', 
    d: 'Performing arts and choreography.',
    svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 10s4-4 10-4 10 4 10 4M2 14s4-4 10-4 10 4 10 4"/></svg>`
  },
  { 
    t: 'Clay Modeling', 
    d: 'Sculpting little worlds by hand.',
    svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>`
  },
  { 
    t: 'Creative Crafting', 
    d: 'Turning everyday materials into ideas.',
    svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`
  },
  { 
    t: 'Team Events', 
    d: 'Leading creative segments at college fests.',
    svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`
  },
  { 
    t: 'Languages', 
    d: 'English, Hindi & Gujarati.',
    svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M10 11h.01"/></svg>`
  },
  { 
    t: 'Lifelong Learning', 
    d: 'Always curious, always reading.',
    svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`
  },
  { 
    t: 'Community', 
    d: 'Volunteering and student leadership.',
    svg: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`
  }
];

const ig = document.getElementById('interestGrid');
if (ig) {
  ig.innerHTML = '';
  interests.forEach(it => {
    const c = document.createElement('div');
    c.className = 'int-card reveal';
    c.innerHTML = `
      <div class="int-icon" style="display: flex; align-items: center; justify-content: center; color: var(--gold);">
        ${it.svg}
      </div>
      <h4>${it.t}</h4>
      <p>${it.d}</p>
    `;
    ig.appendChild(c);
    if (typeof io !== 'undefined') io.observe(c);
  });
}

// ===== Contact form (UPDATED FOR FORMSPREE - FREE) =====
const contactForm = document.getElementById('contactForm');
const formMsg = document.getElementById('formMsg');
const submitBtn = document.getElementById('submitBtn');

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault(); 
    
    if(submitBtn) submitBtn.textContent = "Processing... ⏳";
    
    const formData = {
      name: contactForm.elements['name'].value,
      email: contactForm.elements['email'].value,
      subject: contactForm.elements['subject'].value,
      message: contactForm.elements['message'].value
    };

    try {
      const response = await fetch('https://formspree.io/f/xwvjjodo', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json', 
          'Accept': 'application/json' 
        },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        formMsg.style.color = "var(--gold)";
        formMsg.textContent = "Thank You For Connecting ✓";
        contactForm.reset(); 
      } else {
        formMsg.style.color = "#ff4f4f";
        formMsg.textContent = "Error sending message.";
      }
    } catch (error) {
      formMsg.style.color = "#ff4f4f";
      formMsg.textContent = "Something went wrong. Please check your connection.";
    } finally {
      if(submitBtn) submitBtn.textContent = "Send Message →";
    }
  });
}


// ===== PROFESSIONAL TECH PLEXUS ENGINE =====
const plexusCanvas = document.getElementById('plexusCanvas');
const pCtx = plexusCanvas.getContext('2d');

let dotsArray = [];
const maxDistance = 115;
const dotsCount = 65;

function resizePlexusCanvas() {
  plexusCanvas.width = window.innerWidth;
  plexusCanvas.height = window.innerHeight;
}
resizePlexusCanvas();
window.addEventListener('resize', resizePlexusCanvas);

class TechDot {
  constructor() {
    this.x = Math.random() * plexusCanvas.width;
    this.y = Math.random() * (plexusCanvas.height * 0.6); 
    this.speedX = Math.random() * 0.3 - 0.15;
    this.speedY = Math.random() * 0.2 - 0.1;
    this.radius = Math.random() * 1.5 + 1;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x < 0 || this.x > plexusCanvas.width) this.speedX = -this.speedX;
    if (this.y < 0 || this.y > plexusCanvas.height * 0.6) this.speedY = -this.speedY;
  }

  draw() {
    pCtx.beginPath();
    pCtx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    pCtx.fillStyle = 'rgba(212, 175, 55, 0.4)';
    pCtx.fill();
  }
}

function initPlexus() {
  dotsArray = [];
  for (let i = 0; i < dotsCount; i++) {
    dotsArray.push(new TechDot());
  }
}
initPlexus();

function drawPlexusLines() {
  for (let a = 0; a < dotsArray.length; a++) {
    for (let b = a; b < dotsArray.length; b++) {
      const dx = dotsArray[a].x - dotsArray[b].x;
      const dy = dotsArray[a].y - dotsArray[b].y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < maxDistance) {
        const alpha = (1 - distance / maxDistance) * 0.12;
        pCtx.strokeStyle = `rgba(212, 175, 55, ${alpha})`;
        pCtx.lineWidth = 0.8;
        pCtx.beginPath();
        pCtx.moveTo(dotsArray[a].x, dotsArray[a].y);
        pCtx.lineTo(dotsArray[b].x, dotsArray[b].y);
        pCtx.stroke();
      }
    }
  }
}

function animatePlexus() {
  pCtx.clearRect(0, 0, plexusCanvas.width, plexusCanvas.height);
  
  for (let i = 0; i < dotsArray.length; i++) {
    dotsArray[i].update();
    dotsArray[i].draw();
  }
  
  drawPlexusLines();
  requestAnimationFrame(animatePlexus);
}
animatePlexus();

// ===== DYNAMIC NETWORK ERROR OVERLAY MONITOR =====
const offlineOverlay = document.getElementById('offlineOverlay');

function checkNetworkStatus() {
  if (!offlineOverlay) return;
  
  if (navigator.onLine) {
    offlineOverlay.style.display = 'none';
  } else {
    offlineOverlay.style.display = 'flex';
  }
}

window.addEventListener('online', checkNetworkStatus);
window.addEventListener('offline', checkNetworkStatus);
checkNetworkStatus();