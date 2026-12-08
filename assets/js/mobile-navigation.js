document.querySelectorAll('.hero-mobile-menu').forEach((menu) => {
  menu.querySelectorAll('nav a[href]').forEach((link) => {
    link.addEventListener('click', () => {
      // Close synchronously, before the link's native anchor navigation runs.
      menu.open = false;
    });
  });
});
