<div class="container">
    <div class="row mb-3">
        <h2 class="my-3 text-center">Servicio en la tienda</h2>
        <p class="fw-semibold"> Visitanos en nuestro local ubicado en:</p>

        <div class="col-12 col-md-6">
            <!-- svelte-ignore a11y-missing-attribute -->
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d15308.721884520657!2d-71.53678579999999!3d-16.415658249999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1ses-419!2spe!4v1677000899171!5m2!1ses-419!2spe"
              width="600"
              height="450"
              style="border:0;"
              allowfullscreen=""
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
              class="mapa"
            />
          </div>
          <div class="col-12 col-md-6 mt-3 mt-md-0 bg-body">
            <div class="form-floating">
              <textarea
                class="form-control"
                placeholder="Leave a comment here"
                id="floatingTextarea2"
                style="height: 100px"
                value="Calle por ahi y noc se donde ps"
                readonly

              />
              <label for="floatingTextarea2">dirección</label>
            </div>
          </div>
    
    </div>
</div>

<style>
    @media (max-width: 768px) {
      .mapa {
        width: 450px;
      }
    }
  </style>