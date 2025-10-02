// ============ FORMULARIO DE CONTACTO ============
const form = document.getElementById("form-cita");
if (form) {
  form.addEventListener("submit", function(e){
    e.preventDefault();
    alert("Gracias por agendar tu cita, pronto nos comunicaremos contigo 😃🦷");
    this.reset();
  });
}

// ============ LOGIN ADMIN ============
const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", function(e){
    e.preventDefault();
    const user = document.getElementById("usuario").value;
    const pass = document.getElementById("clave").value;

    // Usuario y clave fijos (ejemplo simple)
    if(user === "admin" && pass === "1234"){
      document.querySelector(".login").style.display = "none";
      document.getElementById("panel").style.display = "block";
    } else {
      document.getElementById("error").style.display = "block";
    }
  });
}

// ============ FUNCIONES DEL PANEL ============
function mostrar(seccion) {
  document.querySelectorAll(".admin-section").forEach(div => div.style.display = "none");
  document.getElementById(seccion).style.display = "block";
}

function cerrarSesion() {
  window.location.reload();
}
function agregarServicio() {
  const nuevo = prompt("Escribe el nuevo servicio:");
  if(nuevo) {
    const li = document.createElement("li");
    li.textContent = nuevo;
    document.getElementById("lista-servicios").appendChild(li);
  }
}
// Función para agregar servicios
function agregarServicio() {
  const nuevo = prompt("Escribe el nuevo servicio:");
  if(nuevo) {
    const li = document.createElement("li");
    li.innerHTML = `${nuevo} <button onclick="eliminarServicio(this)">🗑️</button>`;
    document.getElementById("lista-servicios").appendChild(li);
  }
}

// Función para eliminar servicios
function eliminarServicio(boton) {
  if(confirm("¿Seguro que quieres eliminar este servicio?")) {
    boton.parentElement.remove();
  }
}
