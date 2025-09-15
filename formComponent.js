export function createFormComponent() {
  const form = document.createElement('form');
  const nameLabel = document.createElement('label');
  nameLabel.textContent = 'Name: ';
  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.name = 'name';

  const nameError = document.createElement('span');
  nameError.style.color = 'red';

  const emailLabel = document.createElement('label');
  emailLabel.textContent = 'Email: ';
  const emailInput = document.createElement('input');
  emailInput.type = 'email';
  emailInput.name = 'email';

  const emailError = document.createElement('span');
  emailError.style.color = 'red';

  const submitBtn = document.createElement('button');
  submitBtn.textContent = 'Submit';
  submitBtn.type = 'submit';
  nameInput.addEventListener('blur', () => {
    if (!nameInput.value.trim()) {
      nameError.textContent = 'Name is required.';
    } else {
      nameError.textContent = '';
    }
  });

  emailInput.addEventListener('blur', () => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailInput.value.trim()) {
      emailError.textContent = 'Email is required.';
    } else if (!regex.test(emailInput.value)) {
      emailError.textContent = 'Invalid email format.';
    } else {
      emailError.textContent = '';
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault(); 
    nameInput.dispatchEvent(new Event('blur'));
    emailInput.dispatchEvent(new Event('blur'));

    if (!nameError.textContent && !emailError.textContent) {
      alert('Form submitted successfully!');
    } else {
      alert('Please fix the errors.');
    }
  });
  form.appendChild(nameLabel);
  form.appendChild(nameInput);
  form.appendChild(nameError);
  form.appendChild(document.createElement('br'));

  form.appendChild(emailLabel);
  form.appendChild(emailInput);
  form.appendChild(emailError);
  form.appendChild(document.createElement('br'));

  form.appendChild(submitBtn);

  return form;
}
