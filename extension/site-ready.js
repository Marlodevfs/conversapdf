/** Marks the file field once the page's own code listens to it. */
(() => {
  if (location.hash !== '#extension') return;
  const end = Date.now() + 30000;
  const timer = setInterval(() => {
    const input = document.querySelector('input[type="file"][accept*=".zip"]');
    if (input && Object.keys(input).some((k) => k.startsWith('__reactProps'))) input.dataset.cpdfReady = '1';
    if (input?.dataset.cpdfReady || Date.now() > end) clearInterval(timer);
  }, 100);
})();
