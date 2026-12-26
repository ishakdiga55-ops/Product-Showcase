(function () {
  'use strict';

  if (typeof translations === 'undefined') window.translations = { en: {}, ar: {} };

  const IS_MOBILE = window.matchMedia('(max-width: 768px)').matches;
  const PREFERS_REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  const fallbackProjects = [
    {id:1, category:"webapp", theme:"theme-1", label:"DIGA SCANNER", url:"https://ishakdiga55-ops.github.io/Diga-scaner/", titleKey:"p1_title", descKey:"p1_desc", tagKey:"p1_tag"},
    {id:2, category:"ecommerce", theme:"theme-2", label:"SCANNERPRO", url:"https://ishakdiga55-ops.github.io/ScannerPro/", titleKey:"p2_title", descKey:"p2_desc", tagKey:"p2_tag"},
    {id:3, category:"ecommerce", theme:"theme-3", label:"THE PERFUMER", url:"https://ishakdiga55-ops.github.io/The-Perfumer/", titleKey:"p3_title", descKey:"p3_desc", tagKey:"p3_tag"},
    {id:4, category:"ecommerce", theme:"theme-4", label:"DESTINATION", url:"https://ishakdiga55-ops.github.io/Destination/#features", titleKey:"p4_title", descKey:"p4_desc", tagKey:"p4_tag"},
    {id:5, category:"ecommerce", theme:"theme-5", label:"ALA KIFAK", url:"https://ishakdiga55-ops.github.io/Ala-kifak-/", titleKey:"p5_title", descKey:"p5_desc", tagKey:"p5_tag"},
    {id:6, category:"ecommerce", theme:"theme-6", label:"LAMA BEAUTY", url:"https://ishakdiga55-ops.github.io/beauty/", titleKey:"p6_title", descKey:"p6_desc", tagKey:"p6_tag"},
    {id:7, category:"ecommerce", theme:"theme-7", label:"AL-NOUR PHARMACY", url:"https://ishakdiga55-ops.github.io/Nour-Pharmacy/#order", titleKey:"p7_title", descKey:"p7_desc", tagKey:"p7_tag"},
    {id:8, category:"ecommerce", theme:"theme-8", label:"AUTO PARTS", url:"https://ishakdiga55-ops.github.io/Pi-ces-d-tach-es-automobiles/", titleKey:"p8_title", descKey:"p8_desc", tagKey:"p8_tag"},
    {id:9, category:"webapp", theme:"theme-9", label:"MINI MARKET", url:"https://ishakdiga55-ops.github.io/Mini-Market/#/merchant/m4", titleKey:"p9_title", descKey:"p9_desc", tagKey:"p9_tag"},
    {id:10, category:"webapp", theme:"theme-10", label:"BIPLI CASHIER", url:"https://bipli-1.onrender.com/cashier/", titleKey:"p10_title", descKey:"p10_desc", tagKey:"p10_tag"},
    {id:11, category:"webapp", theme:"theme-11", label:"L'EQUIPE DU PROGRES", url:"https://ishakdiga55-ops.github.io/L-quipe-du-progr-s/#", titleKey:"p11_title", descKey:"p11_desc", tagKey:"p11_tag"},
    {id:12, category:"webapp", theme:"theme-1", label:"AI EMPLOYEE MONITOR", url:"https://ishakdiga55-ops.github.io/-ai-employee-monitor/", titleKey:"p12_title", descKey:"p12_desc", tagKey:"p12_tag"},
    {id:13, category:"webapp", theme:"theme-2", label:"CAR COLOR COUNTER", url:"https://ishakdiga55-ops.github.io/car-color-counter/", titleKey:"p13_title", descKey:"p13_desc", tagKey:"p13_tag"},
    {id:14, category:"webapp", theme:"theme-3", label:"ROAD INCIDENT MONITOR", url:"https://ishakdiga55-ops.github.io/road-incident-monitor/", titleKey:"p14_title", descKey:"p14_desc", tagKey:"p14_tag"},
    {id:15, category:"webapp", theme:"theme-4", label:"MOTOR SOUND", url:"https://ishakdiga55-ops.github.io/motor-sound/", titleKey:"p15_title", descKey:"p15_desc", tagKey:"p15_tag"},
    {id:16, category:"webapp", theme:"theme-5", label:"FACE ATTENDANCE KIOSK", url:"https://ishakdiga55-ops.github.io/face-attendance-kiosk/index.html", titleKey:"p16_title", descKey:"p16_desc", tagKey:"p16_tag"},
    {id:17, category:"ecommerce", theme:"theme-17", label:"MIX PARFUM", url:"https://ishakdiga55-ops.github.io/mix-parfum-/", titleKey:"p17_title", descKey:"p17_desc", tagKey:"p17_tag"}
  ];

  let allProjects = [];

  function renderProjects(projects) {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    
    const currentLang = document.documentElement.getAttribute('lang') || 'en';

    projects.forEach(project => {
      const title = (translations[currentLang] && translations[currentLang][project.titleKey]) || project.titleKey;
      const desc = (translations[currentLang] && translations[currentLang][project.descKey]) || project.descKey;
      const tag = (translations[currentLang] && translations[currentLang][project.tagKey]) || project.tagKey;

      const cardHTML = `
        <article class="project-card glass" data-category="${project.category}" data-project onclick="openProjectModal(${project.id})">
          <div class="project-image ${project.theme}">
            <span class="project-image-label">${project.label}</span>
          </div>
          <div class="project-overlay">
            <div class="project-tag">${tag}</div>
            <h3 class="project-title">${title}</h3>
            <p class="project-description">${desc}</p>
            <span class="btn-neon project-button">Quick View</span>
          </div>
        </article>
      `;
      grid.insertAdjacentHTML('beforeend', cardHTML);
    });
    
    gsap.to('.project-card', { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out' });
  }

  async function loadProjects() {
    try {
      const response = await fetch('projects.json');
      if (!response.ok) throw new Error("JSON not found");
      allProjects = await response.json();
    } catch (e) {
      console.warn("Using fallback data.");
      allProjects = fallbackProjects; 
    }
    renderProjects(allProjects);
  }

  window.openProjectModal = function(id) {
    const project = allProjects.find(p => p.id === id);
    if (!project) return;
    const lang = document.documentElement.getAttribute('lang') || 'en';
    
    const modalImg = document.getElementById('modalImage');
    modalImg.className = `modal-image ${project.theme}`;
    modalImg.innerHTML = `<span class="project-image-label">${project.label}</span>`;

    document.getElementById('modalTitle').textContent = (translations[lang] && translations[lang][project.titleKey]) || project.titleKey;
    document.getElementById('modalDesc').textContent = (translations[lang] && translations[lang][project.descKey]) || project.descKey;
    document.getElementById('modalTag').textContent = (translations[lang] && translations[lang][project.tagKey]) || project.tagKey;
    document.getElementById('modalLink').href = project.url;
    document.getElementById('projectModal').classList.add('active');
  };

  function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterValue = btn.getAttribute('data-filter');
        const cards = document.querySelectorAll('.project-card');
        cards.forEach(card => {
          if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
            card.style.display = 'block';
            gsap.fromTo(card, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.4 });
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  function initModal() {
    const modal = document.getElementById('projectModal');
    const closeBtn = document.getElementById('closeModal');
    if (modal && closeBtn) {
      closeBtn.addEventListener('click', () => modal.classList.remove('active'));
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });
    }
  }

  /* ============================================
     BENTO GRID — Spotlight + Tilt + Counter
     ============================================ */
  function initBento() {
    const grid = document.getElementById('bentoGrid');
    const counter = document.getElementById('bentoCounter');
    if (!grid) return;
    if (PREFERS_REDUCED) return;

    // 1) Spotlight follows pointer
    grid.addEventListener('pointermove', (e) => {
      const rect = grid.getBoundingClientRect();
      grid.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
      grid.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });

    // 2) Subtle 3D tilt on desktop only
    if (!IS_MOBILE) {
      grid.addEventListener('pointermove', (e) => {
        const rect = grid.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rotX = ((y - cy) / cy) * -3.5;
        const rotY = ((x - cx) / cx) * 3.5;
        grid.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      });
      grid.addEventListener('pointerleave', () => {
        grid.style.transform = 'rotateX(0deg) rotateY(0deg)';
      });
    }

    // 3) Counter animation (17+)
    if (counter) {
      const target = 17;
      let started = false;
      const run = () => {
        if (started) return;
        started = true;
        const duration = 1400;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          counter.textContent = Math.round(target * eased) + '+';
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };

      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) { run(); io.disconnect(); }
          });
        }, { threshold: 0.4 });
        io.observe(counter);
      } else {
        run();
      }
    }
  }

  function init() {
    loadProjects();
    initFilters();
    initModal();
    initBento();

    if (!PREFERS_REDUCED) {
      gsap.from('.hero-text-side > *', { y: 30, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out' });
      gsap.from('.bento-grid', { y: 30, opacity: 0, duration: 1, ease: 'power3.out', delay: 0.3, clearProps: 'transform' });
    }

    window.addEventListener('languageChanged', () => {
      setTimeout(() => { renderProjects(allProjects); ScrollTrigger.refresh(); }, 100);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();