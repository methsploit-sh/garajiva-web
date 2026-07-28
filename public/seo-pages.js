(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const main = document.querySelector('main');

  if (!main) {
    return;
  }

  const progress = document.createElement('div');
  progress.className = 'reading-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.prepend(progress);

  const revealGroups = [
    '.breadcrumb',
    '.kicker',
    'h1',
    '.hero-lead',
    '.hero > .container > p',
    '.hero-note',
    '.summary',
    '.toc',
    '.layout > aside',
    '.article > section',
    '.layout article > section',
    '.related h2',
    '.related-card',
    '.demo-band h2',
    '.demo-band .button'
  ];

  const revealTargets = [...document.querySelectorAll(revealGroups.join(','))];
  revealTargets.forEach((element, index) => {
    element.dataset.reveal = '';
    element.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 55}ms`);
  });

  if (!reduceMotion) {
    document.documentElement.classList.add('motion-ready');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -9% 0px', threshold: 0.08 }
    );

    revealTargets.forEach((element) => observer.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add('is-visible'));
  }

  let frame = 0;
  const updateProgress = () => {
    frame = 0;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
    progress.style.transform = `scaleX(${ratio})`;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!frame) {
        frame = window.requestAnimationFrame(updateProgress);
      }
    },
    { passive: true }
  );
  updateProgress();
})();
