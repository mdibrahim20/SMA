<template>
  <v-app-bar>
    <v-app-bar-nav-icon @click="$emit('toggle-menu')" />
    <v-img
      src="/images/shirushi.png"
      max-width="130"
      max-height="40"
      contain
      class="ml-2"
    />
    <v-spacer />
  </v-app-bar>
</template>

<script setup lang="ts">
</script>

<style scoped>
</style>