import './styles.css';
import './layout.css';
import './home-categories.css';
import { periodicTheme } from './themes/periodic/theme';
import type { QuizMode, Theme, ThemeCard } from './types';
import { QuizSession } from './quiz-session';
import type { Rating } from './quiz-session';
import { validateTheme } from './theme-validation';
import { groupThemes } from './theme-categories';

const themeModules = import.meta.glob<{ default: Theme }>('./themes/*/theme.ts', { eager: true });
const themes: Theme[] = Object.values(themeModules).map((module) => module.default);
for (const theme of themes) {
  const issues = validateTheme(theme);
  if (issues.length) console.warn(`Temaet ${theme.title} har innholdsavvik:`, issues);
}
const root = document.querySelector<HTMLDivElement>('#app')!;
if (!root) throw new Error('App root is missing');
const appUrl = 'https://evan-75.github.io/PinguPugging/';

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character] ?? character);
}

function showThemePicker(): void {
  document.onkeydown = null;
  document.onclick = null;
  root.innerHTML = `
    <main class="shell home-shell">
      <header class="home-heading">
        <h1><img class="home-logo" src="./brand/hovedlogo.png" alt="PinguPugging"></h1>
      </header>
      <section class="theme-index" aria-label="Temaer">
        <div class="category-grid">
        ${groupThemes(themes).map(category => `
          <section class="category-card" aria-labelledby="category-${category.id}">
            <h2 id="category-${category.id}"><img src="${escapeHtml(category.themes[0].image)}" alt="" aria-hidden="true">${category.label}</h2>
            <div class="category-topics">
              ${category.themes.map(theme => `
                <button class="category-topic" data-theme="${escapeHtml(theme.id)}" type="button">
                  <span>${escapeHtml(theme.title)}</span>
                </button>`).join('')}
            </div>
          </section>`).join('')}
        </div>
      </section>
      <footer class="home-footer">
        <div><small>Utviklet av Bjørn Evan</small>
          <a href="mailto:bjornevanpettersson@gmail.com?subject=Tilbakemelding%20og%20%C3%B8nske%20om%20tema">Tips Pingu om temaer, ris og ros!</a>
        </div>
        <button class="share-button" id="share-button" type="button">Del appen</button>
      </footer>
      <dialog class="share-dialog" id="share-dialog" aria-labelledby="share-title">
        <h2 id="share-title">Del PinguPugging</h2>
        <img class="share-qr" src="./share-qr.svg" alt="QR-kode til PinguPugging">
        <a href="${appUrl}">${appUrl}</a>
        <div class="share-actions"><button id="copy-link" type="button">Kopier lenke</button><button id="close-share" type="button">Lukk</button></div>
        <p id="share-status" role="status"></p>
      </dialog>
    </main>`;
  root.querySelectorAll<HTMLButtonElement>('[data-theme]').forEach((button) => {
    button.addEventListener('click', () => startQuiz(themes.find((theme) => theme.id === button.dataset.theme)!));
  });
  const shareDialog = root.querySelector<HTMLDialogElement>('#share-dialog')!;
  root.querySelector('#share-button')?.addEventListener('click', () => shareDialog.showModal());
  root.querySelector('#close-share')?.addEventListener('click', () => shareDialog.close());
  shareDialog.addEventListener('click', (event) => { if (event.target === shareDialog) shareDialog.close(); });
  root.querySelector('#copy-link')?.addEventListener('click', async () => {
    const status = root.querySelector('#share-status')!;
    try {
      await navigator.clipboard.writeText(appUrl);
      status.textContent = 'Lenken er kopiert.';
    } catch {
      status.textContent = 'Du kan kopiere adressen som vises over.';
    }
  });
}

