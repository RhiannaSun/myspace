document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('contact-button').addEventListener('click', async () => {
  const status = document.getElementById('status');
  try {
    await navigator.clipboard.writeText('Email me at: [your email address]');
    status.textContent = 'Contact template copied. Replace the placeholder with your email.';
  } catch {
    status.textContent = 'Contact template: Email me at [your email address]';
  }
});
