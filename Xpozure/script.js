const settings = document.getElementById('settings');
const closeBtn = document.getElementById('close');
const menu = document.getElementById('theme-menu');
const dark = document.getElementById('Dark');
const light = document.getElementById('Light');

settings.addEventListener('click', () => {
  menu.style.display = 'block';
  settings.style.display = 'none';
  closeBtn.style.display = 'inline-block';
});

closeBtn.addEventListener('click', () => {
  menu.style.display = 'none';
  closeBtn.style.display = 'none';
  settings.style.display = 'inline-block';
});

dark.addEventListener('change', () => {
  document.body.classList.add('dark-theme');
});

light.addEventListener('change', () => {
  document.body.classList.remove('dark-theme');
});
localStorage.setItem('theme', 'dark');
localStorage.setItem('theme', 'light');
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark-theme');
  dark.checked = true;
} else {
  light.checked = true;
}
