<script>
  import { checkAutorizacion, getCookie, validarObjetoLLeno } from "../../../auth";
  import { onMount } from "svelte";

  let servicios = [];
  let tecnicos = [];

  let datosSolicitud = {
    modo_atencion: "",
    dispositivo: "",
    problema: "",
    servicio: [],
    tecnico: "",
    hora: "",
    fecha: "",
  };

  let datosDireccion = {
    direccion: "",
    distrito: "",
    referencia: "",
  };

  let mostrarServicios = async () => {
    try {
      const respuesta = await fetch(
        "http://localhost/Minkaytec/Laravel_minkaytec_api/public/api/servicios"
      );
      const datos = await respuesta.json();
      servicios = datos;
    } catch (error) {
      // console.log("No se pudo conectar a la base de datos:", error);
    }
  };

  let mostrarTecnicos = async () => {
    try {
      const respuesta = await fetch(
        "http://localhost/Minkaytec/Laravel_minkaytec_api/public/api/tecnico"
      );
      const datos = await respuesta.json();
      tecnicos = datos;
    } catch (error) {
      // console.log("No se pudo conectar a la base de datos:", error);
    }
  };

  onMount(async () => {
    if (!checkAutorizacion()) {
      window.location.href = "/";
    }
    await mostrarServicios();
    await mostrarTecnicos();
  });

  let hacerSolicitud = async () => {
    const solicitud = {
      servicios: datosSolicitud.servicio,
      equipo: datosSolicitud.dispositivo,
      atencion: datosSolicitud.modo_atencion,
      problema: datosSolicitud.problema,
      direccion:
        "Dirección: " +
        datosDireccion.direccion +
        " ,Distrito: " +
        datosDireccion.distrito +
        " ,Referencia: " +
        datosDireccion.referencia,
      fecha: datosSolicitud.fecha,
      hora: datosSolicitud.hora,
      tecnico: datosSolicitud.tecnico,
    };
    console.log(solicitud);
    const token = getCookie("minkaytec_auth");
    const respuesta = await fetch(
      "http://localhost/Minkaytec/Laravel_minkaytec_api/public/api/solicitudcreate",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(solicitud),
      }
    );
    const data = await respuesta.json();
    alert(data.message);
    if (data.estado == 1) {
      location.reload();
      // datosSolicitud = {};
      // datosDireccion = {};
    }
  };
</script>

