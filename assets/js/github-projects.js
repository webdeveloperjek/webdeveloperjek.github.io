(() => {
  const section = document.querySelector('#github-projects');
  const list = section.querySelector('#github-repos');
  const fallback = section.querySelector('#github-fallback');
  const template = section.querySelector('#github-repo-template');
  const account = 'webdeveloperjek';
  const dateFormat = new Intl.DateTimeFormat('en', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC'
  });

  async function loadRepositories() {
    try {
      const response = await fetch(
        `https://api.github.com/users/${account}/repos?sort=pushed&direction=desc&per_page=30`,
        { signal: AbortSignal.timeout(6000) }
      );
      if (!response.ok) return;

      const data = await response.json();
      if (!Array.isArray(data)) return;
      const repos = data.filter(repo =>
        !repo.fork && !repo.archived && repo.name && Number.isFinite(Date.parse(repo.pushed_at))
      ).slice(0, 3);
      if (!repos.length) return;

      const cards = document.createDocumentFragment();
      for (const repo of repos) {
        const card = template.content.cloneNode(true);
        card.querySelector('a').href = `https://github.com/${account}/${encodeURIComponent(repo.name)}`;
        card.querySelector('.github-repo__name').textContent = repo.name;
        const description = card.querySelector('.github-repo__description');
        description.textContent = repo.description || '';
        description.hidden = !repo.description;
        const language = card.querySelector('.github-repo__language');
        language.textContent = repo.language || '';
        language.hidden = !repo.language;
        const date = card.querySelector('time');
        date.dateTime = repo.pushed_at;
        date.textContent = dateFormat.format(new Date(repo.pushed_at));
        cards.append(card);
      }

      list.replaceChildren(cards);
      list.hidden = false;
      if (fallback.contains(document.activeElement)) {
        fallback.addEventListener('focusout', () => { fallback.hidden = true; }, { once: true });
      } else {
        fallback.hidden = true;
      }
    } catch {
      // The portfolio source and GitHub profile links remain available.
    }
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      loadRepositories();
    }, { rootMargin: '320px' });
    observer.observe(section);
  } else {
    loadRepositories();
  }
})();
