<script setup>

</script>

<template>
  <div class="main-flex-container" id="booking">
    <!-- TODO: Don't publish before whitelisting the domain(s) !!! -->
    <iframe
        width="100%"
        height="35%"
        style="border:0"
        referrerpolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBGcud5JI35MQQF5KYXe3aHe5uwxE-Jl-A&q=place_id:ChIJ0Q8zxsG1vkcRn3gPxF8359g"
        allowfullscreen>
    </iframe>
    <div class="information-flex-container">
      <h3>Im Herzen von Köln zuhause – sichern Sie sich jetzt ganz einfach online Ihren Termin.</h3>
      <!-- TODO: WhatsApp should only be shown on mobile devices -->
      <a aria-label="Chat on WhatsApp" href="https://wa.me/1XXXXXXXXXX" class="icon-button">
        <Icon name="material-symbols:call-sharp" size="30px"/>
        <span>WhatsApp</span>
      </a>
      <a href="tel:+491234567890">+49 123 4567890</a>
    </div>
  </div>
</template>

<style scoped>
.main-flex-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
  margin-top: 3.5rem;
}

.information-flex-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 1rem;
}

button {
  padding: 10px 15px;
  border: 2px solid dimgrey;
  border-radius: 3px;
  font-weight: 700;
  font-style: normal;
}

.icon-button {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  background-color: white;
  padding: 10px 15px;
  text-decoration: none;
  color: #25D366;
  font-size: 1.1rem;
  border: 2px solid #25D366;
  border-radius: 5px;
}

.icon-button, button, a {
  min-height: 50px;
  min-width: 80%;
  font-size: 1.4rem;
}

a {
  text-align: center;
}

h3 {
  font-size: 1.4rem;
}

/*  Medium Mobile Screen */
@media screen and (min-width: 390px) {
  .main-flex-container {
    gap: 40px;
  }

  button, .icon-button {
    font-size: 1.4em;
    min-width: 30%;
  }
}

/*  Tablet Screen Landscape */
@media screen and (min-width: 1024px) {
  .main-flex-container {
    flex-direction: row-reverse;
  }

  h3 {
    margin-bottom: 10px;
  }

  .icon-button, button, a {
    min-width: auto;
  }

  .information-flex-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
  }

  iframe {
    width: 100%;
    height: 50vh;
  }

}

/*  Laptop/ Desktop Screen */
@media screen and (min-width: 1366px) {
  .icon-button {
    display: none;
  }
}

/*  Laptop/ Desktop Screen */
@media screen and (min-width: 1366px) {

  h3 {
    font-size: 1.4rem;
  }

  button {
    font-size: 1.2rem;
    min-width: auto;
    max-width: fit-content;
  }
}
</style>
