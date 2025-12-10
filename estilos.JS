// main.js - funcionalidades simples: menú móvil, slider de noticias y envío simulado de formulario

document.addEventListener('DOMContentLoaded', () => {
  // AÑO en footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // MENU RESPONSIVO
  const navToggle = document.getElementById('nav-toggle');
  const mainNav = document.getElementById('main-nav');
  navToggle.addEventListener('click', () => {
    mainNav.classList.toggle('mobile-open');
    navToggle.classList.toggle('open');
  });

  // SLIDER DE NOTICIAS SENCILLO
  const slides = Array.from(document.querySelectorAll('.slide'));
  const prevBtn = document.querySelector('.news-slider .prev');
  const nextBtn = document.querySelector('.news-slider .next');
  let current = 0;

  function showSlide(index){
    slides.forEach((s,i)=>{
      s.classList.toggle('active', i === index);
    });
    current = index;
  }

  prevBtn.addEventListener('click', ()=>{
    showSlide((current - 1 + slides.length) % slides.length);
  });
  nextBtn.addEventListener('click', ()=>{
    showSlide((current + 1) % slides.length);
  });

  // autoplay opcional (descomentarlo si se desea)
  // setInterval(()=> showSlide((current + 1) % slides.length), 6000);

  // FORMULARIO (simulación)
  const form = document.getElementById('contact-form');
  const sendBtn = document.getElementById('sendBtn');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      sendBtn.disabled = true;
      sendBtn.textContent = 'Enviando...';
      // simulación de envío
      setTimeout(()=>{
        alert('Gracias — tu mensaje ha sido recibido.');
        form.reset();
        sendBtn.disabled = false;
        sendBtn.textContent = 'Enviar mensaje';
      }, 900);
    });
  }
});