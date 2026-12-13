// Jonathan Rossi — interazioni essenziali (versione A)

// Header: bordo sottile quando si scorre.
const header = document.querySelector('.site-header');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Menu mobile: si chiude cliccando fuori, con Esc o scegliendo una voce.
const menu = document.querySelector('.mobile-menu');
if (menu) {
  document.addEventListener('click', (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { menu.open = false; }));
}

// Copia indirizzo email.
document.querySelectorAll('[data-copy]').forEach((btn) => {
  const label = btn.textContent;
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = 'Copiato';
    } catch {
      btn.textContent = 'Selezionalo e copialo';
    }
    setTimeout(() => { btn.textContent = label; }, 2200);
  });
});

// Anno nel footer.
document.querySelectorAll('[data-year]').forEach((n) => { n.textContent = new Date().getFullYear(); });
