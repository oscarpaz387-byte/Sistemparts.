document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('nav ul li a');
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const currentHash = window.location.hash || '';

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;

    const [pathPart, hashPart] = href.split('#');
    const isHomeLink = href === '#';
    const linkPath = pathPart || 'index.html';
    const linkHash = hashPart ? `#${hashPart}` : '';

    link.classList.toggle('active',
      (isHomeLink && (currentPath === 'index.html' || currentPath === '')) ||
      (linkPath === currentPath) ||
      (linkHash && linkHash === currentHash)
    );
  });
});
