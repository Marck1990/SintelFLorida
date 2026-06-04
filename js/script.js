let usuarios = [];
let reservas = [];
let usuarioActivo = null;

const botonesReserva = document.querySelectorAll(".btn-abrir-reserva");

const formLogin = document.querySelector("#formLogin");
const formRegistro = document.querySelector("#formRegistro");
const formReserva = document.querySelector("#formReserva");

const mensajeAcceso = document.querySelector("#mensajeAcceso");
const mensajeReserva = document.querySelector("#mensajeReserva");

const modalAcceso = new bootstrap.Modal(document.querySelector("#modalAcceso"));
const modalReserva = new bootstrap.Modal(document.querySelector("#modalReserva"));

const toastReserva = new bootstrap.Toast(document.querySelector("#toastReserva"));

cargarDatos();
asignarEventos();

function asignarEventos() {
  for (let i = 0; i < botonesReserva.length; i++) {
    botonesReserva[i].addEventListener("click", abrirFlujoReserva);
  }

  formLogin.addEventListener("submit", ingresarUsuario);
  formRegistro.addEventListener("submit", registrarUsuario);
  formReserva.addEventListener("submit", confirmarReserva);
}

function cargarDatos() {
  const usuariosGuardados = localStorage.getItem("sintelUsuarios");
  const reservasGuardadas = localStorage.getItem("sintelReservas");
  const usuarioGuardado = localStorage.getItem("sintelUsuarioActivo");

  if (usuariosGuardados !== null) {
    usuarios = JSON.parse(usuariosGuardados);
  }

  if (reservasGuardadas !== null) {
    reservas = JSON.parse(reservasGuardadas);
  }

  if (usuarioGuardado !== null) {
    usuarioActivo = JSON.parse(usuarioGuardado);
  }
}

function guardarDatos() {
  localStorage.setItem("sintelUsuarios", JSON.stringify(usuarios));
  localStorage.setItem("sintelReservas", JSON.stringify(reservas));
  localStorage.setItem("sintelUsuarioActivo", JSON.stringify(usuarioActivo));
}

function abrirFlujoReserva() {
  limpiarMensajes();

  if (usuarioActivo === null) {
    modalAcceso.show();
  } else {
    modalReserva.show();
  }
}

function ingresarUsuario(evento) {
  evento.preventDefault();

  const usuario = document.querySelector("#loginUsuario").value.trim();
  const password = document.querySelector("#loginPassword").value.trim();

  if (usuario === "" || password === "") {
    mostrarMensaje(mensajeAcceso, "Completá usuario y contraseña.", "error");
    return;
  }

  const usuarioEncontrado = buscarUsuario(usuario);

  if (usuarioEncontrado === null || usuarioEncontrado.password !== password) {
    mostrarMensaje(mensajeAcceso, "Usuario o contraseña incorrectos.", "error");
    return;
  }

  usuarioActivo = usuarioEncontrado;
  guardarDatos();

  formLogin.reset();
  mostrarMensaje(mensajeAcceso, "Ingreso correcto.", "ok");

  setTimeout(() => {
    modalAcceso.hide();
    modalReserva.show();
  }, 600);
}

function registrarUsuario(evento) {
  evento.preventDefault();

  const nombre = document.querySelector("#registroNombre").value.trim();
  const usuario = document.querySelector("#registroUsuario").value.trim();
  const password = document.querySelector("#registroPassword").value.trim();

  if (nombre === "" || usuario === "" || password === "") {
    mostrarMensaje(mensajeAcceso, "Completá todos los campos.", "error");
    return;
  }

  if (password.length < 4) {
    mostrarMensaje(mensajeAcceso, "La contraseña debe tener al menos 4 caracteres.", "error");
    return;
  }

  if (buscarUsuario(usuario) !== null) {
    mostrarMensaje(mensajeAcceso, "Ese usuario ya existe.", "error");
    return;
  }

  const nuevoUsuario = {
    id: obtenerNuevoIdUsuario(),
    nombre: nombre,
    usuario: usuario,
    password: password
  };

  usuarios.push(nuevoUsuario);
  usuarioActivo = nuevoUsuario;

  guardarDatos();

  formRegistro.reset();
  mostrarMensaje(mensajeAcceso, "Cuenta creada correctamente.", "ok");

  setTimeout(() => {
    modalAcceso.hide();
    modalReserva.show();
  }, 600);
}

function confirmarReserva(evento) {
  evento.preventDefault();

  const servicio = document.querySelector("#servicioReserva").value;
  const fecha = document.querySelector("#fechaReserva").value;
  const hora = document.querySelector("#horaReserva").value;
  const vehiculo = document.querySelector("#vehiculoReserva").value.trim();
  const telefono = document.querySelector("#telefonoReserva").value.trim();

  if (servicio === "" || fecha === "" || hora === "" || vehiculo === "" || telefono === "") {
    mostrarMensaje(mensajeReserva, "Completá todos los datos de la reserva.", "error");
    return;
  }

  const nuevaReserva = {
    id: obtenerNuevoIdReserva(),
    usuarioId: usuarioActivo.id,
    nombreCliente: usuarioActivo.nombre,
    servicio: servicio,
    fecha: fecha,
    hora: hora,
    vehiculo: vehiculo,
    telefono: telefono
  };

  reservas.push(nuevaReserva);
  guardarDatos();

  formReserva.reset();
  mostrarMensaje(mensajeReserva, "Reserva registrada correctamente.", "ok");

  setTimeout(() => {
    modalReserva.hide();
    toastReserva.show();
  }, 700);
}

function buscarUsuario(nombreUsuario) {
  let usuarioEncontrado = null;

  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].usuario.toLowerCase() === nombreUsuario.toLowerCase()) {
      usuarioEncontrado = usuarios[i];
    }
  }

  return usuarioEncontrado;
}

function obtenerNuevoIdUsuario() {
  let idMayor = 0;

  for (let i = 0; i < usuarios.length; i++) {
    if (usuarios[i].id > idMayor) {
      idMayor = usuarios[i].id;
    }
  }

  return idMayor + 1;
}

function obtenerNuevoIdReserva() {
  let idMayor = 0;

  for (let i = 0; i < reservas.length; i++) {
    if (reservas[i].id > idMayor) {
      idMayor = reservas[i].id;
    }
  }

  return idMayor + 1;
}

function mostrarMensaje(elemento, texto, tipo) {
  elemento.textContent = texto;
  elemento.classList.remove("mensaje-error");
  elemento.classList.remove("mensaje-ok");

  if (tipo === "error") {
    elemento.classList.add("mensaje-error");
  }

  if (tipo === "ok") {
    elemento.classList.add("mensaje-ok");
  }
}

function limpiarMensajes() {
  mensajeAcceso.textContent = "";
  mensajeReserva.textContent = "";

  mensajeAcceso.classList.remove("mensaje-error");
  mensajeAcceso.classList.remove("mensaje-ok");

  mensajeReserva.classList.remove("mensaje-error");
  mensajeReserva.classList.remove("mensaje-ok");
}