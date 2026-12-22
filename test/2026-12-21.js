const form = document.getElementById('user-input-form');
const input = document.getElementById('user-input');
const convo = document.getElementById('convo');
const buttonPrintLong = document.getElementById('print-long');
const buttonClearConvo = document.getElementById('clear-convo');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) return;

  convo.innerHTML += value + '<br><br>';
  input.value = '';

  convo.scrollTop = convo.scrollHeight;
});

buttonPrintLong.addEventListener('click', (event) => {
  event.preventDefault();
  convo.innerHTML = `
  This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text.<br><br>This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text.<br><br>This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text.<br><br>This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text.<br><br>This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text.<br><br>This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text. This is long example text.<br><br>
  `;
});

buttonClearConvo.addEventListener('click', (event) => {
  event.preventDefault();
  convo.textContent = '';
})