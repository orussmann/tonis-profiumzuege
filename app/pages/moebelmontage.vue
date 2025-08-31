<script setup lang="ts">
import {services} from "~/data/services";

const service = services["moebelmontage"]

useHead({title: service.name})
</script>

<template>
  <CardWithInfo :service/>
</template>

<style scoped>
</style>