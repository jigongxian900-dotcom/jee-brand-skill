// Share the actual workshop artwork, not a second sample or a new renderer.
// With scripting off, the original patch artwork and project links stay available.
(() => {
  const fold = document.querySelector('.proof-fold');
  const front = document.getElementById('preview-front');
  const views = document.getElementById('views');
  const buttons = [...views.querySelectorAll('button')];
  let active = buttons[0];
  function paint() {
    const sheet = document.querySelector('#' + active.dataset.source + ' svg');
    if (!sheet) return;
    front.replaceChildren(sheet.cloneNode(true));
    fold.classList.add('live');
    fold.classList.toggle('customer', active === buttons[1]);
    views.hidden = false;
  }
  const observer = new MutationObserver(paint);
  buttons.forEach(button => {
    observer.observe(document.getElementById(button.dataset.source), {childList: true});
    button.addEventListener('click', () => {
      active = button;
      buttons.forEach(b => b.setAttribute('aria-pressed', String(active === b)));
      paint();
    });
  });
  paint();
})();