<div class="container">
  <form action="">
    <div class="row mb-3">
      <h2 class="mt-3 mb-5 text-center">Solicitud</h2>

      <div class="col-12 col-md-6 mb-4">
        <p class="fw-semibold">- Selecciona el modo de atención.</p>
        <select
          class="form-select form-select-lg mb-3"
          aria-label=".form-select-lg example"
          bind:value={datosSolicitud.modo_atencion}
        >
          <option value="domicilio">A Domicilio </option>
          <option value="remota">Remota</option>
        </select>
      </div>

      <div class="col-12 col-md-6 mb-4">
        <p class="fw-semibold">- Selecciona el dispositivo .</p>

        <div>
          <select
            class="form-select form-select-lg mb-3"
            aria-label="Default select example"
            bind:value={datosSolicitud.dispositivo}
          >
            <option value="LapTop">Computadora Portatil</option>
            <option value="Computadora">Computadora de Mesa</option>
          </select>
        </div>
      </div>

      <div class="col-12 col-md-6 mb-4">
        <p class="fw-semibold">- Selecciona el o los servicios que deseas.</p>
        {#if servicios.estado == 1}
          {#each servicios.message as servicio}
            <div class="form-check-inline">
              <input
                class="form-check-input"
                type="checkbox"
                value={servicio.nombre_servicio}
                bind:group={datosSolicitud.servicio}
                id="Check{servicio.nombre_servicio}"
              />
              <label
                class="form-check-label"
                for="Check{servicio.nombre_servicio}"
              >
                {#if servicio.nombre_servicio == "Instalación_de_programas"}
                  Instalación de programas
                {:else}
                  {servicio.nombre_servicio}
                {/if}
              </label>
            </div>
          {/each}
        {:else}
          <h3 class="text-center">
            No se puede mostrar los servicios por ahora
          </h3>
        {/if}
      </div>

      <div class="col-12 col-md-6 mb-4">
        <p class="fw-semibold">
          - Indicanos el problema que tiene el dispositivo para su atención.
        </p>
        <div class="form-floating">
          <textarea
            class="form-control w-100"
            placeholder="Leave a comment here"
            id="floatingTextarea_p"
            style="height: 100px;"
            bind:value={datosSolicitud.problema}
          />
          <label for="floatingTextarea_p">Problema</label>
        </div>
      </div>

      {#if datosSolicitud.modo_atencion == "domicilio"}
        <div class="col-12 mb-4">
          <div class="row">
            <p class="mb-3 fw-semibold">
              - Completa las cajas de texto con datos sobre tu dirección
            </p>

            <div class="col-12 col-md-4 mt-3 mt-md-0 bg-body">
              <div class="form-floating">
                <textarea
                  class="form-control"
                  placeholder="Leave a comment here"
                  id="floatingTextarea2"
                  style="height: 100px"
                  bind:value={datosDireccion.direccion}
                />
                <label for="floatingTextarea2">Indica la dirección</label>
              </div>
            </div>
            <div class="col-12 col-md-4 mt-3 mt-md-0 bg-body">
              <div class="form-floating">
                <textarea
                  class="form-control"
                  placeholder="Leave a comment here"
                  id="floatingTextarea2"
                  style="height: 100px"
                  bind:value={datosDireccion.distrito}
                />
                <label for="floatingTextarea2">Indica el distrito</label>
              </div>
            </div>
            <div class="col-12 col-md-4 mt-3 mt-md-0 bg-body">
              <div class="form-floating">
                <textarea
                  class="form-control"
                  placeholder="Leave a comment here"
                  id="floatingTextarea2"
                  style="height: 100px"
                  bind:value={datosDireccion.referencia}
                />
                <label for="floatingTextarea2">Indica una referencia</label>
              </div>
            </div>
          </div>
        </div>
      {/if}
      <div class="col-12 col-md-6 mb-4">
        <p class="my-3 fw-semibold">- Selecciona a uno de nuestros tecnicos</p>
        {#if tecnicos.estado == 1}
          {#each tecnicos.message as tecnico}
            <div class="form-check">
              <input
                type="radio"
                class="form-check-input"
                id={"radio" + tecnico.idUsuarioRol}
                name="tecnico"
                value={tecnico.idUsuarioRol}
                bind:group={datosSolicitud.tecnico}
                checked
              />{tecnico.nombres + " " + tecnico.apellidos}
              <label
                class="form-check-label"
                for={"radio" + tecnico.idUsuarioRol}
              />
            </div>
          {/each}
        {:else}
          <h3 class="text-center">
            No se puede mostrar a los tecnicos por ahora
          </h3>
        {/if}
      </div>

      <div class="col-12 col-md-6 mb-4">
        <p class="my-3 fw-semibold">
          - Indica la Hora y fecha propuesta para mostrar los tecnicos
          disponibles
        </p>

        <div class="mb-3">
          <label for="horaPropuesta" class="form-label"
            >Hora propuesta
          </label><small id="requerido" class="text-danger"> * </small>
          <input
            type="time"
            class="form-control"
            id="horaPropuesta"
            min="08:00"
            max="22:00"
            bind:value={datosSolicitud.hora}
            required
          />
        </div>
        <div class="mb-3">
          <label for="fechaPropuesta" class="form-label">Fecha propuesta</label
          ><small id="requerido" class="text-danger"> * </small>
          <input
            type="date"
            class="form-control"
            id="fechaPropuesta"
            min="2023-01-01"
            bind:value={datosSolicitud.fecha}
            required
          />
        </div>
      </div>

      <div class="col-12 text-center">
        {#if datosSolicitud.modo_atencion == "domicilio" && validarObjetoLLeno(datosSolicitud) && validarObjetoLLeno(datosDireccion)}
          <button
            class="btn btn-primary"
            title="Hacer Solicitud"
            on:click|preventDefault={hacerSolicitud}>Hacer Solicitud</button
          >
        {:else if datosSolicitud.modo_atencion == "remota" && validarObjetoLLeno(datosSolicitud)}
          <button
            class="btn btn-primary"
            title="Hacer Solicitud"
            on:click|preventDefault={hacerSolicitud}>Hacer Solicitud</button
          >
        {:else}
          <button
            type="button"
            class="btn btn-danger"
            title="Antes debes completar todos los campos para hacer una solicitud"
            >Hacer Solicitud</button
          >
        {/if}
      </div>
    </div>
  </form>
</div>
