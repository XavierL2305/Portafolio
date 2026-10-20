(function () {
  const container = document.getElementById('gh-stats');
  if (!container) return;

  const USERNAME = 'XavierL2305';
  const CACHE_KEY = 'gh_stats_cache_v1';
  const CACHE_TTL = 60 * 60 * 1000;
  const API = 'https://api.github.com';

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function statCard(value, label) {
    const card = el('div', 'gh-card');
    card.appendChild(el('p', 'gh-value', String(value)));
    card.appendChild(el('p', 'gh-label', label));
    return card;
  }

  function buildSummary(user, repos) {
    const langs = new Map();
    for (const repo of repos) {
      if (repo.language) {
        langs.set(repo.language, (langs.get(repo.language) || 0) + 1);
      }
    }

    const languages = [...langs.entries()].sort((a, b) => b[1] - a[1]);
    const recent = [...repos]
      .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
      .slice(0, 5);

    return {
      user: {
        login: user.login,
        html_url: user.html_url,
        public_repos: user.public_repos,
        followers: user.followers,
        avatar_url: user.avatar_url
      },
      languages,
      recent: recent.map((repo) => ({
        name: repo.name,
        html_url: repo.html_url,
        language: repo.language,
        updated_at: repo.updated_at
      }))
    };
  }

  function render(summary) {
    container.textContent = '';
    container.setAttribute('aria-busy', 'false');

    container.appendChild(statCard(summary.user.public_repos, 'Repositorios públicos'));
    container.appendChild(statCard(summary.user.followers, 'Seguidores'));
    container.appendChild(statCard(summary.languages.length, 'Lenguajes en uso'));

    if (summary.languages.length > 0) {
      const langsCard = el('div', 'gh-card gh-wide');
      langsCard.appendChild(el('h3', null, 'Distribución de lenguajes'));

      const totalWithLang = summary.languages.reduce((acc, [, count]) => acc + count, 0);
      const maxCount = summary.languages[0][1];

      summary.languages.slice(0, 6).forEach(([name, count]) => {
        const share = count / totalWithLang;
        const row = el('div', 'lang-row');
        row.appendChild(el('span', 'lang-name', name));

        const bar = el('span', 'lang-bar');
        const fill = el('span', 'lang-fill');
        bar.appendChild(fill);
        row.appendChild(bar);

        row.appendChild(el('span', 'lang-pct', `${Math.round(share * 100)}%`));
        langsCard.appendChild(row);

        requestAnimationFrame(() => {
          fill.style.width = `${Math.round((count / maxCount) * 100)}%`;
        });
      });

      container.appendChild(langsCard);
    }

    if (summary.recent.length > 0) {
      const reposCard = el('div', 'gh-card gh-wide');
      reposCard.appendChild(el('h3', null, 'Repositorios actualizados recientemente'));

      const dateFormat = new Intl.DateTimeFormat('es', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      });

      summary.recent.forEach((repo) => {
        const row = el('div', 'gh-repo');
        const link = el('a', 'gh-repo-name', repo.name);
        link.href = repo.html_url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        row.appendChild(link);

        const meta = repo.language
          ? `${repo.language} · actualizado ${dateFormat.format(new Date(repo.updated_at))}`
          : `actualizado ${dateFormat.format(new Date(repo.updated_at))}`;
        row.appendChild(el('span', 'gh-repo-meta', meta));
        reposCard.appendChild(row);
      });

      container.appendChild(reposCard);
    }

    window.__githubSummary = {
      repos: summary.user.public_repos,
      followers: summary.user.followers,
      languages: summary.languages.map(([name]) => name),
      url: summary.user.html_url
    };
  }

  function renderError() {
    container.textContent = '';
    container.setAttribute('aria-busy', 'false');
    const message = el('p', 'gh-error');
    message.textContent =
      'No se pudieron cargar las estadísticas de GitHub ' +
      '(sin conexión o límite de la API alcanzado). Míralas directamente en ';
    const link = el('a', null, `github.com/${USERNAME}`);
    link.href = `https://github.com/${USERNAME}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    message.appendChild(link);
    message.appendChild(document.createTextNode('.'));
    container.appendChild(message);
  }

  function isValid(data) {
    return Boolean(
      data &&
      typeof data === 'object' &&
      data.user &&
      typeof data.user.public_repos === 'number' &&
      Array.isArray(data.languages) &&
      Array.isArray(data.recent)
    );
  }

  function readCache(allowExpired) {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const cached = JSON.parse(raw);
      if (!allowExpired && Date.now() - cached.ts > CACHE_TTL) return null;
      return isValid(cached.data) ? cached.data : null;
    } catch (error) {
      return null;
    }
  }

  function writeCache(data) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
    } catch (error) {
      return;
    }
  }

  async function fetchJson(url, controller) {
    const response = await fetch(url, {
      headers: { Accept: 'application/vnd.github+json' },
      signal: controller.signal
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }

  async function load() {
    const cached = readCache(false);
    if (cached) {
      try {
        render(cached);
        return;
      } catch (error) {
        try {
          localStorage.removeItem(CACHE_KEY);
        } catch (storageError) {
          renderError();
          return;
        }
      }
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 12000);

    try {
      const [user, repos] = await Promise.all([
        fetchJson(`${API}/users/${USERNAME}`, controller),
        fetchJson(`${API}/users/${USERNAME}/repos?per_page=100&sort=updated`, controller)
      ]);
      const summary = buildSummary(user, repos);
      if (!isValid(summary)) throw new Error('payload inválido');
      writeCache(summary);
      render(summary);
    } catch (error) {
      const stale = readCache(true);
      if (stale) {
        try {
          render(stale);
          return;
        } catch (renderError2) {
          renderError();
        }
      } else {
        renderError();
      }
    } finally {
      clearTimeout(timer);
    }
  }

  load().catch(() => renderError());
})();
