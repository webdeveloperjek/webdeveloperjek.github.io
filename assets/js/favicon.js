(() => {
  const icon = document.querySelector('#site-favicon');
  const brand = document.documentElement;
  const steady = icon.href;
  const bolt = new URL('favicon-bolt.svg', steady).href;
  const glitch = new URL('favicon-glitch.svg', steady).href;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  const frames = [
    { href: glitch, duration: 140 },
    { href: bolt, duration: 260 },
    { href: glitch, duration: 140 },
    { href: steady, duration: 14000 }
  ];
  let timer;
  let currentFrame = 0;
  let ready = false;
  let loading;

  function showFrame() {
    const frame = frames[currentFrame];
    icon.href = frame.href;
    brand.dataset.jyFrame = frame.href === bolt ? 'bolt' : frame.href === glitch ? 'glitch' : 'steady';
    currentFrame = (currentFrame + 1) % frames.length;
    timer = setTimeout(showFrame, frame.duration);
  }

  function syncAnimation() {
    clearTimeout(timer);
    icon.href = steady;
    brand.dataset.jyFrame = 'steady';
    currentFrame = 0;
    if (motion.matches || document.hidden) return;

    if (ready) {
      timer = setTimeout(showFrame, 1100);
      return;
    }

    // Load the two alternate icons before starting the first pulse.
    loading ??= Promise.all([bolt, glitch].map(href => {
      const image = new Image();
      image.src = href;
      return image.decode();
    })).then(() => {
      ready = true;
      syncAnimation();
    }).catch(() => {
      loading = undefined;
    });
  }

  motion.addEventListener('change', syncAnimation);
  document.addEventListener('visibilitychange', syncAnimation);
  syncAnimation();
})();
