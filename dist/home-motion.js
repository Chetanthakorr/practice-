/* Homepage-only scroll entrances and testimonial transitions. */
(() => {
  if (!document.body.classList.contains('home-page')) return;

  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const targets = [...document.querySelectorAll([
    '.clients-label', '.clients .marquee', '.project-card', '.project-more',
    '.studio-intro', '.process-film', '.testimonial-grid > article',
    '.pricing-grid > article', '.faq-list > details', '.article-grid > .article',
    '.newsletter', '.footer-grid', '.footer-mark', '.footer-bottom'
  ].join(','))].filter(el => !el.classList.contains('reveal'));

  let observer;
  function updateMotion() {
    observer?.disconnect();
    if (motion.matches || !('IntersectionObserver' in window)) {
      targets.forEach(el => {
        el.removeAttribute('data-home-motion');
        el.classList.remove('home-motion-visible');
      });
      return;
    }
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('home-motion-visible');
        observer.unobserve(entry.target);
      });
    }, {threshold: 0.08});
    targets.forEach(el => {
      if (el.classList.contains('home-motion-visible')) return;
      el.setAttribute('data-home-motion', '');
      observer.observe(el);
    });
  }
  updateMotion();
  motion.addEventListener('change', updateMotion);

  const quote = document.getElementById('quote');
  let quoteAnimation;
  document.querySelectorAll('[data-quote]').forEach(button => {
    button.addEventListener('click', () => {
      if (motion.matches || !quote?.animate) return;
      quoteAnimation?.cancel();
      quoteAnimation = quote.animate([
        {opacity: 0, transform: 'translateY(10px)'},
        {opacity: 1, transform: 'translateY(0)'}
      ], {duration: 420, easing: 'cubic-bezier(.22, 1, .36, 1)'});
    });
  });
})();
