(function () {
  const PROJECT_DETAILS = {
    gastronomica: {
      meta: 'Aplicación completa · Móvil + API',
      title: 'Sistema de gestión gastronómica integral',
      objetivo:
        'Aplicación completa —con frontend móvil y backend API separados— para gestionar pedidos, generar e imprimir comandas y controlar un flujo de aprobación según el rol y los permisos de cada usuario.',
      problema:
        'En la operación diaria de un restaurante, la toma de pedidos manual provoca errores, las comandas se pierden o llegan desordenadas a cocina, y las acciones sensibles se ejecutan sin control de acceso.',
      tech: [
        'React Native (Expo)',
        'Expo Router',
        'TypeScript',
        'Python',
        'Django REST Framework',
        'JWT (SimpleJWT)',
        'CORS',
        'API REST'
      ],
      funcionalidades: [
        'Registro y gestión de pedidos',
        'Generación e impresión de comandas',
        'Autenticación con JWT',
        'Roles y permisos por usuario',
        'Flujo de aprobación por nivel de rol',
        'API REST desacoplada del cliente',
        'Arquitectura modular (services, hooks, componentes)',
        'Validaciones y manejo de estados'
      ],
      retos: [
        'Aplicar permisos por rol de forma coherente entre cliente y servidor',
        'Diseñar una API desacoplada consumible desde la app móvil',
        'Organizar el frontend en capas reutilizables',
        'Mantener sincronizado el estado de pedidos entre vistas'
      ],
      resultado:
        'Una operación más organizada: menos errores en la toma de pedidos, comandas claras para cocina y control real sobre quién puede aprobar o ejecutar cada acción.',
      links: [
        {
          label: 'Ver frontend',
          href: 'https://github.com/XavierL2305/Rest-React-Native-Front'
        },
        {
          label: 'Ver backend',
          href: 'https://github.com/XavierL2305/Restaurante_backend'
        }
      ]
    },
    polidoc: {
      meta: 'Plataforma documental · Normativa ISO',
      title: 'PoliDoc — Gestión documental bajo normas ISO',
      objetivo:
        'Sistema de gestión documental para una institución de salud alineado a ISO 9001, ISO 27001 e ISO 15489: control de versiones, aprobaciones, vigencia, clasificación de seguridad, descargas trazables y auditoría inmutable.',
      problema:
        'Las organizaciones guardan documentos sin control de versiones ni trazabilidad: no se sabe quién descargó qué, qué versión está vigente ni si los procesos cumplen las normas de calidad y seguridad de la información.',
      tech: [
        'Django 6',
        'Django REST Framework',
        'LDAP / Active Directory',
        'PostgreSQL / SQLite',
        'MongoDB (auditoría)',
        'Celery + RabbitMQ + Redis',
        'LibreOffice headless (PDF)',
        'IA Google Gemini',
        'Docker / Docker Compose',
        'Tests automatizados'
      ],
      funcionalidades: [
        'Control de versiones y vigencia documental',
        'Flujos de aprobación de documentos',
        'Clasificación de seguridad de la información',
        'Descargas trazables',
        'Auditoría inmutable con cadena de hashes HMAC-SHA256',
        'Conversión asíncrona a PDF con Celery',
        'Autenticación LDAP + backend local',
        'Resúmenes de documentos con IA',
        'Despliegue con Docker Compose'
      ],
      retos: [
        'Auditoría inmutable con circuit breaker y buffer ante fallos de MongoDB',
        'Procesamiento asíncrono de PDFs sin bloquear la interfaz',
        'Seguridad: claves HMAC, permisos por rol y Active Directory',
        'Puesta en marcha reproducible con Docker Compose'
      ],
      resultado:
        'Trazabilidad completa de la documentación —quién creó, aprobó o descargó cada versión— y un sistema preparado para auditorías, desplegable de forma repetible.',
      links: [
        {
          label: 'Ver repositorio',
          href: 'https://github.com/XavierL2305/Proyecto-PoliDoc'
        }
      ]
    },
    tiii: {
      meta: 'Aplicación web · Django',
      title: 'Proyecto-TIII — Sistema web de gestión de proveedores',
      objetivo:
        'Plataforma web con autenticación de usuarios (login y registro) y un módulo completo de administración de proveedores, con manual de instalación incluido.',
      problema:
        'El registro y seguimiento de proveedores se manejaba de forma desordenada y sin control de acceso: no había un punto único y confiable para consultar o modificar la información operativa.',
      tech: ['Python', 'Django 3.2', 'HTML / CSS / JavaScript', 'MySQL / SQLite', 'ORM de Django'],
      funcionalidades: [
        'Login y registro de usuarios',
        'Gestión de proveedores (alta, edición, consulta)',
        'Panel de inicio autenticado',
        'Persistencia con ORM y migraciones',
        'Manual de instalación paso a paso'
      ],
      retos: [
        'Modelar la información de proveedores y usuarios',
        'Implementar autenticación y sesiones seguras',
        'Documentar la instalación para que cualquiera lo levante'
      ],
      resultado:
        'Un sistema web funcional para administrar proveedores con accesos controlados y una puesta en marcha documentada.',
      links: [
        {
          label: 'Ver repositorio',
          href: 'https://github.com/XavierL2305/Proyecto-TIII'
        }
      ]
    },
    acreditable: {
      meta: 'Frontend · React',
      title: 'Colección de aplicaciones React',
      objetivo:
        'Repositorio con cuatro aplicaciones en React que consolidan fundamentos de interfaces modernas: componentes reutilizables, navegación entre vistas y manejo de formularios con estado.',
      problema:
        'Demostrar buenas estructuras de frontend: separar la UI en componentes reutilizables, navegar entre vistas y manejar el estado de formularios sin lógica dispersa por la interfaz.',
      tech: ['React', 'JavaScript', 'Componentes funcionales', 'Estado de formularios'],
      funcionalidades: [
        'Cuatro apps: MiPrimeraApp, BasicaApp, OtraApp y NavCuestionario',
        'Componentes reutilizables',
        'Navegación entre vistas',
        'Formulario de cuestionario con estado'
      ],
      retos: [
        'Mantener componentes pequeños y reutilizables',
        'Organizar la navegación entre vistas',
        'Manejar el estado de un cuestionario de forma predecible'
      ],
      resultado:
        'Una base sólida de frontend React: componentes claros, navegación definida y estado bajo control, lista para escalar a aplicaciones mayores.',
      links: [
        {
          label: 'Ver repositorio',
          href: 'https://github.com/XavierL2305/Acreditable-4-React'
        }
      ]
    }
  };

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const THEME_KEY = 'color-scheme';

  function initTheme() {
    const toggle = document.getElementById('theme-toggle');
    const meta = document.querySelector('meta[name="color-scheme"]');
    const systemScheme = window.matchMedia('(prefers-color-scheme: dark)');

    function readStored() {
      try {
        const value = localStorage.getItem(THEME_KEY);
        return value === 'light' || value === 'dark' ? value : null;
      } catch (error) {
        return null;
      }
    }

    function apply(stored) {
      const system = systemScheme.matches ? 'dark' : 'light';
      const active = stored || system;
      if (meta) meta.content = stored || 'light dark';
      document.documentElement.setAttribute('data-theme', active);
      if (toggle) {
        toggle.setAttribute('aria-pressed', active === 'dark' ? 'true' : 'false');
      }
    }

    if (toggle) {
      toggle.addEventListener('click', () => {
        const stored = readStored();
        const system = systemScheme.matches ? 'dark' : 'light';
        const current = stored || system;
        const target = current === 'dark' ? 'light' : 'dark';
        const nextStored = target === system ? null : target;

        try {
          if (nextStored) {
            localStorage.setItem(THEME_KEY, nextStored);
          } else {
            localStorage.removeItem(THEME_KEY);
          }
          localStorage.removeItem('theme');
        } catch (error) {
          /* ignore storage failures */
        }

        apply(nextStored);
      });
    }

    const onSchemeChange = () => {
      if (!readStored()) {
        apply(null);
      }
    };

    if (typeof systemScheme.addEventListener === 'function') {
      systemScheme.addEventListener('change', onSchemeChange);
    } else if (typeof systemScheme.addListener === 'function') {
      systemScheme.addListener(onSchemeChange);
    }

    window.addEventListener('storage', (event) => {
      if (event.key === THEME_KEY || event.key === null) {
        apply(readStored());
      }
    });

    apply(readStored());
  }

  function initHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function initScrollProgress() {
    const progress = document.getElementById('scroll-progress');
    if (!progress) return;
    if (CSS.supports('animation-timeline', 'scroll()') || reduceMotion.matches) return;

    let ticking = false;
    function update() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progress.style.transform = `scaleX(${ratio.toFixed(4)})`;
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', update);
    update();
  }

  function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const nav = document.getElementById('primary-nav');
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menú de navegación');
    }

    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute(
        'aria-label',
        open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
      );
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) close();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') close();
    });

    document.addEventListener('click', (event) => {
      const header = document.getElementById('site-header');
      if (header && !header.contains(event.target)) close();
    });
  }

  function initScrollSpy() {
    const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
    const sections = links
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => {
            const isActive = link.getAttribute('href') === `#${entry.target.id}`;
            link.classList.toggle('active', isActive);
            if (isActive) {
              link.setAttribute('aria-current', 'true');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  function initReveal() {
    const items = document.querySelectorAll('[data-reveal]');
    if (!items.length) return;

    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    items.forEach((item) => observer.observe(item));
  }

  function initFilters() {
    const chips = [...document.querySelectorAll('.filter-chip')];
    const cards = [...document.querySelectorAll('.card[data-tags]')];
    const empty = document.getElementById('filter-empty');
    if (!chips.length || !cards.length) return;

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const filter = chip.dataset.filter || 'all';

        chips.forEach((other) => {
          const active = other === chip;
          other.classList.toggle('active', active);
          other.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        let visible = 0;
        cards.forEach((card) => {
          const tags = (card.dataset.tags || '').split(/\s+/);
          const show = filter === 'all' || tags.includes(filter);
          card.classList.toggle('is-hidden', !show);
          if (show) {
            visible += 1;
            card.classList.remove('pop');
            void card.offsetWidth;
            card.classList.add('pop');
          }
        });

        if (empty) empty.hidden = visible !== 0;
      });
    });
  }

  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
      return false;
    }
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
  }

  async function closeTopLayer(element) {
    if (!element.open) return;
    if (!supportsTopLayerExit()) {
      element.setAttribute('data-closing', '');
      const animations = element.getAnimations({ subtree: true });
      if (animations.length > 0) {
        await Promise.race([
          Promise.allSettled(animations.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 2000))
        ]);
      }
      if (!element.hasAttribute('data-closing')) return;
      element.removeAttribute('data-closing');
    }
    element.close();
  }

  function initDialog() {
    const dialog = document.getElementById('project-dialog');
    const content = document.getElementById('dialog-content');
    const closeBtn = document.getElementById('dialog-close');
    if (!dialog || !content || !closeBtn) return;

    let opener = null;

    function openDialog() {
      dialog.removeAttribute('data-closing');
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    }

    function render(project) {
      const chips = project.tech.map((item) => `<li class="chip">${item}</li>`).join('');
      const funcionalidades = project.funcionalidades
        .map((item) => `<li>${item}</li>`)
        .join('');
      const retos = project.retos.map((item) => `<li>${item}</li>`).join('');
      const links = project.links
        .map(
          (link) =>
            `<a class="btn btn-primary" href="${link.href}" target="_blank" rel="noopener noreferrer">${link.label}</a>`
        )
        .join('');

      content.innerHTML = `
        <h2 class="detail-title" id="dialog-title">${project.title}</h2>
        <span class="detail-meta">${project.meta}</span>
        <div class="detail-cols">
          <div class="detail-block">
            <h3>Problema que resuelve</h3>
            <p>${project.problema}</p>
          </div>
          <div class="detail-block">
            <h3>Objetivo</h3>
            <p>${project.objetivo}</p>
          </div>
        </div>
        <div class="detail-section">
          <h3>Tecnologías</h3>
          <ul class="chip-list">${chips}</ul>
        </div>
        <div class="detail-section">
          <h3>Funcionalidades principales</h3>
          <ul class="detail-list">${funcionalidades}</ul>
        </div>
        <div class="detail-section">
          <h3>Retos y aprendizajes</h3>
          <ul class="detail-list">${retos}</ul>
        </div>
        <div class="detail-result"><strong>Resultado:</strong> ${project.resultado}</div>
        <div class="detail-links">${links}</div>
      `;
    }

    document.querySelectorAll('[data-open-project]').forEach((button) => {
      button.addEventListener('click', () => {
        const project = PROJECT_DETAILS[button.dataset.openProject];
        if (!project) return;
        opener = button;
        render(project);
        openDialog();
        closeBtn.focus();
      });
    });

    closeBtn.addEventListener('click', () => closeTopLayer(dialog));

    dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      closeTopLayer(dialog);
    });

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dialog.addEventListener('click', (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const isDialogContent =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (isDialogContent) return;
        closeTopLayer(dialog);
      });
    }

    dialog.addEventListener('close', () => {
      if (opener) opener.focus();
    });
  }

  function initTimeline() {
    const timeline = document.getElementById('timeline');
    const progress = document.getElementById('timeline-progress');
    if (!timeline || !progress) return;

    let ticking = false;

    function update() {
      const rect = timeline.getBoundingClientRect();
      const anchor = window.innerHeight * 0.62;
      const ratio = rect.height > 0 ? (anchor - rect.top) / rect.height : 0;
      const clamped = Math.min(1, Math.max(0, ratio));
      progress.style.transform = `scaleY(${clamped.toFixed(4)})`;
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  function initYear() {
    const year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function initCopyEmail() {
    const button = document.getElementById('copy-email');
    const feedback = document.getElementById('copy-feedback');
    if (!button) return;

    const email = button.dataset.email || '';
    let timerId = null;

    function showFeedback(message) {
      if (!feedback) return;
      if (timerId) clearTimeout(timerId);
      feedback.textContent = message;
      timerId = setTimeout(() => {
        feedback.textContent = '';
        timerId = null;
      }, 2500);
    }

    button.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const area = document.createElement('textarea');
          area.value = email;
          area.style.position = 'fixed';
          area.style.opacity = '0';
          document.body.appendChild(area);
          area.select();
          const copied = document.execCommand('copy');
          area.remove();
          if (!copied) throw new Error('copy command failed');
        }
        showFeedback('Correo copiado al portapapeles.');
      } catch (error) {
        showFeedback(`No se pudo copiar: ${email}`);
      }
    });
  }

  initTheme();
  initHeader();
  initScrollProgress();
  initMobileNav();
  initScrollSpy();
  initReveal();
  initFilters();
  initDialog();
  initTimeline();
  initYear();
  initCopyEmail();
})();
