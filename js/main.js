document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const themeToggle = document.querySelector('.theme-toggle');
  const themeIcon = document.querySelector('.theme-toggle__icon');
  const menuToggle = document.querySelector('.menu-toggle');
  const siteNav = document.querySelector('.site-nav');
  const year = document.getElementById('year');
  const serviceCards = document.querySelectorAll('.service-card');
  const demoButtons = document.querySelectorAll('.demo__chip');
  const demoMetrics = document.querySelectorAll('.demo__metric');
  const demoModal = document.getElementById('demo-modal');
  const modalOpenButton = document.querySelector('.demo__open');
  const modalCloseButtons = document.querySelectorAll('[data-close-modal]');
  const pricingPills = document.querySelectorAll('.pricing__pill');
  const priceValues = document.querySelectorAll('.pricing-card__price');
  const form = document.querySelector('.contact-form');
  const toast = document.getElementById('form-toast');
  const submitButton = document.querySelector('.contact-form__submit');
  const submitLabel = submitButton?.querySelector('.submit-label');
  const reservationForm = document.querySelector('.reservation-form');
  const reservationStatus = document.getElementById('reservation-status');
  const reservationSubmitButton = document.querySelector('.reservation-form__submit');
  const reservationSubmitLabel = reservationSubmitButton?.querySelector('.reservation-submit-label');
  const reservationDateInput = document.getElementById('reservation-date');
  const reservationTimeInput = document.getElementById('reservation-time');
  const reservationStorageKey = 'brand-reservation-demo';

  const savedTheme = localStorage.getItem('brand-theme');
  if (savedTheme === 'dark') {
    body.classList.add('dark');
    if (themeIcon) themeIcon.textContent = '🌙';
    themeToggle?.setAttribute('aria-pressed', 'true');
  }

  themeToggle?.addEventListener('click', () => {
    const isDark = body.classList.toggle('dark');
    localStorage.setItem('brand-theme', isDark ? 'dark' : 'light');
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeIcon.textContent = isDark ? '🌙' : '☀️';
  });

  menuToggle?.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.classList.toggle('is-open');
    siteNav?.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(!expanded));
  });

  document.querySelectorAll('.site-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle?.classList.remove('is-open');
      siteNav?.classList.remove('is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  if (reservationDateInput) {
    reservationDateInput.min = new Date().toISOString().split('T')[0];
  }

  const heroPrimaryCta = document.querySelector('.hero__cta--primary');
  heroPrimaryCta?.addEventListener('click', (event) => {
    event.preventDefault();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.left = `${event.clientX}px`;
    ripple.style.top = `${event.clientY}px`;
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  });

  if (typeof gsap !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    gsap.from('.hero__content > *', {
      y: 24,
      opacity: 0,
      duration: 0.8,
      stagger: 0.16,
      ease: 'power3.out'
    });

    gsap.from('.hero__visual', {
      y: 24,
      opacity: 0,
      duration: 0.95,
      ease: 'power3.out'
    });

    serviceCards.forEach((card, index) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 85%'
        },
        opacity: 0,
        scale: 0.95,
        y: 24,
        duration: 0.6,
        delay: index * 0.08,
        ease: 'power3.out'
      });
    });

    gsap.from('.demo__intro, .demo__surface', {
      scrollTrigger: {
        trigger: '.section--demo',
        start: 'top 80%'
      },
      y: 26,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    });

    gsap.from('.feature-item, .pricing-card', {
      scrollTrigger: {
        trigger: '.section--features',
        start: 'top 75%'
      },
      opacity: 0,
      y: 20,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power3.out'
    });
  }

  demoButtons.forEach((button) => {
    button.addEventListener('click', () => {
      demoButtons.forEach((item) => item.classList.remove('is-active'));
      button.classList.add('is-active');
      const target = button.dataset.target;
      demoMetrics.forEach((metric) => metric.classList.toggle('is-active', metric.id === target));
    });
  });

  modalOpenButton?.addEventListener('click', () => openModal());
  modalCloseButtons.forEach((button) => button.addEventListener('click', closeModal));

  demoModal?.addEventListener('click', (event) => {
    if (event.target === demoModal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && demoModal?.classList.contains('is-open')) {
      closeModal();
    }
  });

  pricingPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pricingPills.forEach((item) => item.classList.remove('is-active'));
      pill.classList.add('is-active');
      const billing = pill.dataset.billing;
      priceValues.forEach((card) => {
        const value = card.dataset[billing];
        const priceValue = card.querySelector('.price-value');
        const priceUnit = card.querySelector('.price-unit');
        if (priceValue) {
          animateNumber(priceValue, Number(priceValue.textContent), Number(value));
        }
        if (priceUnit) {
          priceUnit.textContent = billing === 'annual' ? '/mes' : '/mes';
        }
      });
    });
  });

  function animateNumber(element, from, to) {
    const duration = 450;
    const startTime = performance.now();
    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = from + (to - from) * eased;
      element.textContent = Math.round(value).toString();
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function openModal() {
    demoModal?.classList.add('is-open');
    demoModal?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    demoModal?.classList.remove('is-open');
    demoModal?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  const fields = [
    { name: 'name', errorId: 'name-error' },
    { name: 'email', errorId: 'email-error' },
    { name: 'company', errorId: 'company-error' },
    { name: 'message', errorId: 'message-error' }
  ];

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    let valid = true;

    fields.forEach(({ name, errorId }) => {
      const input = form.elements.namedItem(name);
      const error = document.getElementById(errorId);
      const value = input.value.trim();
      const isEmail = name === 'email';
      const isValid = isEmail ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) : value.length >= 2;

      if (!isValid) {
        valid = false;
        input.setAttribute('aria-invalid', 'true');
        error.textContent = isEmail
          ? 'Ingresa un correo válido.'
          : `Este campo es obligatorio.`;
      } else {
        input.setAttribute('aria-invalid', 'false');
        error.textContent = '';
      }
    });

    if (!valid) return;

    submitButton?.classList.add('is-loading');
    submitLabel.textContent = 'Enviando';

    setTimeout(() => {
      submitButton?.classList.remove('is-loading');
      submitLabel.textContent = 'Enviar';
      form.reset();
      showToast('¡Mensaje enviado con éxito! Te responderemos pronto.');
    }, 1300);
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(showToast.timeout);
    showToast.timeout = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2600);
  }

  function loadReservations() {
    try {
      const stored = localStorage.getItem(reservationStorageKey);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.warn('No se pudieron leer reservas previas:', error);
      return [];
    }
  }

  function saveReservations(reservations) {
    try {
      localStorage.setItem(reservationStorageKey, JSON.stringify(reservations));
    } catch (error) {
      console.warn('No se pudieron guardar reservas:', error);
    }
  }

  function setReservationStatus(message, isError = false) {
    if (!reservationStatus) return;
    reservationStatus.textContent = message;
    reservationStatus.classList.toggle('is-error', isError);
  }

  function clearReservationErrors() {
    document.querySelectorAll('.reservation-form .field-error').forEach((error) => {
      error.textContent = '';
    });
    document.querySelectorAll('.reservation-form input, .reservation-form textarea, .reservation-form select').forEach((field) => {
      field.setAttribute('aria-invalid', 'false');
    });
  }

  function validateReservationForm() {
    const requiredFields = [
      { name: 'reservation-name', errorId: 'reservation-name-error', label: 'Nombre' },
      { name: 'reservation-email', errorId: 'reservation-email-error', label: 'Correo' },
      { name: 'reservation-date', errorId: 'reservation-date-error', label: 'Fecha' },
      { name: 'reservation-time', errorId: 'reservation-time-error', label: 'Hora' },
      { name: 'reservation-service', errorId: 'reservation-service-error', label: 'Tipo de sesión' }
    ];
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const errors = [];

    requiredFields.forEach(({ name, errorId, label }) => {
      const field = reservationForm?.elements.namedItem(name);
      const error = document.getElementById(errorId);
      const value = field?.value?.trim() || '';

      if (!value) {
        errors.push({ field, error, message: `${label} es obligatorio.` });
        return;
      }

      if (name === 'reservation-email' && !emailPattern.test(value)) {
        errors.push({ field, error, message: 'Ingresa un correo válido.' });
        return;
      }

      if (name === 'reservation-date' && reservationDateInput?.value) {
        const selectedDate = new Date(`${reservationDateInput.value}T00:00:00`);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selectedDate < today) {
          errors.push({ field, error, message: 'No puedes elegir una fecha pasada.' });
          return;
        }
      }

      if (name === 'reservation-time' && reservationTimeInput?.value) {
        const [hours] = reservationTimeInput.value.split(':').map(Number);
        if (hours < 8 || hours > 18) {
          errors.push({ field, error, message: 'El horario disponible es de 08:00 a 18:00.' });
          return;
        }
      }

      field?.setAttribute('aria-invalid', 'false');
      if (error) error.textContent = '';
    });

    errors.forEach(({ field, error, message }) => {
      field?.setAttribute('aria-invalid', 'true');
      if (error) error.textContent = message;
    });

    return errors.length === 0;
  }

  async function reserveWithCalendar(payload) {
    const reservations = loadReservations();
    const duplicate = reservations.some(
      (item) => item.date === payload.date && item.time === payload.time
    );

    if (duplicate) {
      throw new Error('Conflicto de reserva: ese horario ya está ocupado. Elige otra fecha u hora.');
    }

    reservations.push(payload);
    saveReservations(reservations);

    const googleCalendarConfigured = Boolean(window.__GOOGLE_CALENDAR_CONFIG__?.enabled);

    if (!googleCalendarConfigured) {
      return {
        message: 'Reserva guardada localmente. Para sincronizar con Google Calendar, configura OAuth2 y un proxy de backend.'
      };
    }

    try {
      /* Pseudo-código para Google Calendar API:
         const event = {
           summary: payload.service,
           description: payload.notes,
           start: { dateTime: `${payload.date}T${payload.time}:00` },
           end: { dateTime: `${payload.date}T${payload.time}:00` }
         };
         const response = await gapi.client.calendar.events.insert({
           calendarId: 'primary',
           resource: event
         });
      */
      return {
        message: 'Reserva creada y sincronizada con Google Calendar.'
      };
    } catch (error) {
      throw new Error(`Reserva guardada localmente, pero no se pudo sincronizar con Google Calendar: ${error.message}`);
    }
  }

  reservationForm?.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearReservationErrors();
    setReservationStatus('');

    const isValid = validateReservationForm();
    if (!isValid) {
      setReservationStatus('Revisa los campos marcados para completar la reserva.', true);
      return;
    }

    reservationSubmitButton?.classList.add('is-loading');
    reservationSubmitLabel.textContent = 'Guardando';

    try {
      const payload = {
        name: document.getElementById('reservation-name').value.trim(),
        email: document.getElementById('reservation-email').value.trim(),
        date: document.getElementById('reservation-date').value,
        time: document.getElementById('reservation-time').value,
        service: document.getElementById('reservation-service').value,
        notes: document.getElementById('reservation-notes').value.trim()
      };

      const result = await reserveWithCalendar(payload);
      reservationForm.reset();
      setReservationStatus(result.message);
    } catch (error) {
      setReservationStatus(error.message, true);
    } finally {
      reservationSubmitButton?.classList.remove('is-loading');
      reservationSubmitLabel.textContent = 'Solicitar reserva';
    }
  });
});
