let currentSlide = 1;
const totalSlides = 5;

function updateSlide() {
    const slides = document.querySelectorAll('.slide-content');
    const indicator = document.getElementById('slide-indicator');

    // Validar que los elementos existen antes de actuar
    if (slides.length === 0 || !indicator) return;

    slides.forEach(s => s.classList.remove('active'));
    
    const activeSlide = document.getElementById(`slide-${currentSlide}`);
    if (activeSlide) {
        activeSlide.classList.add('active');
    }

    indicator.innerText = `${currentSlide} / ${totalSlides}`;
}

function nextSlide() {
    if (currentSlide < totalSlides) {
        currentSlide++;
        updateSlide();
    }
}

function prevSlide() {
    if (currentSlide > 1) {
        currentSlide--;
        updateSlide();
    }
}

// Navegación con teclado segura
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') nextSlide();
    if (e.key === 'ArrowLeft') prevSlide();
});

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', updateSlide);