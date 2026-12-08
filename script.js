const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.navigation');

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  menuButton.textContent = isOpen ? '×' : '☰';
});

navigation.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    menuButton.textContent = '☰';
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('enquiry-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const fields = [
    'Hello Function Unique Pictures, I would like to make a photography enquiry.',
    '',
    `Name: ${form.get('name')}`,
    `Contact number: ${form.get('phone') || 'Not provided'}`,
    `Enquiry: ${form.get('type')}`,
    `Event date: ${form.get('date') || 'Not confirmed'}`,
    `Details: ${form.get('message') || 'I would like to discuss the details.'}`
  ];
  const url = `https://wa.me/27786640399?text=${encodeURIComponent(fields.join('\n'))}`;
  window.open(url, '_blank', 'noopener,noreferrer');
});