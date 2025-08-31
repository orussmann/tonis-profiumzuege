<script setup>

</script>

<template>
  <section>
    <h1><i>Stressfrei umziehen – wir helfen!</i></h1>
    <p>
      Von der sorgfältigen Verpackung bis zum sicheren Transport – unser erfahrenes Team sorgt dafür, dass Ihr Umzug
      schnell, zuverlässig und unkompliziert verläuft. Lehnen Sie sich zurück und überlassen Sie uns die Arbeit.
    </p>
    <button @click="navigateTo('/#booking')">Termin buchen</button>
  </section>
</template>


<style scoped>
section {
  display: flex;
  flex-flow: column;
  justify-content: center;
  align-items: center;
  gap: 30px;
  width: 100%;
}

section h1 {
  font-family: "Fugaz One", sans-serif;
  font-weight: 400;
  font-style: normal;
  font-size: 1.9rem;
  color: lightcoral;
  text-align: left;
  line-height: 3rem;
}

section p {
  text-align: left;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

section button {
  padding: 10px 15px;
  border: 2px solid dimgrey;
  border-radius: 3px;
  font-weight: 700;
  font-style: normal;
}

section p, section button {
  font-size: 1.4rem;
}

/*  Tablet Screen Landscape */
@media screen and (min-width: 1024px) and (min-height: 768px) and (orientation: landscape) {
  h1 * {
    font-size: 2rem;
    line-height: 5.5rem;
  }

  section p {
    display: -webkit-box;
    -webkit-line-clamp: 5;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
}

/*  Laptop/ Desktop Screen */
@media screen and (min-width: 1366px) {

  h1 * {
    font-size: 3.5rem;
    line-height: 5.5rem;
  }
}
</style>
