const planes = [
  {
    nombre: "Básico",
    precio: "9.99€/mes",
    funciones: "Gestión básica de stock, acceso web",
    id: "basico"
  },
  {
    nombre: "Profesional",
    precio: "19.99€/mes",
    funciones: "Estadísticas, roles de usuario, backup",
    id: "profesional"
  },
  {
    nombre: "Premium",
    precio: "39.99€/mes",
    funciones: "Soporte dedicado, multiusuario, reportes avanzados",
    id: "premium"
  }
];

const cuerpoTabla = document.querySelector("#tabla-planes tbody");

planes.forEach(plan => {
  // Crear fila en la tabla
  const fila = document.createElement("tr");
  fila.innerHTML = `
    <td>${plan.nombre}</td>
    <td>${plan.precio}</td>
    <td>${plan.funciones}</td>
    <td><button class="btn-suscribirse" onclick="suscribirse('${plan.id}')">Suscribirse</button></td>
  `;
  cuerpoTabla.appendChild(fila);

  // Crear sección de funcionalidades (vacía de inicio)
  const contenedor = document.createElement("div");
  contenedor.classList.add("funcionalidad");
  contenedor.id = `funcionalidad-${plan.id}`;

  if (plan.id === "basico") {
    contenedor.innerHTML = `
      <h3>Gestión de Stock</h3>
      <table id="tabla-stock">
        <thead>
          <tr><th>Producto</th><th>Cantidad</th></tr>
        </thead>
        <tbody></tbody>
      </table>
      <input type="text" id="producto" placeholder="Nombre del producto">
      <input type="number" id="cantidad" placeholder="Cantidad">
      <button onclick="agregarProducto()">Agregar</button>
    `;
  } else if (plan.id === "profesional") {
    contenedor.innerHTML = `
      <h3>Estadísticas de uso</h3>
      <button onclick="generarEstadisticas()">Generar Estadísticas</button>
      <div id="estadisticas"></div>
    `;
  }else if (plan.id === "premium") {
    contenedor.innerHTML = `
      <h3>Gestión de Usuarios y Roles</h3>
      <div class="tabla-scroll">
        <table id="tabla-usuarios">
          <thead>
            <tr><th>Nombre</th><th>Correo</th><th>Rol</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            <tr><td>Administrador</td><td>admin@invencloud.com</td><td>Admin</td>
              <td><button onclick="editarRol(this)">Cambiar Rol</button> <button onclick="eliminarUsuario(this)">Eliminar</button></td>
            </tr>
            <tr><td>Supervisor</td><td>supervisor@invencloud.com</td><td>Supervisor</td>
              <td><button onclick="editarRol(this)">Cambiar Rol</button> <button onclick="eliminarUsuario(this)">Eliminar</button></td>
            </tr>
          </tbody>
        </table>
      </div>
  
      <h4>Añadir nuevo usuario</h4>
      <input type="text" id="nombreNuevo" placeholder="Nombre">
      <input type="email" id="correoNuevo" placeholder="Correo">
      <select id="rolNuevo">
        <option value="Admin">Admin</option>
        <option value="Supervisor">Supervisor</option>
        <option value="Analista">Analista</option>
      </select>
      <button onclick="agregarUsuarioPremium()">Agregar Usuario</button>
    `;
  }
  
    
    

  document.querySelector("#pagina").appendChild(contenedor);
});

// SUSCRIPCIÓN: muestra funcionalidad y añade al menú
function suscribirse(planId) {
  const seccion = document.getElementById(`funcionalidad-${planId}`);
  if (seccion) {
    seccion.style.display = "block";
    alert(`¡Te has suscrito al plan ${planId.charAt(0).toUpperCase() + planId.slice(1)}!`);

    const menu = document.getElementById("menu-nav");
    if (!document.getElementById(`menu-${planId}`)) {
      const nuevoItem = document.createElement("li");
      nuevoItem.innerHTML = `<a href="#funcionalidad-${planId}" id="menu-${planId}">Mi ${planId.charAt(0).toUpperCase() + planId.slice(1)}</a>`;
      menu.appendChild(nuevoItem);
    }
  }
}

// FUNCIONALIDAD BÁSICO: Agregar productos al stock
function agregarProducto() {
  const producto = document.getElementById("producto").value;
  const cantidad = document.getElementById("cantidad").value;
  if (producto && cantidad) {
    const fila = document.createElement("tr");
    fila.innerHTML = `<td>${producto}</td><td>${cantidad}</td>`;
    document.querySelector("#tabla-stock tbody").appendChild(fila);
    document.getElementById("producto").value = "";
    document.getElementById("cantidad").value = "";
  }
}

// FUNCIONALIDAD PROFESIONAL: Generar estadísticas aleatorias
function generarEstadisticas() {
  const usuarios = Math.floor(Math.random() * 100);
  const backups = Math.floor(Math.random() * 20);
  const accesos = Math.floor(Math.random() * 300);

  const stats = document.getElementById("estadisticas");
  stats.innerHTML = `
    <p>Usuarios activos: ${usuarios}</p>
    <div class="barra"><div style="width: ${usuarios}%">${usuarios}</div></div>

    <p>Backups realizados: ${backups}</p>
    <div class="barra"><div style="width: ${backups * 5}%">${backups}</div></div>

    <p>Accesos diarios: ${accesos}</p>
    <div class="barra"><div style="width: ${Math.min(accesos / 3, 100)}%">${accesos}</div></div>
  `;
}


// FUNCIONALIDAD PREMIUM: Simulación de soporte
function enviarSoporte(event) {
  event.preventDefault();
  const mensaje = document.getElementById("mensajeSoporte").value;
  if (mensaje.trim() !== "") {
    document.getElementById("mensajeConfirmacion").innerHTML = "✅ Tu ticket ha sido enviado correctamente.";
    document.getElementById("mensajeSoporte").value = "";
  }
}
function agregarUsuarioPremium() {
  const nombre = document.getElementById("nombreNuevo").value;
  const correo = document.getElementById("correoNuevo").value;
  const rol = document.getElementById("rolNuevo").value;

  if (nombre && correo) {
    const tbody = document.querySelector("#tabla-usuarios tbody");
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${nombre}</td>
      <td>${correo}</td>
      <td>${rol}</td>
      <td>
        <button onclick="editarRol(this)">Cambiar Rol</button>
        <button onclick="eliminarUsuario(this)">Eliminar</button>
      </td>
    `;
    tbody.appendChild(fila);
    document.getElementById("nombreNuevo").value = "";
    document.getElementById("correoNuevo").value = "";
  }
}

function editarRol(boton) {
  const fila = boton.parentElement.parentElement;
  const celdaRol = fila.children[2];
  const nuevoRol = prompt("Nuevo rol para este usuario:", celdaRol.textContent);
  if (nuevoRol) {
    celdaRol.textContent = nuevoRol;
  }
}

function eliminarUsuario(boton) {
  const fila = boton.parentElement.parentElement;
  fila.remove();
}

