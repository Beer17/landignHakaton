// PAGO FÁCIL — Interacciones de la landing page
document.addEventListener('DOMContentLoaded', () => {

  // === Header con fondo al hacer scroll ===
  const header = document.querySelector('header');
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // === Menú móvil ===
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  navToggle.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    navToggle.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  });

  // Cierra el menú al elegir un enlace
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // === Enlaces internos suaves ===
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const id = anchor.getAttribute('href');
      if (id.length <= 1) return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // === Aparición de elementos al hacer scroll ===
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // === Contadores de las estadísticas del hero ===
  const animateCount = el => {
    const target = parseInt(el.dataset.target, 10);
    const suffix = el.dataset.suffix || '';
    const duration = 1100;
    const start = performance.now();

    const tick = now => {
      const progress = Math.min((now - start) / duration, 1);
      // Suavizado easeOut
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });

  document.querySelectorAll('.stat-number[data-target]').forEach(el => statsObserver.observe(el));

  // === Demo animada del teléfono del hero ===
  const phoneStatus = document.getElementById('phoneStatus');
  const phonePaid = document.getElementById('phonePaid');
  const phoneAmount = document.getElementById('phoneAmount');
  const montos = ['$120.00', '$85.50', '$240.00', '$49.90'];
  let montoIndex = 0;

  setInterval(() => {
    // 1) Nuevo QR: cambia el monto y vuelve a "esperando"
    montoIndex = (montoIndex + 1) % montos.length;
    phoneAmount.textContent = montos[montoIndex];

    // 2) Llega el pago: aviso sonoro visual
    setTimeout(() => {
      phonePaid.classList.add('show');
      phoneStatus.classList.add('hidden');

      // 3) Vuelve al estado de espera para repetir el ciclo
      setTimeout(() => {
        phonePaid.classList.remove('show');
        phoneStatus.classList.remove('hidden');
      }, 2300);
    }, 1800);
  }, 5000);

  // === Formulario de negocios piloto ===
  // Para producción: apuntar action a https://formspree.io/f/<id> y quitar el preventDefault.
  const form = document.getElementById('pilotForm');
  const formOk = document.getElementById('formOk');

  form.addEventListener('submit', e => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    form.hidden = true;
    formOk.hidden = false;
    formOk.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});
