<script>
  // import { checkAutorizacion } from '../auth.js';

  //  const Autorizado = checkAutorizacion();

  import { onMount } from "svelte";
  import {
    checkAutorizacion,
    getCookie,
    createCookie,
    deleteCookie,
  } from "../auth.js";
  import Swal from "sweetalert2";
  let Autorizado = false;

  let datosUsuario = {
    idUsuario: null,
    nombres: "",
    apellidos: "",
    tipo_documento: "",
    numero_documento: "",
    telefono: "",
    correo: "",
    password: "",
  };

  let loginDataUsr = {
    correo: "",
    password: "",
  };

  onMount(() => {
    Autorizado = checkAutorizacion();
  });

  let crearUsuario = async () => {
    const nuevoUsuario = {
      nombres: datosUsuario.nombres,
      apellidos: datosUsuario.apellidos,
      tipo_documento: datosUsuario.tipo_documento,
      numero_documento: datosUsuario.numero_documento,
      telefono: datosUsuario.telefono,
      correo: datosUsuario.correo,
      password: datosUsuario.password,
    };

    const respuesta = await fetch(
      "http://localhost/Minkaytec/Laravel_minkaytec_api/public/api/usuariocreate",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(nuevoUsuario),
      }
    );
    const data = await respuesta.json();

    Swal.fire({
      title: data.estado == 1 ? "¡Usuario creado!" : "¡Error!",
      text: data.message,
      icon: data.estado == 1 ? "success" : "error",
      confirmButtonText: "Aceptar",
    }).then((result) => {
      if (data.estado == 1) {
        datosUsuario = {};
      }
    });
  };

  let loginUsuario = async () => {
    try {
      const dataUsuario = {
        correo: loginDataUsr.correo,
        password: loginDataUsr.password,
      };

      const respuesta = await fetch(
        "http://localhost/Minkaytec/Laravel_minkaytec_api/public/api/tecadminlogin",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(dataUsuario),
        }
      );
      const data = await respuesta.json();
      Swal.fire({
        title: data.estado == 1 ? "¡Bienvenido!" : "¡Error!",
        text: data.message,
        icon: data.estado == 1 ? "success" : "error",
        confirmButtonText: "Aceptar",
      }).then((result) => {
        if (data.estado == 1) {
          createCookie("minkaytec_auth", data.token, 1 / 6); // Crea una cookie llamada "miCookie" con valor "miValor" que expirará en 4 horas
          loginDataUsr = {};
          location.reload();
        }
      });
    } catch (error) {
      // console.log("No se pudo conectar a la base de datos:", error);
      Swal.fire({
        title: "¡Error!",
        text: "No se puede iniciar sesion por el momento, intentelo mas tarde",
        icon: "error",
        confirmButtonText: "Aceptar",
      });
    }
  };

  let logoutUsuario = async () => {
    const token = getCookie("minkaytec_auth");

    const respuesta = await fetch(
      "http://localhost/Minkaytec/Laravel_minkaytec_api/public/api/usuariologout",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    const data = await respuesta.json();
    Swal.fire({
      title: data.estado == 1 ? "¡Hasta pronto!" : "¡Error!",
      text: data.message,
      icon: data.estado == 1 ? "success" : "error",
      confirmButtonText: "Aceptar",
    }).then((result) => {
      if (data.estado == 1) {
        deleteCookie("minkaytec_auth");
        location.reload();
      }
    });
  };
</script>

<header class="sticky-top">
  <nav class="navbar bg-body">
    <div class="container-fluid">
      <a href="/" class="d-block d-sm-none w-75">
        <img
          src="/src/assets/images/minkaytec-logo.webp"
          class="navbar-brand"
          alt="Minkaytec-Logo"
          style="width:50%"
        />
      </a>

      <a href="/" class="d-none d-sm-block">
        <img
          src="/src/assets/images/minkaytec-logo.webp"
          class="navbar-brand ms-md-5"
          alt="Minkaytec-Logo"
          style="width:50%"
        />
      </a>

      <button
        class="navbar-toggler me-md-5"
        type="button"
        data-bs-toggle="offcanvas"
        data-bs-target="#offcanvasNavbar"
        aria-controls="offcanvasNavbar"
      >
        <span class="navbar-toggler-icon" />
      </button>
      <div
        class="offcanvas offcanvas-end"
        tabindex="-1"
        id="offcanvasNavbar"
        aria-labelledby="offcanvasNavbarLabel"
      >
        <div class="offcanvas-header">
          <h5 class="offcanvas-title" id="offcanvasNavbarLabel">
            <img
              src="/src/assets/images/minkaytec-logo.webp"
              class="navbar-brand"
              alt="Minkaytec-Logo"
              style="width:80%"
            />
          </h5>
          <button
            type="button"
            class="btn-close me-2"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>
        <div class="offcanvas-body">
          <ul class="navbar-nav justify-content-end flex-grow-1 pe-3">
            {#if !Autorizado}
              <li class="nav-item">
                <button
                  type="button"
                  class="btn btn-link ms-0"
                  data-bs-toggle="modal"
                  data-bs-target="#modalSesion"
                >
                  Iniciar Sesión
                </button>
              </li>
            {:else}
              <li class="nav-item">
                <a class="nav-link" aria-current="page" href="/Perfil_usuario"
                  >Usuario</a>                
              </li>
              <li>
                <button
                  type="submit"
                  class="btn btn-danger"
                  on:click|preventDefault={logoutUsuario}>Cerrar Sesión</button
                >
              </li>
              <li class="nav-item">
                <a class="nav-link" href="/Solicitudes">Solicitudes</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="/Citas">Citas</a>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="/">Area administrativa</a>
              </li>
            {/if}
          </ul>
        </div>
      </div>
    </div>
  </nav>
</header>

<!-- MODAL REGISTRO -->
<div
  class="modal fade"
  id="modalRegistro"
  tabindex="-1"
  aria-labelledby="modalRegistroLabel"
  aria-hidden="true"
>
  <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable">
    <div class="modal-content">
      <div class="modal-header">
        <h1 class="modal-title fs-5" id="modalRegistroLabel">
          Registro de nuevo Usuario
        </h1>
        <button
          type="button"
          class="btn-close"
          data-bs-dismiss="modal"
          aria-label="Close"
        />
      </div>
      <div class="modal-body">
        <form on:submit|preventDefault={crearUsuario}>
          <div class="mb-3">
            <label for="nombres" class="form-label"
              >Nombres <small class="text-danger">*</small></label
            >
            <input
              type="text"
              bind:value={datosUsuario.nombres}
              class="form-control"
              pattern="([A-Z][a-záéíóúñ]+[\s])([A-Z][a-záéíóúñ]+)|([A-Z][a-záéíóúñ]+)"
              title="La primera letra de cada nombre debe estar en mayuscula, si tu nombre es compuesto debe haber 1 espacio de separación entre cada nombre"
              id="nombres"
              required
            />
          </div>
          <div class="mb-3">
            <label for="apellidos" class="form-label"
              >Apellidos <small class="text-danger">*</small></label
            >
            <input
              type="text"
              bind:value={datosUsuario.apellidos}
              class="form-control"
              pattern="([A-Z][a-záéíóúñ]+[\s])([A-Z][a-záéíóúñ]+)|([A-Z][a-záéíóúñ]+)"
              title="La primera letra de cada apellido debe estar en mayuscula y debe haber 1 espacio de separación entre cada apellido"
              id="apellidos"
              required
            />
          </div>
          <div class="mb-3">
            <label for="tipo_doc" class="form-label"
              >Tipo de Documento <small class="text-danger">*</small></label
            >
            <select
              class="form-select"
              bind:value={datosUsuario.tipo_documento}
              aria-label="Default select example"
              id="tipo_doc"
              required
            >
              <option value="">Selecciona el tipo documento</option>
              <option value="DNI">DNI</option>
              <option value="CARNET_EXTRANJERIA">CARNET DE EXTRANJERIA</option>
            </select>
          </div>
          <div class="mb-3">
            <label for="num_doc" class="form-label"
              >N° del documento <small class="text-danger">*</small></label
            >
            {#if datosUsuario.tipo_documento == "" || datosUsuario.tipo_documento == undefined}
              <input
                type="text"
                bind:value={datosUsuario.numero_documento}
                class="form-control bg-body"
                id="num_doc"
                minlength="8"
                maxlength="12"
                pattern="([0-9]+)"
                title="El DNI debe tener 8 digitos y el CARNET DE EXTRANJERIA 12 digitos"
                required
                disabled
              />
            {/if}
            {#if datosUsuario.tipo_documento == "DNI"}
              <input
                type="text"
                bind:value={datosUsuario.numero_documento}
                class="form-control"
                id="num_doc"
                minlength="8"
                maxlength="8"
                pattern="([0-9]+)"
                title="El DNI debe tener 8 digitos"
                required
              />
            {/if}
            {#if datosUsuario.tipo_documento == "CARNETEXTRANJERIA"}
              <input
                type="text"
                bind:value={datosUsuario.numero_documento}
                class="form-control"
                id="num_doc"
                minlength="12"
                maxlength="12"
                pattern="([0-9]+)"
                title="El CARNET DE EXTRANJERIA debe tener 12 digitos"
                required
              />
            {/if}
          </div>

          <div class="mb-3">
            <label for="telefono" class="form-label"
              >Telefono Celular <small class="text-danger">*</small></label
            >
            <input
              type="text"
              bind:value={datosUsuario.telefono}
              class="form-control"
              minlength="9"
              maxlength="9"
              pattern="([0-9]+)"
              title="El telefono celular solo debe tener 9 digitos, no es necesario agregar codigo del pais"
              id="telefono"
              required
            />
          </div>
          <div class="mb-3">
            <label for="mail" class="form-label"
              >Correo <small class="text-danger">*</small></label
            >
            <input
              type="email"
              bind:value={datosUsuario.correo}
              class="form-control"
              title="El formato del correo debe ser: xxxx@ejm.com"
              id="mail"
              required
            />
          </div>
          <div class="mb-3">
            <label for="pass" class="form-label"
              >Contraseña <small class="text-danger">*</small></label
            >
            <input
              type="password"
              bind:value={datosUsuario.password}
              class="form-control"
              minlength="6"
              maxlength="10"
              title="La contraseña debe tener de 6 a 10 caracteres"
              id="pass"
              required
            />
          </div>
          <div class="d-flex justify-content-center">
            <button type="submit" class="btn btn-primary">Registrarse</button>
          </div>
        </form>
      </div>
      <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal"
          >Cancelar</button
        >
        <!-- <button
            type="button"
            class="btn btn-primary"
            on:click|preventDefault={agregarUsuario}>Registrarse</button
          > -->
      </div>
    </div>
  </div>
</div>
<!-- MODAL LOGIN -->
<div
  class="modal fade"
  id="modalSesion"
  tabindex="-1"
  aria-labelledby="modalSesionLabel"
  aria-hidden="true"
>
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h1 class="modal-title fs-5" id="modalSesionLabel">Login de usuario</h1>
        <button
          type="button"
          class="btn-close"
          data-bs-dismiss="modal"
          aria-label="Close"
        />
      </div>
      <div class="modal-body">
        <form>
          <div class="mb-3">
            <label for="correoSesion" class="form-label"
              >Correo electronico</label
            >
            <input
              type="email"
              bind:value={loginDataUsr.correo}
              class="form-control"
              id="correoSesion"
            />
          </div>
          <div class="mb-3">
            <label for="passSesion" class="form-label">Contraseña</label>
            <input
              type="password"
              bind:value={loginDataUsr.password}
              class="form-control"
              id="passSesion"
            />
          </div>
          <!-- <div class="mb-3 form-check">
            <input type="checkbox" class="form-check-input" id="exampleCheck1">
            <label class="form-check-label" for="exampleCheck1">Check me out</label>
          </div> -->
          <button
            type="submit"
            class="btn btn-primary"
            on:click|preventDefault={loginUsuario}>Iniciar Sesión</button
          >
          <button
            type="button"
            class="btn btn-secondary"
            data-bs-dismiss="modal">Cerrar</button
          >
        </form>
      </div>
      <!-- <div class="modal-footer">
        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal"
          >Close</button
        >
        <button type="button" class="btn btn-primary">Save changes</button>
      </div> -->
    </div>
  </div>
</div>

<style>
  .nav-link {
    /* text-align: center; */
    color: #0079c1;
    font-weight: 500;
  }
  .btn-link {
    color: #0079c1;
    font-weight: 500;
    text-decoration: none;
  }
  .offcanvas-end {
    width: 50%;
  }
  @media (min-width: 768px) {
    .offcanvas-end {
      width: 20%;
    }
  }
</style>
