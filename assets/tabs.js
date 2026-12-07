// Shows one section at a time. Without JavaScript, all sections simply appear in order.
{
  const nav = document.querySelector('.tabs');
  const links = [...nav.querySelectorAll('a')];
  const sections = [...document.querySelectorAll('.main > section')];
  const show = () => {
    const wanted = location.hash.slice(1);
    const id = sections.some(s => s.id === wanted) ? wanted : 'home';
    sections.forEach(s => { s.hidden = s.id !== id; });
    links.forEach(a => {
      if (a.hash === '#' + id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.body.dataset.page = id;
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    if (a.hash !== location.hash) history.pushState(null, '', a.hash);
    show();
    if (nav.getBoundingClientRect().top < 0) nav.scrollIntoView();
  });
  addEventListener('popstate', show);
  addEventListener('hashchange', show);
  show();
}
