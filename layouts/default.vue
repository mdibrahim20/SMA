<template>
  <v-app>
    <LayoutsMenu v-model="drawer" />
    <LayoutsAppBar @toggle-menu="drawer = !drawer" />
    <v-main>
      <NuxtPage />
    </v-main>
    <LayoutsFooter />
  </v-app>
</template>

<script setup lang="ts">
const drawer = ref(false)
</script>