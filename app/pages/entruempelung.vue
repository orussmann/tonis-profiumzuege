<script setup lang="ts">
import {services} from "~/data/services";

const service = services["entruempelung"]

useHead({title: service.name})
</script>

<template>
  <CardWithInfo :service/>
</template>

<style scoped>
</style>