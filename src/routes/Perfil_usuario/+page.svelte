<script>
  import { checkAutorizacion, getCookie } from "../../auth";
  import { onMount } from "svelte";
  import Swal from "sweetalert2";
  let datosUsuario = {
    nombres: "",
    apellidos: "",
    tipo_documento: "",
    numero_documento: "",
    telefono: "",
    correo: "",
  };

  let passUsuario = {
    contraseña_old: "",
    contraseña: "",
    contraseña_confirmation: "",
  };

  let vistaActiva = "perfil";
  let changePass = false;
  let usuario = {};
  let solicitud = [];

  let mostrarUsuario = async () => {
    try {
      const token = getCookie("minkaytec_auth");
      const respuesta = await fetch(
        "http://localhost/Minkaytec/Laravel_minkaytec_api/public/api/usuario",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const datos = await respuesta.json();
      usuario = datos;
      datosUsuario = {
        nombres: usuario.message.nombres,
        apellidos: usuario.message.apellidos,
        tipo_documento: usuario.message.tipo_documento,
        numero_documento: usuario.message.numero_documento,
        telefono: usuario.message.telefono,
        correo: usuario.message.correo,
      };
      // console.log(usuario);
    } catch (error) {
      console.log("No se pudo conectar a la base de datos:", error);
    }
  };

  let mostrarSolicitudes = async () => {
    try {
      const token = getCookie("minkaytec_auth");
      const respuesta = await fetch(
        "http://localhost/Minkaytec/Laravel_minkaytec_api/public/api/solicitud",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const datos = await respuesta.json();
      usuario = datos;
      datosUsuario = {
        nombres: usuario.message.nombres,
        apellidos: usuario.message.apellidos,
        tipo_documento: usuario.message.tipo_documento,
        numero_documento: usuario.message.numero_documento,
        telefono: usuario.message.telefono,
        correo: usuario.message.correo,
      };
      // console.log(usuario);
    } catch (error) {
      console.log("No se pudo conectar a la base de datos:", error);
    }
  };

  let editar = false;
  function editarPerfil() {
    editar = !editar;
  }

  onMount(async () => {
    if (!checkAutorizacion()) {
      window.location.href = "/";
    }
    await mostrarUsuario();
    await mostrarSolicitudes();
  });

  let cambiar = (vista) => {
    vistaActiva = vista;
  };

  let actualizarUsuario = async () => {
    try {
      const Usuario = {
        nombres: datosUsuario.nombres,
        apellidos: datosUsuario.apellidos,
        tipo_documento: datosUsuario.tipo_documento,
        numero_documento: datosUsuario.numero_documento,
        telefono: datosUsuario.telefono,
        correo: datosUsuario.correo,
      };
      const token = getCookie("minkaytec_auth");
      const respuesta = await fetch(
        "http://localhost/Minkaytec/Laravel_minkaytec_api/public/api/usuarioupdate",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(Usuario),
        }
      );
      const data = await respuesta.json();
      Swal.fire({
        title: data.estado == 1 ? "¡Usuario Actualizado!" : "¡Error!",
        text: data.message,
        icon: data.estado == 1 ? "success" : "error",
        confirmButtonText: "Aceptar",
      }).then((result) => {
        if (data.estado == 1) {
          mostrarUsuario();
          editar = false;
        }
      });
    } catch (error) {
      Swal.fire({
        title: "¡Error!",
        text: "No se pudo actualizar la, intentelo mas tarde",
        icon: "error",
        confirmButtonText: "Aceptar",
      });
    }
  };

  let actualizarPass = async () => {
    try {
      const Contrasena = {
        contraseña_old: passUsuario.contraseña_old,
        contraseña: passUsuario.contraseña,
        contraseña_confirmation: passUsuario.contraseña_confirmation,
      };
      const token = getCookie("minkaytec_auth");
      const respuesta = await fetch(
        "http://localhost/Minkaytec/Laravel_minkaytec_api/public/api/usuarioupdatepass",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(Contrasena),
        }
      );
      const data = await respuesta.json();
      Swal.fire({
        title: data.estado == 1 ? "¡Contraseña Actualizada!" : "¡Error!",
        text: data.message,
        icon: data.estado == 1 ? "success" : "error",
        confirmButtonText: "Aceptar",
      }).then((result) => {
        if (data.estado == 1) {
          passUsuario();
        }
      });
    } catch (error) {
      Swal.fire({
        title: "¡Error!",
        text: "No se pudo actualizar al usuario, intentelo mas tarde",
        icon: "error",
        confirmButtonText: "Aceptar",
      });
    }
  };
