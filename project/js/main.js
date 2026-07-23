document.addEventListener('DOMContentLoaded', () => {
  const themeButtons = document.querySelectorAll('.theme-toggle');
  const body = document.body;
  const storedTheme = localStorage.getItem('workspace-theme');

  if (storedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeButtons.forEach((button) => {
      button.textContent = 'Modo claro';
      button.setAttribute('aria-pressed', 'true');
    });
  }

  themeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const isDark = body.classList.toggle('dark-mode');
      button.textContent = isDark ? 'Modo claro' : 'Modo oscuro';
      button.setAttribute('aria-pressed', String(isDark));
      localStorage.setItem('workspace-theme', isDark ? 'dark' : 'light');
      themeButtons.forEach((btn) => {
        btn.textContent = isDark ? 'Modo claro' : 'Modo oscuro';
        btn.setAttribute('aria-pressed', String(isDark));
      });
    });
  });

  const reservationForm = document.querySelector('.reservation-form');
  if (reservationForm) {
    initReservationForm(reservationForm);
  }

  const contactForm = document.querySelector('.contact-form');
  if (contactForm) {
    initContactForm(contactForm);
  }
});

function initReservationForm(form) {
  const reservationStatus = document.getElementById('reservation-status');
  const submitButton = form.querySelector('.reservation-form__submit');
  const submitLabel = submitButton.querySelector('.reservation-submit-label');
  const storageKey = 'workspace-reservations';

  if (document.getElementById('reservation-date')) {
    document.getElementById('reservation-date').min = new Date().toISOString().split('T')[0];
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearErrors(form);
    setStatus(reservationStatus, 'Procesando reserva...');

    const valid = validateReservationForm(form);
    if (!valid) {
      setStatus(reservationStatus, 'Corrige los errores antes de continuar.', true);
      return;
    }

    submitButton.classList.add('is-loading');
    submitLabel.textContent = 'Guardando';

    const payload = {
      name: form.elements['reservation-name'].value.trim(),
      email: form.elements['reservation-email'].value.trim(),
      date: form.elements['reservation-date'].value,
      time: form.elements['reservation-time'].value,
      service: form.elements['reservation-service'].value,
      notes: form.elements['reservation-notes'].value.trim()
    };

    try {
      const reservations = loadReservations(storageKey);
      if (reservations.some((event) => event.date === payload.date && event.time === payload.time)) {
        throw new Error('Conflicto de reserva: ese horario ya está ocupado. Elige otra fecha u hora.');
      }

      reservations.push(payload);
      saveReservations(storageKey, reservations);
      setStatus(reservationStatus, 'Reserva guardada localmente. Configura Google OAuth para sincronizar con Calendar.');
      form.reset();
    } catch (error) {
      setStatus(reservationStatus, error.message, true);
    } finally {
      submitButton.classList.remove('is-loading');
      submitLabel.textContent = 'Reservar';
    }
  });
}

function initContactForm(form) {
  const submitButton = form.querySelector('.contact-form__submit');
  const submitLabel = submitButton.querySelector('.submit-label');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors(form);
    const valid = validateContactForm(form);
    if (!valid) return;

    submitButton.classList.add('is-loading');
    submitLabel.textContent = 'Enviando';
    setTimeout(() => {
      submitButton.classList.remove('is-loading');
      submitLabel.textContent = 'Enviar consulta';
      form.reset();
      alert('Gracias. Tu consulta ha sido enviada correctamente.');
    }, 1200);
  });
}

function validateContactForm(form) {
  const fields = [
    { name: 'name', label: 'Nombre' },
    { name: 'email', label: 'Correo', pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
    { name: 'empresa', label: 'Empresa' },
    { name: 'mensaje', label: 'Mensaje' }
  ];
  let valid = true;

  fields.forEach((fieldConfig) => {
    const field = form.elements[fieldConfig.name];
    const error = document.getElementById(`${fieldConfig.name}-error`);
    const value = field.value.trim();

    if (!value) {
      valid = false;
      field.setAttribute('aria-invalid', 'true');
      error.textContent = `${fieldConfig.label} es obligatorio.`;
      return;
    }

    if (fieldConfig.pattern && !fieldConfig.pattern.test(value)) {
      valid = false;
      field.setAttribute('aria-invalid', 'true');
      error.textContent = `Ingresa un correo válido.`;
    }
  });

  return valid;
}

function validateReservationForm(form) {
  const fields = [
    { name: 'reservation-name', label: 'Nombre' },
    { name: 'reservation-email', label: 'Correo', pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
    { name: 'reservation-date', label: 'Fecha' },
    { name: 'reservation-time', label: 'Hora' },
    { name: 'reservation-service', label: 'Tipo de sesión' }
  ];
  let valid = true;

  fields.forEach((fieldConfig) => {
    const field = form.elements[fieldConfig.name];
    const error = document.getElementById(`${fieldConfig.name}-error`);
    const value = field.value.trim();

    if (!value) {
      valid = false;
      field.setAttribute('aria-invalid', 'true');
      error.textContent = `${fieldConfig.label} es obligatorio.`;
      return;
    }

    if (fieldConfig.name === 'reservation-date') {
      const selected = new Date(value + 'T00:00:00');
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected < today) {
        valid = false;
        field.setAttribute('aria-invalid', 'true');
        error.textContent = 'No puedes elegir una fecha pasada.';
      }
    }

    if (fieldConfig.name === 'reservation-time') {
      const [hours] = value.split(':').map(Number);
      if (hours < 8 || hours > 18) {
        valid = false;
        field.setAttribute('aria-invalid', 'true');
        error.textContent = 'El horario disponible es de 08:00 a 18:00.';
      }
    }

    if (fieldConfig.pattern && !fieldConfig.pattern.test(value)) {
      valid = false;
      field.setAttribute('aria-invalid', 'true');
      error.textContent = `Ingresa un correo válido.`;
    }
  });

  return valid;
}

function clearErrors(form) {
  form.querySelectorAll('.field-error').forEach((error) => {
    error.textContent = '';
  });
  form.querySelectorAll('input, textarea, select').forEach((field) => {
    field.setAttribute('aria-invalid', 'false');
  });
}

function setStatus(container, message, isError = false) {
  if (!container) return;
  container.textContent = message;
  container.classList.toggle('is-error', isError);
}

function loadReservations(key) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveReservations(key, items) {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch (error) {
    console.warn('No se pudo guardar la reserva', error);
  }
}
