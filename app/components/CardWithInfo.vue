<script setup lang="ts">

interface Service {
  name: string
  deliverables: string[],
  infoHeading: string,
  infoParagraph: string,
  images: ServiceImage[]
}

interface ServiceImage {
  src: string
  alt: string
}

const {service, prevIcon, nextIcon} = defineProps<{
  service: Service,
  prevIcon?: string,
  nextIcon?: string
}>()


</script>

<template>
  <div class="card-info-container">
    <div class="info">
      <h1>{{ service.infoHeading }}</h1>
      <p>{{ service.infoParagraph }}</p>
    </div>
    <UCard
        variant="subtle"
        :id="service.name"
        class="text-[1.4rem]"
    >
      <template #header>
        <div class="font-bold text-[1.4rem]">
          {{ service.name }}
        </div>
      </template>

      <ul class="list-disc list-inside">
        <li
            v-for="(deliverable, index) in service.deliverables"
            :key="index"
            class="inline-inside"
        >
          {{ deliverable }}
        </li>
      </ul>

      <template #footer>
        <UCarousel
            v-slot="{ item }"
            arrows
            :prev-icon="prevIcon"
            :next-icon="nextIcon"
            :items="service.images"
            class="w-full max-w-xs mx-auto"
        >
          <img :src="item.src" :alt="item.alt" width="320" height="320" class="rounded-lg">
        </UCarousel>
      </template>
    </UCard>
  </div>
</template>

<style scoped>

</style>