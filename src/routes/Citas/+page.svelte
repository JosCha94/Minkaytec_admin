<script>
  import { checkAutorizacion, getCookie } from "../../auth";
  import { onMount } from "svelte";
  import Swal from "sweetalert2";


  let vistaActiva = "perfil";
  let changePass = false;
  let usuario = {};
  let solicitud = [];

  let editar = false;
  function editarPerfil() {
    editar = !editar;
  }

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

</script>

<div class="container">
  <h2 class="text-center">Citas</h2>
  <div class="bg-success p-2 my-3 d-flex justify-content-around">
    <button
      class="btn btn-success"
      on:click|preventDefault={() => cambiar("hoy")}>Hoy</button
    >
    <button
      class="btn btn-success"
      on:click|preventDefault={() => cambiar("citas")}>Citas</button
    >
  </div>
  <h2 class="text-center {vistaActiva == 'hoy' ? '' : 'd-none'}">
    Hoy
  </h2>
  <h2 class="text-center {vistaActiva == 'citas' ? '' : 'd-none'}">Citas</h2>

  {#if usuario.estado === 1}
    <div class="row my-3 {vistaActiva == 'hoy' ? '' : 'd-none'}">
      <div class="col-12" />
    </div>
  {:else}
    <div class="my-5 {vistaActiva == 'hoy' ? '' : 'd-none'}">
      <span>Cargando...</span>
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  {/if}

  {#if usuario.estado === 1}
    <div class="row my-3 {vistaActiva == 'citas' ? '' : 'd-none'}">
      <div class="col-12">

      </div>
    </div>
  {:else}
    <div class="my-5 {vistaActiva == 'citas' ? '' : 'd-none'}">
      <span>Cargando...</span>
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Loading...</span>
      </div>
    </div>
  {/if}
</div>
