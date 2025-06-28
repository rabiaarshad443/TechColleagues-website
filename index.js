document.getElementById('form').addEventListener('submit', (e) => {
  e.preventDefault();

  const firstName = document.getElementById('firstName');
  const lastName = document.getElementById('lastName');
  const email = document.getElementById('Email');
  const country = document.getElementById('country');
  const interest = document.getElementById('interest');

  if (validateInputs({ firstName, lastName, email, country, interest })) {
    alert("Form 1 submitted successfully");

    firstName.value = '';
    lastName.value = '';
    email.value = '';
    country.value = '';
    interest.value = '';
  } else {
    console.log("Form 1 submission failed");
  }
});

document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();

  const firstName = document.getElementById('fname');
  const lastName = document.getElementById('lname');
  const email = document.getElementById('userEmail');
  const country = document.getElementById('userCountry');
  const interest = document.getElementById('userInterest');

  if (validateInputs({ firstName, lastName, email, country, interest })) {
    alert("Form 2 submitted successfully");

    firstName.value = '';
    lastName.value = '';
    email.value = '';
    country.value = '';
    interest.value = '';
  } else {
    console.log("Form 2 submission failed");
  }
});

const allInputs = [
  'firstName', 'lastName', 'Email', 'country', 'interest',
  'fname', 'lname', 'userEmail', 'userCountry', 'userInterest'
];

allInputs.forEach(id => {
  const input = document.getElementById(id);
  if (input) {
    input.addEventListener('input', function () {
      if (this.value.trim() !== '') {
        setSuccess(this);
      }else{
        setError()
      }
    });
  }
});

const isValidEmail = (emailValue) => {
  return /\S+@\S+\.\S+/.test(emailValue);
};

const setError = (element, message) => {
  const inputControl = element.parentElement;
  const errorDisplay = inputControl.querySelector('.error');
  if (errorDisplay) {
    errorDisplay.innerText = message;
    inputControl.classList.add('error');
    inputControl.classList.remove('success');
  }
};

const setSuccess = (element) => {
  const inputControl = element.parentElement;
  const errorDisplay = inputControl.querySelector('.error');
  if (errorDisplay) {
    errorDisplay.innerText = '';
    inputControl.classList.add('success');
    inputControl.classList.remove('error');
  }
};

const validateInputs = ({ firstName, lastName, email, country, interest }) => {
  let isValid = true;

  const firstNameVal = firstName.value.trim();
  const lastNameVal = lastName.value.trim();
  const emailVal = email.value.trim();
  const countryVal = country.value.trim();
  const interestVal = interest.value.trim();

  if (firstNameVal === '') {
    setError(firstName, 'First name is required');
    isValid = false;
  } else {
    setSuccess(firstName);
  }

  if (lastNameVal === '') {
    setError(lastName, 'Last name is required');
    isValid = false;
  } else {
    setSuccess(lastName);
  }

  if (emailVal === '') {
    setError(email, 'Email is required');
    isValid = false;
  } else if (!isValidEmail(emailVal)) {
    setError(email, 'Enter a valid email');
    isValid = false;
  } else {
    setSuccess(email);
  }

  if (countryVal === '') {
    setError(country, 'Country is required');
    isValid = false;
  } else {
    setSuccess(country);
  }

  if (interestVal === '') {
    setError(interest, 'Interest is required');
    isValid = false;
  } else {
    setSuccess(interest);
  }

  return isValid;
};
