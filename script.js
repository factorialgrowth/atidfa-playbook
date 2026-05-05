document.addEventListener('DOMContentLoaded', () => {
  
  // Intersection Observer for Scroll Animations
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });

  // Accordion Logic
  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach(item => {
    const header = item.querySelector('.accordion-header');
    header.addEventListener('click', () => {
      item.classList.toggle('active');
      const icon = header.querySelectorAll('span')[1];
      icon.textContent = item.classList.contains('active') ? '×' : '+';
    });
  });

  // HOTSPOT LOGIC
  const hotspots = document.querySelectorAll('.hotspot');
  const overlay = document.getElementById('tooltip-overlay');
  const modal = document.getElementById('tooltip-modal');
  const closeBtn = document.querySelector('.tooltip-close');
  
  const tagEl = document.getElementById('tt-tag');
  const titleEl = document.getElementById('tt-title');
  const bodyEl = document.getElementById('tt-body');

  function openTooltip(tag, title, body) {
    tagEl.textContent = tag;
    titleEl.textContent = title;
    bodyEl.textContent = body;
    
    overlay.classList.add('visible');
    modal.classList.add('visible');
  }

  function closeTooltip() {
    overlay.classList.remove('visible');
    modal.classList.remove('visible');
  }

  hotspots.forEach(hotspot => {
    hotspot.addEventListener('click', (e) => {
      e.stopPropagation(); // Prevent document click
      const tag = hotspot.getAttribute('data-tag');
      const title = hotspot.getAttribute('data-title');
      const body = hotspot.getAttribute('data-body');
      openTooltip(tag, title, body);
    });
  });

  closeBtn.addEventListener('click', closeTooltip);
  overlay.addEventListener('click', closeTooltip);

});
