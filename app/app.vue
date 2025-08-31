<template>
  <UApp>
    <NuxtLayout>
      <NuxtPage/>
    </NuxtLayout>
  </UApp>
</template>

<script setup lang="ts">
useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `Toni's Profiumzüge - ${titleChunk}` : "${titleChunk}";
  }
})

const {data} = await useFetch("/api/greeting")
console.log(data.value)
</script>
