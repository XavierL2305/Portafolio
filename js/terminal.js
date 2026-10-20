(function () {
  const screen = document.getElementById('terminal-screen');
  const form = document.getElementById('terminal-form');
  const input = document.getElementById('terminal-input');
  if (!screen || !form || !input) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const history = [];
  let historyIndex = -1;
  let busy = false;

  const URL_REGEX = /(https?:\/\/[^\s]+|[\w.+-]+@[\w-]+\.[\w.-]+)/g;

  function appendRichText(target, text) {
    let lastIndex = 0;
    for (const match of text.matchAll(URL_REGEX)) {
      const start = match.index;
      if (start > lastIndex) {
        target.appendChild(document.createTextNode(text.slice(lastIndex, start)));
      }
      const raw = match[0];
      const value = raw.replace(/[.,;:!?)\]]+$/, '');
      const link = document.createElement('a');
      link.textContent = value;
      link.href = value.includes('@') && !value.startsWith('http') ? `mailto:${value}` : value;
      if (value.startsWith('http')) {
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
      }
      link.style.color = '#58a6ff';
      link.style.textDecoration = 'underline';
      target.appendChild(link);
      lastIndex = start + value.length;
    }
    if (lastIndex < text.length) {
      target.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
  }

  function addLine(text, className) {
    const line = document.createElement('div');
    if (className) line.className = className;
    appendRichText(line, text);
    screen.appendChild(line);
    screen.scrollTop = screen.scrollHeight;
    return line;
  }

  function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function printBlock(lines) {
    const delay = reduceMotion.matches ? 0 : 35;
    for (const line of lines) {
      if (line === '') {
        addLine(' ');
      } else if (Array.isArray(line)) {
        addLine(line[0], line[1]);
      } else {
        addLine(line);
      }
      if (delay) await sleep(delay);
    }
  }

  const commands = {
    help: {
      aliases: ['help', 'ayuda', 'h', '?'],
      run() {
        return printBlock([
          ['Comandos disponibles', 'line-accent'],
          '  help / ayuda      Muestra esta ayuda',
          '  sobre             Quién soy y qué hago',
          '  skills            Tecnologías que manejo',
          '  proyectos         Lista de proyectos con enlaces',
          '  github            Estadísticas de GitHub',
          '  contacto          Cómo comunicarte conmigo',
          '  clear / limpiar   Limpia la pantalla',
          '',
          ['Tip: usa ↑ y ↓ para navegar el historial.', 'line-dim']
        ]);
      }
    },
    sobre: {
      aliases: ['sobre', 'about', 'quien'],
      run() {
        return printBlock([
          ['Xavier Leandro Lara Hurtado — Ing. en Informática', 'line-accent'],
          'Construyo soluciones completas: APIs y sistemas de gestión',
          'en Python/Django, y aplicaciones móviles en React Native.',
          'Me interesa el software con sentido de negocio: control de',
          'permisos, trazabilidad, cumplimiento normativo y procesos',
          'que funcionan en la vida real.'
        ]);
      }
    },
    skills: {
      aliases: ['skills', 'stack', 'tecnologias', 'tech'],
      run() {
        return printBlock([
          ['Stack tecnológico', 'line-accent'],
          '  Backend    Python · Django · DRF · JWT · API REST',
          '  Frontend   React · React Native · Expo · TypeScript',
          '  Datos      PostgreSQL · MySQL · SQLite · MongoDB · Redis',
          '  DevOps     Docker · Celery · LDAP · Git · Testing'
        ]);
      }
    },
    proyectos: {
      aliases: ['proyectos', 'projects', 'proy'],
      run() {
        const lines = [
          ['Proyectos destacados', 'line-accent'],
          '',
          ['1. Sistema de gestión gastronómica integral', 'line-ok'],
          '   Pedidos, comandas y aprobaciones por rol.',
          '   Frontend: https://github.com/XavierL2305/Rest-React-Native-Front',
          '   Backend:  https://github.com/XavierL2305/Restaurante_backend',
          '',
          ['2. PoliDoc — Gestión documental bajo ISO', 'line-ok'],
          '   ISO 9001 / 27001 / 15489 con auditoría inmutable.',
          '   https://github.com/XavierL2305/Proyecto-PoliDoc',
          '',
          ['3. Proyecto-TIII — Gestión de proveedores', 'line-ok'],
          '   Web Django con autenticación y módulo de proveedores.',
          '   https://github.com/XavierL2305/Proyecto-TIII',
          '',
          ['4. Colección de aplicaciones React', 'line-ok'],
          '   Cuatro apps con componentes y navegación.',
          '   https://github.com/XavierL2305/Acreditable-4-React'
        ];
        return printBlock(lines);
      }
    },
    github: {
      aliases: ['github', 'gh', 'stats'],
      run() {
        const summary = window.__githubSummary;
        if (!summary) {
          return printBlock([
            ['Las estadísticas siguen cargando (o la API no respondió).', 'line-dim'],
            'Revisa la sección «Actividad en GitHub» más arriba:',
            'https://github.com/XavierL2305'
          ]);
        }
        const lines = [
          ['Actividad en GitHub', 'line-accent'],
          `  Repositorios públicos: ${summary.repos}`,
          `  Seguidores:            ${summary.followers}`
        ];
        if (summary.languages.length) {
          lines.push(`  Lenguajes:             ${summary.languages.slice(0, 5).join(' · ')}`);
        }
        lines.push(summary.url);
        return printBlock(lines);
      }
    },
    contacto: {
      aliases: ['contacto', 'contact', 'mail'],
      run() {
        return printBlock([
          ['Contacto', 'line-accent'],
          '  Correo  xavilahur@gmail.com',
          '  GitHub  https://github.com/XavierL2305',
          '',
          ['También tienes un botón «Copiar correo» en la sección Contacto.', 'line-dim']
        ]);
      }
    },
    whoami: {
      aliases: ['whoami'],
      run() {
        return printBlock([
          ['visitante — gracias por pasar por mi portafolio.', 'line-ok'],
          'Escribe `proyectos` para ver en qué he trabajado.'
        ]);
      }
    },
    clear: {
      aliases: ['clear', 'limpiar', 'cls'],
      run() {
        screen.textContent = '';
        return Promise.resolve();
      }
    }
  };

  function findCommand(name) {
    const normalized = name.toLowerCase();
    for (const key of Object.keys(commands)) {
      if (commands[key].aliases.includes(normalized)) return commands[key];
    }
    return null;
  }

  async function runCommand(raw) {
    const trimmed = raw.trim();
    if (!trimmed || busy) return;
    busy = true;

    const echo = document.createElement('div');
    echo.className = 'line-cmd';
    const prompt = document.createElement('span');
    prompt.className = 'prompt';
    prompt.textContent = 'xavier@portfolio:~$ ';
    echo.appendChild(prompt);
    echo.appendChild(document.createTextNode(trimmed));
    screen.appendChild(echo);
    screen.scrollTop = screen.scrollHeight;

    history.push(trimmed);
    historyIndex = history.length;

    const [name] = trimmed.split(/\s+/);
    const command = findCommand(name);

    input.disabled = true;
    try {
      if (command) {
        await command.run();
      } else {
        await printBlock([
          [`Comando no encontrado: ${name}`, 'line-err'],
          ['Escribe `help` para ver los comandos disponibles.', 'line-dim']
        ]);
      }
    } finally {
      input.disabled = false;
      busy = false;
      input.focus({ preventScroll: true });
    }
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = input.value;
    input.value = '';
    runCommand(value);
  });

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (historyIndex > 0) {
        historyIndex -= 1;
        input.value = history[historyIndex] || '';
      }
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex < history.length - 1) {
        historyIndex += 1;
        input.value = history[historyIndex] || '';
      } else {
        historyIndex = history.length;
        input.value = '';
      }
    }
  });

  screen.addEventListener('click', () => {
    const selection = window.getSelection();
    if (selection && String(selection).length > 0) return;
    input.focus({ preventScroll: true });
  });

  document.querySelectorAll('.cmd-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      runCommand(chip.dataset.cmd || '');
    });
  });

  const banner = [
    ['Bienvenido a la consola de Xavier Leandro Lara Hurtado.', 'line-ok'],
    ['Escribe `help` para ver los comandos disponibles.', 'line-dim']
  ];
  printBlock(banner);
})();
