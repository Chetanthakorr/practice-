(() => {
  const page = document.body;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const form = document.getElementById('project-inquiry');
  const portrait = document.querySelector('.contact-portrait');
  const image = portrait.querySelector('img');
  const intro = () => page.classList.add('contact-skip-intro');
  if (!reduce.matches) {
    page.classList.add('contact-ready');
    if (location.hash || scrollY > 30) intro();
    addEventListener('scroll', () => { if (scrollY > 30) intro(); }, { passive: true });
    addEventListener('focusin', intro, { once: true });
    // Shift the taller photo inside the stable card as its visible region changes.
    // Movement is bounded by the actual available image overflow.
    let ticking = false;
    const updatePortrait = () => {
      const overflow = Math.max(0, image.offsetHeight - portrait.clientHeight);
      const travel = Math.max(1, portrait.clientHeight * .89);
      const progress = Math.max(0, Math.min(1, (Math.max(0, scrollY - Math.max(0, portrait.offsetTop - innerHeight * .73))) / travel));
      portrait.style.setProperty('--portrait-shift', (-overflow * progress) + 'px');
      ticking = false;
    };
    const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(updatePortrait); } };
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request, { passive: true });
    image.addEventListener('load', request, { once: true });
    request();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }, { threshold: .12, rootMargin: '0px 0px -15% 0px' });
    document.querySelectorAll('.contact-scroll:not(.contact-information .contact-scroll)').forEach(el => observer.observe(el));
    const infoObserver = new IntersectionObserver(entries => {
      for (const entry of entries) if(entry.isIntersecting){entry.target.classList.add('in-view');infoObserver.unobserve(entry.target)}
    }, {threshold:.12,rootMargin:'0px 0px -24% 0px'});
    document.querySelectorAll('.contact-information .contact-scroll').forEach(el=>infoObserver.observe(el));
  }
  // Preserve the plan the visitor selected on the Home page.
  const plan = new URLSearchParams(location.search).get('plan');
  if (['Standard', 'Pro', 'Project Based'].includes(plan)) {
    form.elements.type.value = plan === 'Project Based' ? 'Project based' : 'Retainer';
    form.elements.message.value = 'I’m interested in the ' + plan + ' plan.\n';
  }
  // The existing static site has no server-side form endpoint: compose an email
  // draft with selections and validated fields, without implying delivery.
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const fields = new FormData(form);
    const lines = [
      'Name: ' + fields.get('name'), 'Email: ' + fields.get('email'),
      'Type: ' + fields.get('type'),
      'Services: ' + (fields.getAll('service').join(', ') || 'Not specified'),
      'Budget: ' + (fields.get('budget') || 'Not specified'),
      '', 'Project details:', fields.get('message')
    ];
    form.querySelector('.form-status').textContent = 'Your inquiry is ready as an email draft. Send it from your email app to complete your request.';
    location.href = 'mailto:altastudio@gmail.com?subject=' + encodeURIComponent('Project inquiry — ' + fields.get('name')) + '&body=' + encodeURIComponent(lines.join('\n'));
  });
})();
