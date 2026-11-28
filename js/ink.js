(() => {
  'use strict';

  const progress = document.querySelector('.ink-progress');
  const article = document.querySelector('.ink-post');
  if (!progress || !article) return;

  let framePending = false;

  function update() {
    const remaining = article.getBoundingClientRect().bottom - window.innerHeight;
    const read = window.scrollY / Math.max(1, window.scrollY + remaining);
    progress.style.transform = 'scaleX(' + Math.min(1, read) + ')';
    framePending = false;
  }

  function scheduleUpdate() {
    if (!framePending) {
      framePending = true;
      window.requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  scheduleUpdate();
})();

