// Smooth Scroll untuk Navigasi
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
    });
});

// Efek Navbar berubah warna saat scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.background = '#fff';
        nav.style.padding = '10px 5%';
    } else {
        nav.style.padding = '20px 5%';
    }
});