
  const menuIcon = document.getElementById('menu-icon');
  const navMenu = document.getElementById('nav-menu');
const header = document.querySelector('header');
    const homeLink = document.getElementById('head');
    const links = document.querySelectorAll('nav a');
  menuIcon.addEventListener('click', () => {
    navMenu.classList.toggle('hidden');
  });


   
  window.addEventListener('scroll', () => {
    
    if (window.scrollY > 50) {
      header.classList.add('bg-white', 'shadow-lg');
      header.classList.remove('bg-transparent');
      menuIcon.classList.add('text-[var(--text-color)]');
      homeLink.classList.add('text-[var(--text-color)]');
       links.forEach((link) => {
        link.classList.add('text-[var(--text-color)]');
    });
    } else {
        links.forEach(link => {
        link.classList.remove('text-[var(--text-color)]');
        })
      header.classList.remove('bg-white', 'shadow-lg');
      header.classList.add('bg-transparent');
        menuIcon.classList.remove('text-[var(--text-color)]');
        homeLink.classList.remove('text-[var(--text-color)]');

    }
  });