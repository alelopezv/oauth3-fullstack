const registerForm = document.getElementById("registerForm");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const nombresInput = document.getElementById("nombres");
const apellidosInput = document.getElementById("apellidos");

const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const nombresError = document.getElementById("nombresError");
const apellidosError = document.getElementById("apellidosError");

const formMessage = document.getElementById("formMessage");
const submitBtn = document.getElementById("submitBtn");

const REGISTER_URL = "http://localhost:8000/api/auth/register/";

function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email.trim());
}

function setError(input, errorElement, message) {
  input.classList.add("input-error");
  errorElement.textContent = message;
}

function clearError(input, errorElement) {
  input.classList.remove("input-error");
  errorElement.textContent = "";
}

function setFormMessage(message, type = "") {
  formMessage.textContent = message;
  formMessage.classList.remove("success", "error");
  if (type) formMessage.classList.add(type);
}

function validateForm() {
  let isValid = true;

  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();
  const nombres = nombresInput.value.trim();
  const apellidos = apellidosInput.value.trim();

  clearError(emailInput, emailError);
  clearError(passwordInput, passwordError);
  clearError(nombresInput, nombresError);
  clearError(apellidosInput, apellidosError);

  if (!nombres) {
    setError(nombresInput, nombresError, "Los nombres son obligatorios.");
    isValid = false;
  }

  if (!apellidos) {
    setError(apellidosInput, apellidosError, "Los apellidos son obligatorios.");
    isValid = false;
  }

  if (!email) {
    setError(emailInput, emailError, "El correo es obligatorio.");
    isValid = false;
  } else if (!validateEmail(email)) {
    setError(emailInput, emailError, "Correo inválido.");
    isValid = false;
  }

  if (!password) {
    setError(passwordInput, passwordError, "La contraseña es obligatoria.");
    isValid = false;
  } else if (password.length < 8) {
    setError(passwordInput, passwordError, "Mínimo 8 caracteres.");
    isValid = false;
  }

  return isValid;
}

function extractBackendError(data) {
  if (!data) return "No se pudo registrar.";

  if (typeof data.detail === "string") return data.detail;

  // errores tipo serializer Django
  for (let key in data) {
    if (Array.isArray(data[key])) {
      return data[key][0];
    }
  }

  return "Error al registrar usuario.";
}

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!validateForm()) {
    setFormMessage("Revisa los campos.", "error");
    return;
  }

  submitBtn.disabled = true;
  setFormMessage("Registrando usuario...");

  const payload = {
    email: emailInput.value.trim(),
    password: passwordInput.value.trim(),
    nombres: nombresInput.value.trim(),
    apellidos: apellidosInput.value.trim(),
  };

  try {
    const response = await fetch(REGISTER_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      setFormMessage(extractBackendError(data), "error");
      return;
    }

    setFormMessage(
      data.message || "Usuario registrado correctamente. Redirigiendo...",
      "success"
    );

    // opcional: auto login o redirigir
    setTimeout(() => {
      window.location.href = "../index.html";
    }, 3000);

  } catch (error) {
    console.error(error);
    setFormMessage("Error de conexión con el servidor.", "error");
  } finally {
    submitBtn.disabled = false;
  }
});