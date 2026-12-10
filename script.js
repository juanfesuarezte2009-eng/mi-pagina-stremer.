// NEXO STREAM - interacciones de la página
(() => {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');

  // Menú adaptable para celular
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Cerrar menú' : 'Abrir menú');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menú');
    }));
  }

  // Filtros de juegos
  const filters = document.querySelectorAll('.filter');
  const cards = document.querySelectorAll('.game-card');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => {
      item.classList.remove('active');
      item.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');
    const selected = button.dataset.filter;
    cards.forEach(card => {
      card.hidden = selected !== 'todos' && card.dataset.category !== selected;
    });
  }));

  // Ventanas informativas para botones de reproducción y clips de muestra
  const modal = document.getElementById('siteModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalMessage = document.getElementById('modalMessage');
  const closeModal = () => { if (modal) modal.hidden = true; };
  document.querySelectorAll('[data-modal-title]').forEach(button => {
    button.addEventListener('click', () => {
      if (!modal) return;
      modalTitle.textContent = button.dataset.modalTitle || 'NEXO STREAM';
      modalMessage.textContent = button.dataset.modalMessage || 'Próximamente.';
      modal.hidden = false;
      document.getElementById('modalClose').focus();
    });
  });
  document.getElementById('modalClose')?.addEventListener('click', closeModal);
  document.getElementById('modalOk')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeModal(); });

  // Año automático del pie de página
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
