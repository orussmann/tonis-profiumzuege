<script setup lang="ts">
import {questionsWithAnswers} from "~/data/questionsWithAnswers";
import type {AccordionItem} from "#ui/components/Accordion.vue";

const items = ref<AccordionItem[]>(questionsWithAnswers)

</script>

<template>
  <h1>Hier finden Sie Antworten zu den wichtigsten Fragen</h1>
  <UAccordion
      :items="items"
      type="single"
      :collapsible="false"
      :ui="{
        root: 'w-full flex flex-col gap-[2.1rem]',
        trigger: 'text-[1.4rem] font-bold',
        body: 'text-[1.4rem]',
        item: 'flex flex-col gap-[.5rem]'
    }"
  />
</template>

<style scoped>
h1 {
  font-size: 1.9rem;
  text-align: center;
}
</style>