<template>
  <v-toolbar
    v-bind="$attrs"
    flat
    class="c-toolbar"
    :title="props.title"
    style="
      position: sticky;
      top: 0;
      z-index: 100;
      background-color: rgb(var(--v-theme-surface));
    "
  >
    <slot></slot>
  </v-toolbar>
</template>
<script setup lang="ts">
const props = defineProps({
  title: {
    type: String,
    default: null,
  },
});
</script>
