
// Smooth scroll handled by CSS. This JS handles form demo + validation.
const form = document.querySelector('#contact-form');
const notice = document.querySelector('#form-notice');

function validateEmail(email){
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if(form){
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const name = fd.get('name')?.trim();
    const email = fd.get('email')?.trim();
    const message = fd.get('message')?.trim();
    const agree = fd.get('agree');

    let errors = [];
    if(!name) errors.push('Please enter your name.');
    if(!email || !validateEmail(email)) errors.push('Please use a valid email.');
    if(!message) errors.push('Please add a short message.');
    if(!agree) errors.push('Please confirm you agree to be contacted.');

    if(errors.length){
      notice.textContent = errors[0];
      notice.classList.add('show');
      notice.setAttribute('aria-live','polite');
      notice.style.borderColor = 'color-mix(in oklab, crimson 45%, transparent)';
      notice.style.background = 'color-mix(in oklab, crimson 12%, white)';
      notice.style.color = 'color-mix(in oklab, crimson 60%, black)';
      return;
    }

    // Demo success (no backend). Simulate an async call.
    notice.textContent = 'Thanks! Your message was sent. I will reply within 24 hours.';
    notice.classList.add('show');
    notice.setAttribute('aria-live','polite');
    form.reset();
  });
}