</script>

<div class="container">
  <div class="bg-success p-2 my-3 d-flex justify-content-around">
    <button
      class="btn btn-success"
      on:click|preventDefault={() => cambiar("perfil")}>Perfil</button
    >
    <button
      class="btn btn-success"
      on:click|preventDefault={() => cambiar("solicitud")}>Solicitudes</button
    >
    <button
      class="btn btn-success"
      on:click|preventDefault={() => cambiar("cita")}>Citas</button
    >
  </div>
  <h2 class="text-center {vistaActiva == 'perfil' ? '' : 'd-none'}">
    Perfil de Usuario
  </h2>
  <h2 class="text-center {vistaActiva == 'solicitud' ? '' : 'd-none'}">
    Solicitudes
  </h2>
  <h2 class="text-center {vistaActiva == 'cita' ? '' : 'd-none'}">Citas</h2>
  {#if usuario.estado === 1}
    <div class="row my-3 {vistaActiva == 'perfil' ? '' : 'd-none'}">
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputNombre" class="form-label">Nombre</label>
          <input
            type="email"
            class="form-control"
            id="InputNombre"
            bind:value={datosUsuario.nombres}
            readonly={editar ? false : true}
          />
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputApellidos" class="form-label">Apellidos</label>
          <input
            type="email"
            class="form-control"
            id="InputApellidos"
            bind:value={datosUsuario.apellidos}
            readonly={editar ? false : true}
          />
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputCorreo" class="form-label">Correo Electronico</label>
          <input
            type="email"
            class="form-control"
            id="InputCorreo"
            bind:value={datosUsuario.correo}
            readonly={editar ? false : true}
          />
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputTelefono" class="form-label">Telefono</label>
          <input
            type="email"
            class="form-control"
            id="InputTelefono"
            bind:value={datosUsuario.telefono}
            readonly={editar ? false : true}
          />
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputDocumentoID" class="form-label"
            >{usuario.message.tipo_documento}</label
          >
          <input
            type="email"
            class="form-control"
            id="InputDocumentoID"
            placeholder={usuario.message.numero_documento}
            readonly
          />
        </div>
      </div>
      <div class="col-12 col-md-6 text-center">
        <button
          class="btn btn-warning d-inline-block mt-4 {!editar ? '' : 'd-none'}"
          on:click={editarPerfil}>Editar Perfil</button
        >
        <button
          class="btn btn-warning d-inline-block mt-4 me-4 {editar
            ? ''
            : 'd-none'}"
          on:click={actualizarUsuario}>Actualizar Perfil</button
        >
        <button
          class="btn btn-danger d-inline-block mt-4 ms-4 {editar
            ? ''
            : 'd-none'}"
          on:click={editarPerfil}>Cancelar</button
        >
      </div>

      <div class="row">
        <button on:click={() => (changePass = !changePass)}>
          {!changePass
            ? "Cambiar contraseña de usuario"
            : "Ocultar cambiar contraseña de usuario"}
        </button>
      </div>
      <div class="col-12 my-3 {changePass ? '' : 'd-none'}">
        <form action="">
          <div class="mb-3">
            <label for="lastPass" class="form-label">Contraseña Antigua</label>
            <input
              type="password"
              class="form-control"
              id="lastPass"
              bind:value={passUsuario.contraseña_old}
              placeholder="contraseña antigua"
            />
          </div>
          <div class="mb-3">
            <label for="newtPass" class="form-label">Contraseña Nueva</label>
            <input
              type="password"
              class="form-control"
              id="newPass"
              bind:value={passUsuario.contraseña}
              placeholder="contraseña nueva"
            />
          </div>
          <div class="mb-3">
            <label for="newPassConfirm" class="form-label"
              >Confirmación Contraseña Nueva</label
            >
            <input
              type="password"
              class="form-control"
              id="newPassConfirm"
              bind:value={passUsuario.contraseña_confirmation}
              placeholder="vuelva a escribir la contraseña"
            />
          </div>
          <div>
            <button
              class="btn btn-warning d-inline-block mt-4 me-4"
              on:click={actualizarPass}>Cambiar Contraseña</button
            >
            <button class="btn btn-danger d-inline-block mt-4 ms-4" type="reset"
              >Limpiar</button
            >
          </div>
        </form>
      </div>
    </div>
  {:else}
    <div class="my-5 {vistaActiva == 'perfil' ? '' : 'd-none'}">
      <span>Cargando...</span>
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  {/if}

  {#if usuario.estado === 1}
    <div class="row my-3 {vistaActiva == 'solicitud' ? '' : 'd-none'}">
      <div class="col-12" />
    </div>
  {:else}
    <div class="my-5 {vistaActiva == 'solicitud' ? '' : 'd-none'}">
      <span>Cargando...</span>
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  {/if}

  {#if usuario.estado === 1}
    <div class="row my-3 {vistaActiva == 'cita' ? '' : 'd-none'}">
      <div class="col-12">
        <!-- <div class="mb-3">
          <label for="InputNombre" class="form-label">Nombre</label>
          <input
            type="email"
            class="form-control"
            id="InputNombre"
            bind:value={datosUsuario.nombres}
            readonly={editar ? false : true}
          />
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputApellidos" class="form-label">Apellidos</label>
          <input
            type="email"
            class="form-control"
            id="InputApellidos"
            bind:value={datosUsuario.apellidos}
            readonly={editar ? false : true}
          />
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputCorreo" class="form-label">Correo Electronico</label>
          <input
            type="email"
            class="form-control"
            id="InputCorreo"
            bind:value={datosUsuario.correo}
            readonly={editar ? false : true}
          />
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputTelefono" class="form-label">Telefono</label>
          <input
            type="email"
            class="form-control"
            id="InputTelefono"
            bind:value={datosUsuario.telefono}
            readonly={editar ? false : true}
          />
        </div>
      </div>
      <div class="col-12 col-md-6">
        <div class="mb-3">
          <label for="InputDocumentoID" class="form-label"
            >{usuario.message.tipo_documento}</label
          >
          <input
            type="email"
            class="form-control"
            id="InputDocumentoID"
            placeholder={usuario.message.numero_documento}
            readonly
          />
        </div>
      </div>
      <div class="col-12 col-md-6 text-center"> -->
        <!-- <button
          class="btn btn-warning d-inline-block mt-4 {!editar ? '' : 'd-none'}"
          on:click={editarPerfil}>Editar Perfil</button
        >
        <button
          class="btn btn-warning d-inline-block mt-4 me-4 {editar
            ? ''
            : 'd-none'}"
          on:click={actualizarUsuario}>Actualizar Perfil</button
        >
        <button
          class="btn btn-danger d-inline-block mt-4 ms-4 {editar
            ? ''
            : 'd-none'}"
          on:click={editarPerfil}>Cancelar</button
        >-->
      </div>
    </div>
  {:else}
    <div class="my-5 {vistaActiva == 'cita' ? '' : 'd-none'}">
      <span>Cargando...</span>
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  {/if}
</div>
