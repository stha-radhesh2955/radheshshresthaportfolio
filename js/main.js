// Radhesh Shrestha, portfolio scripts
(() => {
  // Project filter
  const buttons = document.querySelectorAll('.filters button');
  const items = document.querySelectorAll('.projects li');
  buttons.forEach(btn => btn.addEventListener('click', () => {
    const f = btn.dataset.f;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
    items.forEach(li => { li.hidden = f !== 'all' && li.dataset.r !== f; });
  }));

  // Highlight the section in view
  const links = document.querySelectorAll('nav.side a, .topnav a');
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  document.querySelectorAll('main section').forEach(s => sectionObserver.observe(s));

  // Draw the ground motion trace when the sketch comes into view
  const art = document.querySelector('.art');
  if (art) {
    const artObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { art.classList.add('drawn'); artObserver.disconnect(); }
    }, { threshold: .4 });
    artObserver.observe(art);
  }
})();
