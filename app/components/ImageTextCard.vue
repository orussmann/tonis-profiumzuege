<script setup>
const {
  service,
  objKey,
  reversed
} = defineProps(["service", "objKey", "reversed"]);

console.log(`Reversed: ${reversed}`)
</script>

<template>
  <div class="main-flex-container" :class="reversed === true ? 'reversed' : ''">
    <div class="image-container">
      <img :src="service.images[0].src" :alt="service.images[0].alt">
    </div>
    <div class="content-container">
      <section>
        <h3><i>{{ service.details.title }}</i></h3>
        <p>{{ service.details.description }}</p>
      </section>
      <button @click="navigateTo(`/${objKey}`)">Mehr erfahren</button>
    </div>
  </div>
  <slot/>
</template>

<style scoped>
.main-flex-container {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 1rem;
}

.image-container {
  position: relative;
  max-width: 100%;
  height: 50vh;
  overflow: hidden;
}

.image-container img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

h3 {
  font-family: "Fugaz One", sans-serif;
  font-weight: 400;
  font-style: normal;
  font-size: 1.7rem;
  line-height: 2.6rem;
  color: lightcoral;
  width: 100%;
  margin-bottom: 1rem;
}

h3, p {
  text-align: left;
}

p {
  display: -webkit-box;
  -webkit-line-clamp: 7;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

button {
  padding: 10px 15px;
  border: 2px solid dimgrey;
  border-radius: 5px;
  font-weight: 700;
  font-style: normal;
}

p, button {
  font-size: 1.4rem;
}

.content-container {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  gap: 2rem;
  flex: 1;
  height: 100%;
}

/*  Medium Mobile Screen */
@media screen and (min-width: 390px) {
  .main-flex-container {
    gap: 40px;
  }

  .content-container {
    gap: 30px;
  }

  h3 {
    font-size: 2.5rem;
    line-height: 4rem;
  }

  p, button {
    font-size: 1.4rem;
  }
}

/*  Tablet Screen Landscape */
@media screen and (min-width: 1024px) {

  .main-flex-container {
    gap: 25px;
    flex-direction: row;
  }

  .content-container {
    gap: 35px;
  }

  h3 {
    font-size: 2.5rem;
    line-height: 4rem;
    margin-bottom: 10px;
  }

  section p, .content-container button {
    font-size: 1.4rem;
  }

  p {
    -webkit-line-clamp: 3;
  }

  .reversed {
    flex-direction: row-reverse;
  }

  .image-container {
    flex: 1;
  }
}

/*  Laptop/ Desktop Screen */
@media screen and (min-width: 1366px) {


  h3 {
    font-size: 3rem;
  }

  p {
    -webkit-line-clamp: 8;
  }

  button {
    margin-top: auto;
    max-width: 50%;
    align-self: center;
  }
}
</style>
