<script>
  export let servicio;
  export let image;
  export let precio;
  export let detalle;
</script>

<div
  class="col-12 col-md-4 p-4 d-flex justify-content-center align-items-center"
>
  <div class="card" style="width: 18rem;">
    <img src={image} class="card-img-top" alt="imagen {servicio}" />
    <div class="card-body">
      <button
        type="button"
        class="btn btn-link text-black"
        data-bs-toggle="modal"
        data-bs-target="#Modal{servicio}"
      >
      {#if servicio == 'Instalación_de_programas'}
        <h3>Instalación de programas</h3>
      {:else}
      <h3>{servicio}</h3>
      {/if}
      </button>
    </div>
  </div>

  <div
    class="modal fade"
    id="Modal{servicio}"
    tabindex="-1"
    aria-labelledby="Modal{servicio}Label"
    aria-hidden="true"
  >
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="modal-header">
          <h1 class="modal-title fs-5" id="Modal{servicio}Label">{#if servicio == 'Instalación_de_programas'}
            Instalación de programas
          {:else}
          {servicio}
          {/if}</h1>
          <!-- <button
            type="button"
            class="btn-close"
            data-bs-dismiss="modal"
            aria-label="Close"
          /> -->
        </div>
        <div class="modal-body">
          <p>{detalle}</p>
          El costo minimo por el servicio es de: S/. {precio}
        </div>
        <div class="modal-footer">
          <button
            type="button"
            class="btn btn-secondary"
            data-bs-dismiss="modal">Cerrar</button
          >
          <!-- <button type="button" class="btn btn-primary">Save changes</button> -->
        </div>
      </div>
    </div>
  </div>
</div>
