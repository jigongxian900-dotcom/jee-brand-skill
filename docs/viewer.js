const select = (s) => document.querySelector(s);
const slides = [...document.querySelectorAll('.pair a')];
const viewer = select('dialog');
const art = select('#art');
const language = select('#language');
const switchLang = () => {language.hash = location.hash};
switchLang();
window.addEventListener('hashchange', switchLang);

let current = 0;
function show(n) {
  current = (n + slides.length) % slides.length;
  const link = slides[current];
  art.src = link.href;
  art.alt = link.firstElementChild.alt;
  select('#caption').textContent = link.dataset.label;
  select('#position').textContent = String(current+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
  if (!viewer.open) viewer.showModal();
}
if (typeof viewer.showModal === 'function') {
  slides.forEach((link, n) => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(n);
  }));
  select('#next').onclick = () => show(current + 1);
  select('#prev').onclick = () => show(current - 1);
  select('#close').onclick = () => viewer.close();
  viewer.onkeydown = event => {
    if (event.key === 'ArrowRight') show(current + 1);
    if (event.key === 'ArrowLeft') show(current - 1);
  };
  viewer.onclose = () => art.removeAttribute('src');
}
