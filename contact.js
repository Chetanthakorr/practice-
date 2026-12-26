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
    form.elements.type.value = plan === 'Project Based' ? 'Project-Based' : 'Creative Retainer';
    form.elements.message.value = 'I’m interested in the ' + plan + ' plan.\n';
  }
  // The existing static site has no server-side form endpoint: compose an email
  // draft with selections and validated fields, without implying delivery.
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const fields = new FormData(form);
    const attachments = [...form.querySelector('[name="attachments"]').files].map(file => file.name);
    const lines = [
      'Name: ' + fields.get('name'), 'Email: ' + fields.get('email'),
      'Contact number: ' + fields.get('phone'),
      'Company or brand name: ' + fields.get('company'),
      'Existing website: ' + (fields.get('website') || 'Not provided'),
      'Engagement type: ' + fields.get('type'),
      'Services: ' + (fields.getAll('service').join(', ') || 'Not specified'),
      'Indicative budget: ' + (fields.get('budget') || 'Not provided'),
      '', 'Project details:', fields.get('message'),
      '', 'Expected project timeline: ' + (fields.get('timeline') || 'Not provided'),
      'Project brief/reference files (attach manually): ' + (attachments.join(', ') || 'None selected')
    ];
    form.querySelector('.form-status').textContent = 'Your inquiry details are ready in an email draft. Attach any selected files and send the email to complete your request.';
    location.href = 'mailto:HolyKnotstudio@gmail.com?subject=' + encodeURIComponent('Project inquiry — ' + fields.get('name')) + '&body=' + encodeURIComponent(lines.join('\n'));
  });
})();
