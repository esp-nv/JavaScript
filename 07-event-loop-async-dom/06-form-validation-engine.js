function validateRegistration({ username, email, password }) {
  const errors = {};

  if (!/^[a-zA-Z0-9]{3,}$/.test(username.trim())) {
    errors.username = "Username must be at least 3 alphanumeric characters.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (password.length < 8 || !/\d/.test(password)) {
    errors.password = "Password must be at least 8 characters and contain a digit.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

function initRegistrationForm() {
  const form = document.querySelector("#register-form");
  const statusBox = document.querySelector("#form-status");

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const payload = {
      username: String(formData.get("username") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
    };

    const { isValid, errors } = validateRegistration(payload);

    // Изчистване на стари съобщения
    form.querySelectorAll(".error-msg").forEach((el) => (el.textContent = ""));

    if (!isValid) {
      for (const [field, message] of Object.entries(errors)) {
        const errorSpan = form.querySelector(`[data-error-for="${field}"]`);
        if (errorSpan) errorSpan.textContent = message;
      }
      if (statusBox) statusBox.textContent = "Please fix the errors above.";
      return;
    }

    if (statusBox) statusBox.textContent = "Registration successful!";
    form.reset();
  });
}

if (typeof document !== "undefined") {
  initRegistrationForm();
}
