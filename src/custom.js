//reveal animation
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    //   observer.unobserve(entry.target); 
    }
  });
});

reveals.forEach(r => observer.observe(r));

// mobile menu
const dialog = document.getElementById('mobile-menu');
const openBtn = document.getElementById('open-dialog');
const links = dialog.querySelectorAll('.dialog-link');

openBtn.addEventListener('click', () => {
    dialog.showModal();
});

links.forEach(link => {
    link.addEventListener('click', () => {
        dialog.close();
    });
});

dialog.addEventListener('click', (e) => {
  if (e.target === dialog) dialog.close();
});

