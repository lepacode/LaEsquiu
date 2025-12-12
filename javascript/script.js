// ============== WHATSAPP CONTACTO ==============

// Número de WhatsApp (fácil de cambiar)
const NUMERO_WHATSAPP = '543816817964';

function abrirWhatsApp() {
  // Obtener los valores de los inputs
  const nombre = document.getElementById('nombreInput').value.trim();
  const mensaje = document.getElementById('mensajeTextarea').value.trim();
  const mensajeError = document.getElementById('mensajeErrorContacto');

  // Validar que los campos no estén vacíos
  if (nombre === '' || mensaje === '') {
    mensajeError.textContent = '⚠️ Por favor completa todos los campos';
    mensajeError.style.display = 'block';

    // Ocultar el mensaje después de 3 segundos
    setTimeout(() => {
      mensajeError.style.display = 'none';
    }, 3000);

    return;
  }

  // Crear el mensaje con el formato solicitado
  const mensajeWhatsApp = `Hola, mi nombre es ${nombre} y mi consulta es:\n${mensaje}`;

  // Codificar el mensaje para URL
  const mensajeCodificado = encodeURIComponent(mensajeWhatsApp);

  // Crear la URL de WhatsApp
  const urlWhatsApp = `https://wa.me/${NUMERO_WHATSAPP}?text=${mensajeCodificado}`;

  // Abrir WhatsApp en una nueva pestaña
  window.open(urlWhatsApp, '_blank');

  // Limpiar los campos después de enviar
  document.getElementById('nombreInput').value = '';
  document.getElementById('mensajeTextarea').value = '';
}

var swiper = new Swiper(".mySwiper", {
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

var swiperCards = new Swiper(".mySwiperCards", {
  effect: "cards",
  grabCursor: true,
  autoplay: {
    delay: 1500,
    disableOnInteraction: false,
  },
  cardsEffect: {
    slideShadows: false,
  },
});

var swiperTestimonios = new Swiper(".swiper-testimonios", {
  slidesPerView: 1,
  spaceBetween: 30,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  breakpoints: {
    450: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    700: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  },
});