function startQuiz(theme: Theme): void {
  let mode = theme.modes.find((item) => item.id === theme.defaultModeId) ?? theme.modes[0];
  let pool = [...theme.cards];
  let current: ThemeCard | undefined;
  let revealed = false;
  let ratingsEnabled = false;
  let panel: 'filter' | 'mode' | undefined;
  const selectedFilters = new Map<string, Set<string>>();
  const session = new QuizSession();
  const restart = () => {
    applyFilters();
    session.reset(pool, mode.order, ratingsEnabled);
    drawNext();
  };

  const applyFilters = () => {
    pool = theme.cards.filter((card) => (!mode.requiresField || card.values[mode.requiresField]) && [...selectedFilters.entries()].every(([field, values]) =>
      values.size === 0 || values.has(card.values[field] ?? '')
    ));
  };

  const closePanel = () => {
    panel = undefined;
    const container = root.querySelector<HTMLElement>('#settings-panel');
    if (container) container.hidden = true;
    root.querySelector('#filter-button')?.setAttribute('aria-expanded', 'false');
    root.querySelector('#mode-button')?.setAttribute('aria-expanded', 'false');
  };

  const drawNext = () => {
    current = session.next();
    revealed = false;
    render();
  };

  const render = () => {
    const card = current;
    root.innerHTML = `
      <main class="shell quiz-shell">
        <header class="quiz-header"><button class="heading-button" id="home-button" type="button" aria-label="PinguPugging, tilbake til temaer"><img class="heading-logo" src="./brand/overskrift.png" alt=""><span class="visually-hidden">PinguPugging</span><strong>${escapeHtml(theme.title)}</strong></button></header>
        <nav class="settings-row" aria-label="Quizvalg"><button class="setting-button" id="filter-button" type="button">Filter <span>›</span></button><button class="setting-button" id="mode-button" type="button">Quizvalg <span>›</span></button></nav>
        <section id="settings-panel" class="settings-panel" hidden></section>
        <section class="study-card" id="study-card" tabindex="0" role="button" aria-label="${revealed ? 'Neste spørsmål' : 'Vis svar'}" aria-live="polite">
          <div class="quiz-text ${quizTextSize(card, mode)}">
            <div class="prompt">${card ? mode.promptFields.map((field) => `<span>${escapeHtml(card.values[field] ?? '')}</span>`).join('<span class="prompt-plus">+</span>') : 'Ingen kort i dette utvalget'}</div>
            <div class="answer-block" aria-hidden="${!revealed}">${card ? `<h2>${mode.answerFields.map((field) => escapeHtml(card.values[field] ?? '')).join(' · ')}</h2>` : ''}</div>
          </div>
          ${renderIllustration(theme, card, revealed, mode)}
          ${ratingsEnabled ? `<div class="rating-row" aria-label="Vurder svaret"><button data-rating="easy" type="button" data-pending="${!revealed}">Kunne</button><button data-rating="unsure" type="button" data-pending="${!revealed}">Usikker</button><button data-rating="hard" type="button" data-pending="${!revealed}">Vanskelig</button></div>` : ''}
          <div class="answer-details">
            <div class="identity-slot" aria-hidden="${!revealed}">${card ? renderFasit(card, mode, theme) : ''}</div>
            <div class="learning-divider" aria-hidden="true"></div>
            ${revealed && card ? `<div class="learning"><div><ul>${pick(card.facts, 2).map((fact) => `<li>${escapeHtml(fact)}</li>`).join('')}</ul></div>${card.trivia.length ? `<div><p>${escapeHtml(pick(card.trivia, 1)[0] ?? '')}</p></div>` : ''}</div>` : ''}
          </div>
        </section>
      </main>`;

    root.querySelector('#home-button')?.addEventListener('click', showThemePicker);
    root.querySelector('.quiz-shell')?.addEventListener('click', (event) => {
      const target = event.target as HTMLElement;
      if (panel && !target.closest('.settings-panel, .settings-row')) {
        closePanel();
        return;
      }
      if (target.closest('button, input, label, .settings-panel, a')) return;
      if (!current) return;
      if (revealed) drawNext(); else { revealed = true; render(); }
    });
    document.onclick = (event) => {
      if (event.composedPath().includes(root) || !current) return;
      if (panel) { closePanel(); return; }
      if (revealed) drawNext(); else { revealed = true; render(); }
    };
    root.querySelector('#study-card')?.addEventListener('keydown', (event) => {
      if (event.target !== event.currentTarget || !['Enter', ' '].includes((event as KeyboardEvent).key) || !current) return;
      event.preventDefault();
      event.stopPropagation();
      if (revealed) drawNext(); else { revealed = true; render(); }
      root.querySelector<HTMLElement>('#study-card')?.focus();
    });
    root.querySelectorAll<HTMLButtonElement>('[data-rating]').forEach((button) => button.addEventListener('click', () => {
      if (!revealed) {
        if (current) { revealed = true; render(); }
        return;
      }
      if (current) session.rate(current, button.dataset.rating as Rating);
      drawNext();
    }));
    root.querySelector('#filter-button')?.addEventListener('click', () => openSettings('filter'));
    root.querySelector('#mode-button')?.addEventListener('click', () => openSettings('mode'));
    if (panel) openSettings(panel, true);
    document.onkeydown = (event) => {
      if (event.code !== 'Space' || !current || panel) return;
      const target = event.target as HTMLElement;
      if (target.closest('button, input, textarea, select')) return;
      event.preventDefault();
      if (revealed) drawNext(); else { revealed = true; render(); }
    };
  };

  const openSettings = (kind: 'filter' | 'mode', restore = false) => {
    const container = root.querySelector<HTMLElement>('#settings-panel')!;
    if (!restore && panel === kind) { panel = undefined; container.hidden = true; return; }
    panel = kind;
    container.hidden = false;
    container.dataset.kind = kind;
    root.querySelector('#filter-button')?.setAttribute('aria-expanded', String(kind === 'filter'));
    root.querySelector('#mode-button')?.setAttribute('aria-expanded', String(kind === 'mode'));
    if (kind === 'filter') {
      container.innerHTML = theme.filters.map((filter, i) =>
        '<fieldset><legend>' + escapeHtml(filter.label) + '</legend><div class="filter-options">' +
        '<label><input type="checkbox" data-all="' + i + '" ' + (selectedFilters.has(filter.field) ? '' : 'checked') + '> Alle</label>' +
        filter.options.map((option) => '<label><input type="checkbox" data-group="' + i + '" value="' + escapeHtml(option.value) + '" ' +
          (selectedFilters.get(filter.field)?.has(option.value) ? 'checked' : '') + '> ' + escapeHtml(option.label) + '</label>').join('') +
        '</div></fieldset>'
      ).join('');
      container.querySelectorAll<HTMLInputElement>('input').forEach((input) => input.addEventListener('change', () => {
        const i = Number(input.dataset.all ?? input.dataset.group);
        const filter = theme.filters[i];
        const all = container.querySelector<HTMLInputElement>('[data-all="' + i + '"]')!;
        const values = new Set([...container.querySelectorAll<HTMLInputElement>('[data-group="' + i + '"]:checked')].map((item) => item.value));
        if (input.dataset.all !== undefined || !values.size || values.size === filter.options.length) selectedFilters.delete(filter.field);
        else selectedFilters.set(filter.field, values);
        applyFilters(); restart();
      }));
    } else {
      container.innerHTML = '<fieldset><legend>Spørsmål og svar</legend>' + theme.modes.map((item, i) =>
        '<label class="mode-option"><input type="radio" name="mode" value="' + i + '" ' + (item.id === mode.id ? 'checked' : '') + '> ' + escapeHtml(item.label) + '</label>'
      ).join('') + '</fieldset><fieldset><legend>Rekkefølge</legend><div class="filter-options">' +
        '<label><input type="radio" name="order" value="random" ' + (mode.order === 'random' ? 'checked' : '') + '> Tilfeldig</label>' +
        '<label><input type="radio" name="order" value="ascending" ' + (mode.order === 'ascending' ? 'checked' : '') + '> Stigende</label>' +
        '</div></fieldset><fieldset><legend>Vurdering</legend><div class="filter-options">' +
        '<label><input type="radio" name="ratings" value="on" ' + (ratingsEnabled ? 'checked' : '') + '> På</label>' +
        '<label><input type="radio" name="ratings" value="off" ' + (ratingsEnabled ? '' : 'checked') + '> Av</label></div></fieldset>';
      container.querySelectorAll<HTMLInputElement>('input').forEach((input) => input.addEventListener('change', () => {
        const i = Number(container.querySelector<HTMLInputElement>('input[name="mode"]:checked')?.value ?? 0);
        const order = container.querySelector<HTMLInputElement>('input[name="order"]:checked')?.value;
        mode = { ...theme.modes[i], order: order === 'ascending' ? 'ascending' : 'random' };
        ratingsEnabled = container.querySelector<HTMLInputElement>('input[name="ratings"]:checked')?.value === 'on';
        restart();
      }));
    }
  };
  restart();
}

