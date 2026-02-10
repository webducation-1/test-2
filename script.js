// Minimal script for accessibility and keyboard menu toggle.
(() => {
  // Add simple keyboard focus for the center message to allow easy reading via keyboard
  const main = document.querySelector('.center-message');
  if(main){
    main.setAttribute('tabindex','0');
  }

  // Mobile menu toggle (keeps semantic HTML but simple behavior)
  const topRight = document.querySelector('.top-right');
  const menuBtn = document.querySelector('.brand');
  if(menuBtn && topRight){
    menuBtn.style.cursor = 'pointer';
    menuBtn.addEventListener('click', () => {
      topRight.classList.toggle('open');
    });
  }
})();
