<script setup>
import {services} from "~/data/services.js";
</script>

<template>
  <Hero/>
  <ImageTextCard v-for="(service, objKey, index) in services" :key="index" :service :objKey :reversed="index % 2 === 0">
    <USeparator icon="" size="md"/>
  </ImageTextCard>
  <LastCTO/>
</template>

<style scoped>

</style>