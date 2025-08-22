let currentSlide = 0;
const slides = document.querySelectorAll(".slide"); 

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) {
      slide.classList.add("active");
    }
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

// Autoplay every 3 seconds
setInterval(nextSlide, 3000);
// --- POPUP FUNCTIONS ---
function openForm() {
  document.getElementById("signup-popup").style.display = "flex";
}

function closeForm(id) {
  document.getElementById(id).style.display = "none";
}

function switchToLogin() {
  closeForm("signup-popup");
  document.getElementById("login-popup").style.display = "flex";
}

function switchToSignup() {
  closeForm("login-popup");
  document.getElementById("signup-popup").style.display = "flex";
}

// Close popup if clicking outside content
window.addEventListener('click', function(e) {
  const signupPopup = document.getElementById("signup-popup");
  const loginPopup = document.getElementById("login-popup");
  if (e.target === signupPopup) closeForm("signup-popup");
  if (e.target === loginPopup) closeForm("login-popup");
});

// --- VALIDATION FUNCTIONS (shared) ---
function setErrorFor(input, message) {
  const formControl = input.parentElement;
  const small = formControl.querySelector('small');
  formControl.className = 'form-control error';
  small.innerText = message;
}

function setSuccessFor(input) {
  const formControl = input.parentElement;
  formControl.className = 'form-control success';
}
 
function isEmail(email) {
  return /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(email);
}

// --- SIGNUP VALIDATION ---
const signupForm = document.getElementById('signup-form');
const signupName = document.getElementById('signup-name');
const signupEmail = document.getElementById('signup-email');
const signupPassword = document.getElementById('signup-password');
const signupPassword2 = document.getElementById('signup-password2');

signupForm.addEventListener('submit', function(e) {
  e.preventDefault();
  checkSignupInputs();
});

function checkSignupInputs() {
  const nameValue = signupName.value.trim();
  const emailValue = signupEmail.value.trim();
  const passValue = signupPassword.value.trim();
  const pass2Value = signupPassword2.value.trim();

  if (nameValue === '') {
    setErrorFor(signupName, 'Name cannot be blank');
  } else {
    setSuccessFor(signupName);
  }

  if (emailValue === '') {
    setErrorFor(signupEmail, 'Email cannot be blank');
  } else if (!isEmail(emailValue)) {
    setErrorFor(signupEmail, 'Not a valid email');
  } else {
    setSuccessFor(signupEmail);
  }

  if (passValue === '') {
    setErrorFor(signupPassword, 'Password cannot be blank');
  } else {
    setSuccessFor(signupPassword);
  }

  if (pass2Value === '') {
    setErrorFor(signupPassword2, 'Confirm Password cannot be blank');
  } else if (passValue !== pass2Value) {
    setErrorFor(signupPassword2, 'Passwords do not match');
  } else {
    setSuccessFor(signupPassword2);
  }
}

// --- LOGIN VALIDATION ---
const loginForm = document.getElementById('login-form');
const loginName = document.getElementById('login-name');
const loginPassword = document.getElementById('login-password');

loginForm.addEventListener('submit', function(e) {
  e.preventDefault();
  checkLoginInputs();
});

function checkLoginInputs() {
  const nameValue = loginName.value.trim();
  const passValue = loginPassword.value.trim();

  if (nameValue === '') {
    setErrorFor(loginName, 'Name cannot be blank');
  } else {
    setSuccessFor(loginName);
  }

  if (passValue === '') {
    setErrorFor(loginPassword, 'Password cannot be blank');
  } else {
    setSuccessFor(loginPassword);
  }
}
