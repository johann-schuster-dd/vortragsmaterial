const dayLinks = [...document.querySelectorAll('.tabs a')];
const days = [...document.querySelectorAll('.day')];
function showDay() {
  const active = days.find(day => '#' + day.id === location.hash) || days[0];
  for (const day of days) day.hidden = day !== active;
  for (const link of dayLinks) {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
  }
}
showDay();
window.addEventListener('hashchange', showDay);
for (const field of document.querySelectorAll('textarea')) {
  const key = 'reli-multiversum-v1:' + location.pathname + ':' + field.dataset.day;
  const status = field.nextElementSibling;
  const unavailable = 'Die Eingabe bleibt nur auf der geöffneten Seite.';
  try {
    field.value = localStorage.getItem(key) || '';
  } catch { status.textContent = unavailable; }
  field.addEventListener('input', () => {
    try {
      localStorage.setItem(key, field.value);
      status.textContent = '';
    } catch { status.textContent = unavailable; }
  });
}
