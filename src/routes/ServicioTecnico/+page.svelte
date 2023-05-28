<script>
  import Servicio from "../../components/CardServ.svelte";
  import Tipo from "../../components/CardTipoServ.svelte";
  import { onMount } from "svelte";
  import { checkAutorizacion } from "../../auth";

  let Autorizado = false;

  let servicios = [];
  let mostrarServicios = async () => {
    try {
    const respuesta = await fetch("http://localhost/Minkaytec/Laravel_minkaytec_api/public/api/servicios");
    const datos = await respuesta.json();
    servicios = datos;
    // console.log(servicios);
  } catch (error) {
    console.log("No se pudo conectar a la base de datos:", error);

  }
  };

  onMount(async () => {
    Autorizado = checkAutorizacion(); 
    await mostrarServicios();
  });
 
</script>

<div class="container">
  <div class="row my-5">
    <div class="col-12 pb-5">
      <h1 class="text-center">Servicios</h1>
    </div>
    <p class="fw-semibold fs-6">
      Damos servicio tecnico para Computadoras, Laptops, Tablets y Smartphones.
    </p>
    {#if servicios.estado == 1}
      {#each servicios.message as servicio}
        <Servicio
          servicio={servicio.nombre_servicio}
          image={servicio.imagen_url}
          detalle={servicio.detalle_servicio}
          precio={servicio.precio_servicio}
        />
      {/each}

    {:else}
      <h2 class="text-center">No se ha podido cargar los servicios disponibles</h2>
    {/if}

    <p class="fw-semibold fs-6">
      Los servicios para Tablets y Smartphones solo los damos en nuestro local,
      para los otros dispositivos podemos atenderte en tu domicilio.
      <br />
      Selecciona abajo para hacer una solicitud y podamos agendarte una cita para
      tu atención. O para que nos puedas visitar.
    </p>
    <!-- svelte-ignore a11y-distracting-elements -->
    <marquee behavior="alternate">
      <h5>Selecciona una opción <i class="bi bi-arrow-down-short" /></h5>
    </marquee>

    <div class="row d-flex justify-content-around text-center">
      <Tipo
        tipo="TIENDA"
        image="/src/assets/images/home.svg"
        tipoURL="/ServicioTecnico/Tienda"
        titulo="Haz clic para conocer la ubicación de nuestra titenda"
      />
      {#if Autorizado}
        <Tipo
          tipo="SOLICITUD"
          image="/src/assets/images/home.svg"
          tipoURL="/ServicioTecnico/Solicitud"
          titulo="Haz clic para hacer una solicitud"
        />
      {:else}
        <Tipo
          tipo="SOLICITUD"
          image="/src/assets/images/home.svg"
          tipoURL=""
          titulo="Debes iniciar sesión para hacer una solicitud"
        />
      {/if}
    </div>
  </div>
</div>
