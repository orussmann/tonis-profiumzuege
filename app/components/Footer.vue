<script setup>

</script>

<template>
  <div class="footer-flex-container">
    <nav>
      <h4>Kontakt</h4>
      <ul class="links-flex-container">
        <li><a href="">replace@mail.com</a></li>
        <li>Whatsapp</li>
      </ul>
    </nav>
    <nav>
      <h4>Social Media</h4>
      <ul class="links-flex-container">
        <li><a href="">WhatsApp Nr</a></li>
        <li><a href="">Instagram</a></li>
      </ul>
    </nav>
    <nav>
      <h4>Rechtliches</h4>
      <ul class="links-flex-container">
        <li><a href="">AGB</a></li>
        <li><a href="">Impressum</a></li>
        <li><a href="">Datenschutz</a></li>
      </ul>
    </nav>
    <section>
      <h4>Ersteller dieser Webseite:</h4>
      <address>replace@mail.com</address>
    </section>
  </div>
</template>

<style scoped>
.footer-flex-container {
  display: flex;
  flex-direction: column;
  padding: 8rem 0 3rem 0;
  gap: 2rem;
}

nav, section {
  margin: 12px;
  flex-grow: 1;
}

a {
  text-decoration: none;
}

.links-flex-container {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}

li {
  list-style: none;
}

li, address {
  font-size: 1.4rem;
}

h4 {
  font-size: 1.4rem;
  margin-bottom: 1.2rem;
  font-weight: bold;
}

@media screen and (min-width: 390px) {

  .footer-flex-container {
    flex-direction: row; /* statt column */
    flex-wrap: wrap; /* erlaubt Zeilenumbruch */
  }

  li, address {
    font-size: 1.6rem;
  }

  h4 {
    font-size: 1.8rem;
    margin-bottom: 10px;
  }
}

/*  Tablet Screen Landscape */
@media screen and (min-width: 1024px) {

  li, address {
    font-size: 1.6rem;
  }

  h4 {
    font-size: 1.6rem;
  }

  nav, section {
    margin: 0;
    flex-grow: 1;
    padding-bottom: 1rem;
  }
}

/*  Laptop/ Desktop Screen */
@media screen and (min-width: 1366px) {



}
</style>
