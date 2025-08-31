<script setup lang="ts">

import type {NavigationMenuItem} from "#ui/components/NavigationMenu.vue";
import Footer from "~/components/Footer.vue";
import {services} from "~/data/services";

const items = ref<NavigationMenuItem[]>([
  {
    label: 'Home',
    icon: '',
    to: '/'
  },
  {
    label: 'FAQ',
    icon: '',
    to: '/faq'
  },
  {
    label: 'Leistungen',
    icon: '',
    children: Object.entries(services).map(([id, service]) => ({
      label: service.name,
      icon: '',
      to: `/${id}`
    }))
  }
])
</script>

<template>
  <div>
    <header class="base-styling">
      <UNavigationMenu
          :items="items"
          :ui="{
            list: 'flex gap-2',
            link: 'text-[1.2rem]',
            childLink: 'text-[1.2rem]'
            }"
          class="w-full justify-center"
      />
    </header>
    <main class="base-styling main-flex-container">
      <slot/>
    </main>
    <footer class="base-styling">
      <Footer/>
    </footer>
  </div>
</template>

<style scoped>
.base-styling {
  padding: 0 10vw;
}

.main-flex-container {
  display: flex;
  flex-flow: column nowrap;
  gap: 3rem;
}

header {
  display: flex;
  margin-bottom: 2rem;
  padding: 10rem;
  height: 10vh;
}

</style>