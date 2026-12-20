<template>
  <v-toolbar v-bind="$attrs" class="c-toolbar" :title="props.title">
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