function quizTextSize(card: ThemeCard | undefined, mode: QuizMode): string {
  if (!card) return 'quiz-text-normal';
  const length = Math.max(...[mode.promptFields, mode.answerFields].map(fields =>
    fields.map(field => card.values[field] ?? '').join(' + ').length
  ));
  return length > 65 ? 'quiz-text-long' : length > 32 ? 'quiz-text-medium' : 'quiz-text-normal';
}

function renderIllustration(theme: Theme, card: ThemeCard | undefined, revealed: boolean, mode: QuizMode): string {
  if (theme.illustration?.kind === 'card-map') {
    const map = card?.values.kart;
    return `<div class="answer-illustration card-map-illustration"><div class="card-map-space">${map ? `<img src="${escapeHtml(map)}" alt="Elvekart" style="visibility: ${revealed ? 'visible' : 'hidden'}" aria-hidden="${!revealed}">` : ''}</div></div>`;
  }
  return theme.illustration?.kind === 'periodic-table'
    ? `<div class="answer-illustration ptable-grid" aria-label="Periodetabell">${renderPeriodicTable(card, revealed, mode, theme.illustration.hidePositionForAnswerFields)}</div>`
    : `<div class="answer-illustration"><img src="${escapeHtml(revealed && card?.values.kart ? card.values.kart : theme.image)}" alt="Illustrasjon for ${escapeHtml(theme.title)}"></div>`;
}

