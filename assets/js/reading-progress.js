(() => {
  const progressBar = document.querySelector(".reading-progress-bar");

  if (!progressBar) return;

  let ticking = false;

  function updateProgress() {
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress =
      scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

    progressBar.style.width = `${Math.min(progress, 100)}%`;
    ticking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    },
    { passive: true },
  );

  window.addEventListener("resize", updateProgress);

  updateProgress();
})();
