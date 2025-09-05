<template>
  <v-card>
    <v-banner :class="bannerClass" :icon="icon" lines="one" elevation="5">
      <template v-if="$slots.title"><slot name="title" /></template>
      <template v-else>
        <v-banner-text class="text-black font-bold">
          <b>{{ title }}</b>
        </v-banner-text>
      </template>
    </v-banner>

    <component :is="useContainer ? 'v-container' : 'div'" :class="['mt-4 mb-4', contentClass]">
      <slot />
    </component>

    <slot name="below" />
  </v-card>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  title: string
  icon?: string
  color?: string
  useContainer?: boolean
  contentClass?: string
}>(), {
  color: 'bg-lime',
  useContainer: true,
  contentClass: '',
})

const bannerClass = computed(() => props.color)
</script>
