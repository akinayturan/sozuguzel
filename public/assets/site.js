const filters = document.querySelector('.filters');

if (filters) {
  const buttons = Array.from(filters.querySelectorAll('button'));
  const works = Array.from(document.querySelectorAll('.works article'));
  const status = document.querySelector('#filter-status');

  filters.hidden = false;
  filters.addEventListener('click', (event) => {
    const selected = event.target.closest('button[data-city]');
    if (!selected) return;

    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button === selected));
    }

    let count = 0;
    for (const work of works) {
      work.hidden = selected.dataset.city !== 'all' && selected.dataset.city !== work.dataset.place;
      if (!work.hidden) count++;
    }
    status.textContent = `${count} kayıt gösteriliyor.`;
  });
}
