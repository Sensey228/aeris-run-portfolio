const stage = document.querySelector('.stage');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
stage.addEventListener('pointermove', event => {
  if (reduced.matches || event.pointerType === 'touch') return;
  const r = stage.getBoundingClientRect();
  const x = ((event.clientX - r.left) / r.width - .5) * 12;
  const y = ((event.clientY - r.top) / r.height - .5) * 8;
  stage.style.setProperty('--shoe-x', `${x}px`);
  stage.style.setProperty('--shoe-y', `${y}px`);
});
stage.addEventListener('pointerleave', () => {
  stage.style.removeProperty('--shoe-x');
  stage.style.removeProperty('--shoe-y');
});
// The foreground mask stays aligned with the image while the pointer moves.
let color = 'Volt', size = null;
const cart = [];
const filters = {volt:'none', graphite:'grayscale(1) brightness(.8)', coral:'hue-rotate(255deg)'};
document.querySelectorAll('[data-color]').forEach(button => button.addEventListener('click', () => {
  color = button.dataset.name;
  document.querySelector('#color-name').textContent = color;
  document.documentElement.style.setProperty('--shoe-filter', filters[button.dataset.color]);
  document.querySelectorAll('[data-color]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
}));
document.querySelectorAll('[data-size]').forEach(button => {
  button.setAttribute('aria-pressed','false');
  button.addEventListener('click', () => {
    size = button.dataset.size;
    document.querySelectorAll('[data-size]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    document.querySelector('#notice').textContent = '';
  });
});
const dialog = document.querySelector('#bag-dialog');
function renderBag() {
  document.querySelector('#count').textContent = cart.length;
  const list = document.querySelector('#bag-items');
  list.replaceChildren();
  if (!cart.length) { list.textContent = 'Корзина пока пуста.'; return; }
  cart.forEach(item => {
    const row = document.createElement('div');
    row.textContent = `Flux Runner · ${item.color} · EU ${item.size}`;
    list.append(row);
  });
}
document.querySelector('#add').addEventListener('click', () => {
  const notice = document.querySelector('#notice');
  if (!size) { notice.textContent = 'Сначала выбери размер.'; return; }
  cart.push({color,size}); renderBag();
  notice.textContent = 'Модель добавлена в демо-корзину.';
});
document.querySelector('#bag-open').addEventListener('click', () => { renderBag(); dialog.showModal(); });
document.querySelector('.close').addEventListener('click', () => dialog.close());
