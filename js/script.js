// ПЭЛ-АВТО — скрипты сайта

// Мобильное меню
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
});

// Закрываем меню после выбора пункта (плавная прокрутка задана в CSS: scroll-behavior)
menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// Валидация формы заявки
const form = document.getElementById('request-form');
const statusBox = document.getElementById('form-status');

function setError(input, text) {
  const field = input.closest('.field');
  document.getElementById(input.id + '-error').textContent = text;
  field.classList.toggle('invalid', Boolean(text));
  return !text;
}

function validate() {
  const name = form.elements.name;
  const email = form.elements.email;
  const message = form.elements.message;

  const okName = setError(name, name.value.trim().length < 2 ? 'Введите имя' : '');

  const mail = email.value.trim();
  let mailError = '';
  if (!mail) mailError = 'Введите email';
  else if (!mail.includes('@')) mailError = 'В адресе должен быть символ @';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) mailError = 'Проверьте формат: name@example.ru';
  const okMail = setError(email, mailError);

  const okMsg = setError(message, message.value.trim().length < 5 ? 'Напишите сообщение (минимум 5 символов)' : '');

  return okName && okMail && okMsg;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  statusBox.textContent = '';
  if (!validate()) {
    statusBox.textContent = 'Исправьте ошибки в форме.';
    return;
  }
  // Здесь можно подключить отправку (например, в Telegram-бот или на почту).
  statusBox.textContent = 'Спасибо! Заявка принята, мы свяжемся с вами после подбора.';
  form.reset();
});

// Убираем ошибку при вводе
form.querySelectorAll('input, textarea').forEach((el) => {
  el.addEventListener('input', () => setError(el, ''));
});