function renderFasit(card: ThemeCard, mode: QuizMode, theme: Theme): string {
  const used = new Set([...mode.promptFields, ...mode.answerFields]);
  if (theme.identityLevels) {
    const levels = theme.identityLevels.map((level, index) => {
      const fields = level.fields.filter(({ field }) => card.values[field]).map(({ field, label, lineSeparator }) => {
        if (lineSeparator) {
          const lines = card.values[field].split(lineSeparator).map(value => `<span>${escapeHtml(value)}</span>`).join('');
          return `<div class="identity-field-lines">${label ? `<small>${escapeHtml(label)}</small>` : ''}${lines}</div>`;
        }
        return label ? `<span>${escapeHtml(label)} <b>${escapeHtml(card.values[field])}</b></span>` : escapeHtml(card.values[field]);
      }).join('');
      return fields ? (level.prominent ? `<strong class="identity-level-${index + 1}">${fields}</strong>` : `<div class="identity-meta identity-level-${index + 1}">${fields}</div>`) : '';
    }).join('');
    return levels ? `<div class="fasit identity">${levels}</div>` : '';
  }
  const details = card.fasit.filter((field) => !used.has(field) && card.values[field])
    .map((field) => escapeHtml(card.values[field]));
  return details.length ? `<div class="fasit"><p class="eyebrow">Fasit</p><p>${details.join(' · ')}</p></div>` : '';
}

function renderPeriodicTable(card: Theme['cards'][number] | undefined, revealed: boolean, mode: QuizMode, hiddenFields: string[]): string {
  const hidePosition = !revealed && mode.answerFields.some((field) => hiddenFields.includes(field));
  const isSeries = (number: number) => (number >= 57 && number <= 71) || (number >= 89 && number <= 103);
  const cell = (element: ThemeCard) => {
    const active = !hidePosition && element.id === card?.id;
    const number = Number(element.values.nr);
    const category = number >= 57 && number <= 71 ? 'lanthanide' :
      number >= 89 && number <= 103 ? 'actinide' : element.values.serie ?? 'other';
    const value = active && revealed ? element.values.symbol : element.values.nr;
    return '<div class="element-cell series-' + escapeHtml(category) + (active ? ' active' : '') + '">' +
      escapeHtml(value ?? '') + '</div>';
  };
  let cells = '<div class="table-corner"></div>';
  for (let group = 1; group <= 18; group++) cells += '<div class="table-label">' + group + '</div>';
  for (let period = 1; period <= 7; period++) {
    cells += '<div class="table-label period-label">' + period + '</div>';
    for (let group = 1; group <= 18; group++) {
      if (group === 3 && (period === 6 || period === 7)) {
        cells += '<div class="series-marker" aria-label="Separat serie">∗</div>';
        continue;
      }
      const element = periodicTheme.cards.find((item) => item.values.periode === String(period) &&
        item.values.gruppe === String(group) && !isSeries(Number(item.values.nr)));
      cells += element ? cell(element) : '<div class="empty-cell"></div>';
    }
  }
  const series = [[57, 71], [89, 103]].map(([first, last], index) => {
    const elements = periodicTheme.cards.filter((item) => Number(item.values.nr) >= first && Number(item.values.nr) <= last)
      .sort((a, b) => Number(a.values.nr) - Number(b.values.nr));
    return '<div class="ptable-f-row"><span class="table-label">' + (index + 6) + '</span>' + elements.map(cell).join('') + '</div>';
  }).join('');
  return '<div class="ptable-main">' + cells + '</div>' + series;
}

function pick<T>(items: T[], count: number): T[] {
  return [...items].sort(() => Math.random() - 0.5).slice(0, count);
}

showThemePicker();

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  let refreshing = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController && !refreshing) {
      refreshing = true;
      window.location.reload();
    }
  });
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(registration => {
      void registration.update().catch(() => {});
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') void registration.update().catch(() => {});
      });
    }).catch((error) => {
      console.warn('Offline-lagring kunne ikke aktiveres.', error);
    });
  });
}
