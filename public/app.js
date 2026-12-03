(() => {
  const splash = document.getElementById('splash');
  splash?.addEventListener('animationend', event => { if (event.target === splash && event.animationName === 'splash-out') splash.remove(); });
  setTimeout(() => splash?.remove(), 6500);
  const nodes = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: .08 });
    nodes.forEach(node => observer.observe(node));
  } else nodes.forEach(node => node.classList.add('visible'));
  document.getElementById('idea-form')?.addEventListener('submit', event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('nombre') || '').trim();
    const idea = String(form.get('idea') || '').trim();
    const zone = String(form.get('zona') || '').trim();
    const message = ['Hola, Black & Red Tattoo Studio. Me gustaría consultar sobre un tatuaje.', name && `Mi nombre es ${name}.`, idea && `Mi idea: ${idea}`, zone && `Zona: ${zone}`, '¿Podrían darme más información?'].filter(Boolean).join('\n');
    window.open('https://wa.me/5353382024?text=' + encodeURIComponent(message), '_blank', 'noopener,noreferrer');
  });
})();
