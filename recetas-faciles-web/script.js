/* =========================================================
   RECETAS FÁCILES — interactividad
   - Menú móvil
   - Modo oscuro / claro (con memoria)
   - Filtro de recetas por categoría (solo en index.html)
   - Checklist de ingredientes con memoria (páginas de receta)
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Menú móvil ---------- */
  const burger = document.querySelector('.nav-burger');
  const navLinks = document.querySelector('.nav-links');
  if (burger && navLinks) {
    burger.addEventListener('click', function () {
      const isOpen = navLinks.classList.toggle('open');
      burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  /* ---------- Modo oscuro ---------- */
  const themeToggle = document.querySelector('.theme-toggle');
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      if (themeToggle) themeToggle.textContent = '☀️ Modo claro';
    } else {
      root.removeAttribute('data-theme');
      if (themeToggle) themeToggle.textContent = '🌙 Modo oscuro';
    }
  }

  const savedTheme = localStorage.getItem('recetas-theme');
  if (savedTheme) {
    applyTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    applyTheme('dark');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('recetas-theme', next);
    });
  }

  /* ---------- Filtro de recetas por categoría ---------- */
  const chips = document.querySelectorAll('.chip[data-filter]');
  const cards = document.querySelectorAll('.recipe-card[data-category]');

  if (chips.length && cards.length) {
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
        chip.setAttribute('aria-pressed', 'true');

        const filter = chip.getAttribute('data-filter');
        cards.forEach(function (card) {
          const match = filter === 'todas' || card.getAttribute('data-category') === filter;
          card.style.display = match ? '' : 'none';
        });
      });
    });
  }

  /* ---------- Checklist de ingredientes con memoria ---------- */
  const ingredientItems = document.querySelectorAll('.ingredients-box li[data-ing]');
  if (ingredientItems.length) {
    const recipeSlug = document.body.getAttribute('data-recipe') || 'general';
    const storageKey = 'recetas-checked-' + recipeSlug;
    let checkedState = {};
    try {
      checkedState = JSON.parse(localStorage.getItem(storageKey)) || {};
    } catch (e) {
      checkedState = {};
    }

    ingredientItems.forEach(function (li) {
      const checkbox = li.querySelector('input[type="checkbox"]');
      const id = li.getAttribute('data-ing');
      if (checkedState[id]) {
        checkbox.checked = true;
        li.classList.add('checked');
      }
      checkbox.addEventListener('change', function () {
        checkedState[id] = checkbox.checked;
        li.classList.toggle('checked', checkbox.checked);
        localStorage.setItem(storageKey, JSON.stringify(checkedState));
      });
    });
  }

});