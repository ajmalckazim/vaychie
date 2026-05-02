(function () {
  const section = document.querySelector('.stats-underline');
  const items = section.querySelectorAll('.stat-underline-item');
  const counters = section.querySelectorAll('.count');
  let started = false;

  function animateCounters() {
    counters.forEach(counter => {
      const target = +counter.dataset.target;
      let current = 0;
      const speed = 65;

      function update() {
        const inc = target / speed;
        if (current < target) {
          current += inc;
          counter.textContent = Math.ceil(current);
          requestAnimationFrame(update);
        } else {
          counter.textContent = target;
        }
      }

      update();
    });
  }

  function onScroll() {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.85 && !started) {
      items.forEach((item, i) => {
        setTimeout(() => item.classList.add('show'), i * 120);
      });
      animateCounters();
      started = true;
      window.removeEventListener('scroll', onScroll);
    }
  }

  window.addEventListener('scroll', onScroll);
  onScroll();
})();