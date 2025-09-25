// Función para alternar biografía completa
function toggleBio(button) {
  const bioFull = button.previousElementSibling;
  const bioShort = bioFull.previousElementSibling;

  if (bioFull.style.display === "block") {
    bioFull.style.display = "none";
    button.textContent = "Ver más";
    bioShort.style.display = "block";
  } else {
    bioFull.style.display = "block";
    button.textContent = "Ver menos";
    bioShort.style.display = "none";
  }
}

// Scroll suave para los enlaces del navbar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Animación al hacer scroll (opcional)
window.addEventListener('scroll', function() {
  const cards = document.querySelectorAll('.card');
  cards.forEach(card => {
    const cardTop = card.getBoundingClientRect().top;
    if (cardTop < window.innerHeight - 100) {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }
  });
});

// Inicializar tarjetas con opacidad 0 para animación
document.querySelectorAll('.card').forEach(card => {
  card.style.opacity = "0";
  card.style.transform = "translateY(30px)";
  card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
});
