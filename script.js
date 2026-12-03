const items = document.querySelectorAll('.section, .project, .toolkit-grid > div, .education-grid');
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }
}, { threshold: 0.12 });
items.forEach(item => {
  item.classList.add('reveal');
  observer.observe(item);
});
