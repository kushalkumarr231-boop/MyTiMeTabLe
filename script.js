// ===========================
//  TAB SWITCHING
// ===========================
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.day-panel');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const day = tab.dataset.day;

    // Update active tab
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    // Update active panel
    panels.forEach(p => {
      p.classList.remove('active');
      if (p.id === day) p.classList.add('active');
    });
  });
});

// ===========================
//  BLOCK HOVER GLOW EFFECT
// ===========================
document.querySelectorAll('.block').forEach(block => {
  block.addEventListener('mouseenter', () => {
    block.style.boxShadow = '0 4px 24px rgba(0,0,0,0.3)';
  });
  block.addEventListener('mouseleave', () => {
    block.style.boxShadow = '';
  });
});

// ===========================
//  STAGGER ENTRANCE ANIMATION
// ===========================
function animateBlocks() {
  const activePanel = document.querySelector('.day-panel.active');
  if (!activePanel) return;
  const blocks = activePanel.querySelectorAll('.block, .section-heading');
  blocks.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = `opacity 0.25s ease ${i * 0.04}s, transform 0.25s ease ${i * 0.04}s`;
    requestAnimationFrame(() => {
      setTimeout(() => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, 20);
    });
  });
}

// Run on tab click
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    setTimeout(animateBlocks, 10);
  });
});

// Run on page load
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(animateBlocks, 100);
});
