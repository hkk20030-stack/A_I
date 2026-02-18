/* ===== PARTICLES ===== */
(function createParticles() {
  const container = document.getElementById('particles');
  const count = 30;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 6 + 2;
    const left = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 15;
    const hue = Math.random() > 0.5 ? '200, 100%, 60%' : '260, 80%, 65%';
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${left}%;
      animation-duration:${duration}s;
      animation-delay:-${delay}s;
      background: radial-gradient(circle, hsla(${hue},0.7), transparent);
    `;
    container.appendChild(p);
  }
})();

/* ===== TOGGLE PASSWORD ===== */
function togglePassword() {
  const input = document.getElementById('password');
  const icon = document.getElementById('eyeIcon');
  if (input.type === 'password') {
    input.type = 'text';
    icon.innerHTML = `
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
      <line x1="1" y1="1" x2="23" y2="23"/>
    `;
  } else {
    input.type = 'password';
    icon.innerHTML = `
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
      <circle cx="12" cy="12" r="3"/>
    `;
  }
}

/* ===== FORM VALIDATION & SUBMIT ===== */
const VALID_EMAIL = 'admin@ai-news.com';
const VALID_PASS  = '123456';

document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const emailVal = document.getElementById('email').value.trim();
  const passVal  = document.getElementById('password').value;
  const emailErr = document.getElementById('emailError');
  const passErr  = document.getElementById('passwordError');
  const btn      = document.getElementById('loginBtn');

  // Reset errors
  emailErr.textContent = '';
  passErr.textContent  = '';
  document.getElementById('email').classList.remove('error-input');
  document.getElementById('password').classList.remove('error-input');

  let valid = true;

  if (!emailVal) {
    emailErr.textContent = 'يرجى إدخال البريد الإلكتروني';
    document.getElementById('email').classList.add('error-input');
    valid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
    emailErr.textContent = 'صيغة البريد الإلكتروني غير صحيحة';
    document.getElementById('email').classList.add('error-input');
    valid = false;
  }

  if (!passVal) {
    passErr.textContent = 'يرجى إدخال كلمة المرور';
    document.getElementById('password').classList.add('error-input');
    valid = false;
  } else if (passVal.length < 6) {
    passErr.textContent = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
    document.getElementById('password').classList.add('error-input');
    valid = false;
  }

  if (!valid) return;

  // Show loader
  btn.classList.add('loading');
  btn.disabled = true;

  setTimeout(() => {
    if (emailVal === VALID_EMAIL && passVal === VALID_PASS) {
      // Save session
      sessionStorage.setItem('loggedIn', 'true');
      sessionStorage.setItem('userEmail', emailVal);
      // Redirect
      window.location.href = 'index.html';
    } else {
      btn.classList.remove('loading');
      btn.disabled = false;
      if (emailVal !== VALID_EMAIL) {
        emailErr.textContent = 'البريد الإلكتروني غير صحيح';
        document.getElementById('email').classList.add('error-input');
      } else {
        passErr.textContent = 'كلمة المرور غير صحيحة';
        document.getElementById('password').classList.add('error-input');
      }
    }
  }, 1500);
});

/* ===== INPUT ANIMATION ===== */
document.querySelectorAll('.input-wrapper input').forEach(input => {
  input.addEventListener('focus', () => input.classList.remove('error-input'));
});
