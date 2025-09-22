// Botones originales
const sign_in_btn = document.querySelector("#sign-in-btn");
const sign_up_btn = document.querySelector("#sign-up-btn");
const container = document.querySelector(".container");

// Pantallas (formularios)
const views = {
  signin: document.getElementById("view-signin"),
  signup: document.getElementById("view-signup"),
  recover: document.getElementById("view-recover"),
  update: document.getElementById("view-update"),
};

// Función para mostrar pantallas
function showView(name) {
  // Ocultar todo
  Object.values(views).forEach(v => v && v.classList.remove("active"));
  // Mostrar la pedida
  if (views[name]) views[name].classList.add("active");

  // Animación solo entre sign-in y sign-up
  if (name === "signup") {
    container.classList.add("sign-up-mode");
  } else if (name === "signin") {
    container.classList.remove("sign-up-mode");
  } else {
    // Para recover/update sin animación
    container.classList.remove("sign-up-mode");
  }
}

// Botones de panel (animación)
sign_up_btn.addEventListener("click", () => showView("signup"));
sign_in_btn.addEventListener("click", () => showView("signin"));

// Links con data-go (ejemplo: <button data-go="recover">)
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-go]");
  if (!el) return;
  e.preventDefault();
  const target = el.getAttribute("data-go");
  showView(target);
});

// Envío de formularios (DEMO, puedes conectar a backend)
document.addEventListener("submit", (e) => {
  const form = e.target;
  if (!(form instanceof HTMLFormElement)) return;
  e.preventDefault();

  switch (form.id) {
    case "view-signin":
      alert("Login simulado");
      break;
    case "view-signup":
      alert("Registro simulado");
      showView("signin");
      break;
    case "view-recover":
      alert("Si el correo existe, se enviará enlace (simulado)");
      showView("update");
      break;
    case "view-update":
      alert("Contraseña actualizada (simulado)");
      showView("signin");
      break;
  }
});
