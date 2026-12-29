const button = document.getElementById('copy');
const status = document.getElementById('status');

button.hidden = false;
button.addEventListener('click', async () => {
  const email = button.dataset.email;
  status.textContent = '';
  try {
    await navigator.clipboard.writeText(email);
    status.textContent = 'Email address copied.';
  } catch (error) {
    status.textContent = 'Could not copy. The address is ' + email + '.';
  }
});
