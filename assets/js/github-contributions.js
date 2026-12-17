(() => {
  const section = document.querySelector('#github-contributions');
  const total = section.querySelector('#github-contribution-total');
  const calendar = section.querySelector('#github-calendar');
  const scroll = section.querySelector('#github-calendar-scroll');
  const grid = section.querySelector('#github-calendar-grid');
  const detail = section.querySelector('#github-contribution-day');
  const hint = section.querySelector('.github-contributions__scroll-hint');
  const endpoint = 'https://github-contributions-api.jogruber.de/v4/webdeveloperjek?y=last';
  const monthFormat = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });
  const dateFormat = new Intl.DateTimeFormat('en', { dateStyle: 'long', timeZone: 'UTC' });
  const dayMs = 24 * 60 * 60 * 1000;

  function contributionCount(count) {
    return `${count.toLocaleString('en')} contribution${count === 1 ? '' : 's'}`;
  }

  function addLabel(text, column, row) {
    const label = document.createElement('span');
    label.textContent = text;
    label.setAttribute('aria-hidden', 'true');
    label.style.gridColumn = column;
    label.style.gridRow = row;
    grid.append(label);
  }

  function renderCalendar(days) {
    const first = days[0].date.valueOf();
    const start = first - days[0].date.getUTCDay() * dayMs;
    const weeks = Math.floor((days.at(-1).date - start) / (7 * dayMs)) + 1;
    grid.style.setProperty('--weeks', weeks);
    addLabel('Mon', 1, 3);
    addLabel('Wed', 1, 5);
    addLabel('Fri', 1, 7);

    const cells = new Map();
    let selected;
    function select(cell) {
      if (selected) {
        selected.tabIndex = -1;
        selected.setAttribute('aria-pressed', 'false');
      }
      selected = cell;
      selected.tabIndex = 0;
      selected.setAttribute('aria-pressed', 'true');
      detail.textContent = selected.getAttribute('aria-label');
    }

    for (const { date, count, level } of days) {
      const offset = Math.round((date - start) / dayMs);
      const column = Math.floor(offset / 7) + 2;
      if (date.getUTCDate() === 1) addLabel(monthFormat.format(date), column, 1);

      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = 'github-contributions__day';
      cell.dataset.level = level;
      cell.dataset.offset = offset;
      cell.style.gridColumn = column;
      cell.style.gridRow = date.getUTCDay() + 2;
      cell.tabIndex = -1;
      cell.title = `${dateFormat.format(date)} · ${contributionCount(count)}`;
      cell.setAttribute('aria-label', cell.title);
      cell.setAttribute('aria-pressed', 'false');
      grid.append(cell);
      cells.set(offset, cell);
    }

    grid.addEventListener('click', event => {
      if (event.target.matches('.github-contributions__day')) select(event.target);
    });
    const directions = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
    grid.addEventListener('keydown', event => {
      if (!event.target.matches('.github-contributions__day') || !Object.hasOwn(directions, event.key)) return;
      event.preventDefault();
      const cell = cells.get(Number(event.target.dataset.offset) + directions[event.key]);
      if (!cell) return;
      select(cell);
      cell.focus();
    });

    select(cells.get(Math.round((days.at(-1).date - start) / dayMs)));
    calendar.hidden = false;
    scroll.scrollLeft = scroll.scrollWidth;
    function updateHint() {
      hint.hidden = scroll.scrollWidth <= scroll.clientWidth;
    }
    updateHint();
    if ('ResizeObserver' in window) new ResizeObserver(updateHint).observe(scroll);
  }

  async function loadCalendar() {
    total.textContent = 'Loading contributions…';
    try {
      const response = await fetch(endpoint, { signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error('Contribution service unavailable');
      const { contributions } = await response.json();
      const days = contributions
        .filter(day => /^\d{4}-\d{2}-\d{2}$/.test(day.date) &&
          Number.isInteger(day.count) && day.count >= 0 &&
          Number.isInteger(day.level) && day.level >= 0 && day.level <= 4)
        .map(day => ({ ...day, date: new Date(`${day.date}T00:00:00Z`) }))
        .filter(day => Number.isFinite(day.date.valueOf()))
        .sort((a, b) => a.date - b.date);
      if (!days.length) throw new Error('No contribution data returned');

      renderCalendar(days);
      const count = days.reduce((sum, day) => sum + day.count, 0);
      total.textContent = `${contributionCount(count)} in the past year`;
    } catch {
      total.textContent = 'The calendar is temporarily unavailable. See my contributions on GitHub.';
    }
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      loadCalendar();
    }, { rootMargin: '320px' });
    observer.observe(section);
  } else {
    loadCalendar();
  }
})();
