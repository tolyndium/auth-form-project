const HARDCODED = { login: 'admin', password: 'password123' };

const form           = document.getElementById('authForm');
const loginInput     = document.getElementById('login');
const passwordInput  = document.getElementById('password');
const rememberCheck  = document.getElementById('remember');
const submitBtn      = document.getElementById('submitBtn');
const loginError     = document.getElementById('loginError');
const passwordError  = document.getElementById('passwordError');
const globalMessage  = document.getElementById('globalMessage');

// Именованная — для читаемости и отладки
function validateLogin(value) {
  if (!value.trim()) return 'Введите логин';
  if (value.length < 3) return 'Логин должен быть не менее 3 символов';
  return '';
}

// Стрелочная — короткая, как валидатор-предикат
const validatePassword = (value) => {
  if (!value) return 'Введите пароль';
  if (value.length < 8) return 'Пароль должен быть не менее 8 символов';
  if (!/\d/.test(value) || !/[a-zA-Z]/.test(value)) return 'Пароль должен содержать буквы и цифры';
  return '';
};

loginInput.addEventListener('input', () => {
  const err = validateLogin(loginInput.value);
  loginError.textContent = err;
  loginInput.setAttribute('aria-invalid', err ? 'true' : 'false');
});

passwordInput.addEventListener('input', () => {
  const err = validatePassword(passwordInput.value);
  passwordError.textContent = err;
  passwordInput.setAttribute('aria-invalid', err ? 'true' : 'false');
});

function saveSession(login) {
  if (rememberCheck.checked) localStorage.setItem('savedLogin', login);
  else localStorage.removeItem('savedLogin');
}

function restoreSession() {
  const saved = localStorage.getItem('savedLogin');
  if (saved) { loginInput.value = saved; rememberCheck.checked = true; }
}
restoreSession();

function handleSubmit(e) {
  e.preventDefault();

  const loginErr = validateLogin(loginInput.value);
  const passErr  = validatePassword(passwordInput.value);

  loginError.textContent = loginErr;
  passwordError.textContent = passErr;
  loginInput.setAttribute('aria-invalid', loginErr ? 'true' : 'false');
  passwordInput.setAttribute('aria-invalid', passErr ? 'true' : 'false');

  if (loginErr || passErr) {
    globalMessage.textContent = 'Исправьте ошибки в форме';
    globalMessage.className = 'auth-form__message auth-form__message--error';
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Загрузка…';

  setTimeout(() => {
    if (loginInput.value === HARDCODED.login &&
        passwordInput.value === HARDCODED.password) {
      saveSession(loginInput.value);
      globalMessage.textContent = 'Успешный вход!';
      globalMessage.className = 'auth-form__message auth-form__message--success';
      triggerConfetti();
    } else {
      globalMessage.textContent = 'Неверный логин или пароль';
      globalMessage.className = 'auth-form__message auth-form__message--error';
    }
    submitBtn.disabled = false;
    submitBtn.textContent = 'Войти';
  }, 800);
}
form.addEventListener('submit', handleSubmit);

// Конфетти-пасхалка
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let particles = [];
function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
resize();
window.addEventListener('resize', resize);

function triggerConfetti() {
  for (let i = 0; i < 100; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: -10,
      vx: (Math.random() - 0.5) * 4,
      vy: Math.random() * 3 + 2,
      color: `hsl(${Math.random() * 360},100%,60%)`,
      size: Math.random() * 6 + 3,
    });
  }
  animate();
}
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    p.x += p.vx; p.y += p.vy; p.vy += 0.05;
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.size, p.size);
    if (p.y > canvas.height) particles.splice(i, 1);
  });
  if (particles.length) requestAnimationFrame(animate);
}