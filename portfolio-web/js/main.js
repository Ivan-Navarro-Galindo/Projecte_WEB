/* ===========================
   PIXELCRAFT – MAIN JS
   =========================== */

// ── NAVBAR SCROLL ──────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar?.classList.toggle('scrolled', window.scrollY > 20);
});

// ── HAMBURGER MENU ─────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
hamburger?.addEventListener('click', () => {
  navLinks?.classList.toggle('open');
});
document.addEventListener('click', (e) => {
  if (!navbar?.contains(e.target)) navLinks?.classList.remove('open');
});

// ── SESSION MANAGEMENT ─────────────────────────────────────
const USERS = [
  { email: 'admin@pixelcraft.com', password: 'admin123', name: 'Admin' }
];

function getSession() {
  try { return JSON.parse(sessionStorage.getItem('pc_user')); } catch { return null; }
}
function setSession(user) {
  sessionStorage.setItem('pc_user', JSON.stringify(user));
}
function clearSession() {
  sessionStorage.removeItem('pc_user');
}

function updateNavAuth() {
  const user    = getSession();
  const btnLogin  = document.getElementById('nav-login-btn');
  const btnLogout = document.getElementById('nav-logout-btn');
  if (!btnLogin || !btnLogout) return;
  if (user) {
    btnLogin.style.display  = 'none';
    btnLogout.style.display = 'inline-block';
    btnLogout.textContent   = `Salir (${user.name})`;
  } else {
    btnLogin.style.display  = 'inline-block';
    btnLogout.style.display = 'none';
  }
}

function logout() {
  clearSession();
  showToast('Has cerrado sesión correctamente.');
  setTimeout(() => { window.location.href = 'index.html'; }, 1200);
}

// ── LOGIN ───────────────────────────────────────────────────
function handleLogin() {
  const email    = document.getElementById('email')?.value.trim();
  const password = document.getElementById('password')?.value;
  const errorEl  = document.getElementById('login-error');
  const successEl = document.getElementById('login-success');

  if (!email || !password) {
    showFormError(errorEl, 'Por favor rellena todos los campos.');
    return;
  }

  const match = USERS.find(u => u.email === email && u.password === password);
  if (!match) {
    showFormError(errorEl, 'Correo o contraseña incorrectos. Prueba con admin@pixelcraft.com / admin123');
    return;
  }

  hideFormMessage(errorEl);
  showFormSuccess(successEl, `¡Bienvenido, ${match.name}! Redirigiendo...`);
  setSession({ email: match.email, name: match.name });
  setTimeout(() => { window.location.href = 'index.html'; }, 1400);
}

// ── CONTACT FORM ────────────────────────────────────────────
function handleContact() {
  const nombre   = document.getElementById('nombre')?.value.trim();
  const apellido = document.getElementById('apellido')?.value.trim();
  const email    = document.getElementById('contact-email')?.value.trim();
  const mensaje  = document.getElementById('mensaje')?.value.trim();
  const privacidad = document.getElementById('privacidad')?.checked;
  const errorEl  = document.getElementById('form-error');
  const successEl = document.getElementById('form-success');

  if (!nombre || !apellido || !email || !mensaje) {
    showFormError(errorEl, 'Por favor rellena todos los campos obligatorios (*).');
    return;
  }
  if (!isValidEmail(email)) {
    showFormError(errorEl, 'Introduce un correo electrónico válido.');
    return;
  }
  if (!privacidad) {
    showFormError(errorEl, 'Debes aceptar la política de privacidad.');
    return;
  }

  // Simulate send
  hideFormMessage(errorEl);
  showFormSuccess(successEl, '¡Mensaje enviado! Te contactamos en menos de 24 horas. 🎉');
  document.getElementById('contact-form')?.reset();
}

// ── PROJECT FILTER ──────────────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(card => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !show);
    });
  });
});

// ── HELPERS ─────────────────────────────────────────────────
function showFormError(el, msg) {
  if (!el) return;
  el.textContent = msg;
  el.style.display = 'block';
}
function showFormSuccess(el, msg) {
  if (!el) return;
  el.textContent = msg;
  el.style.display = 'block';
}
function hideFormMessage(el) {
  if (!el) return;
  el.style.display = 'none';
}
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

// ── INIT ────────────────────────────────────────────────────
updateNavAuth();
