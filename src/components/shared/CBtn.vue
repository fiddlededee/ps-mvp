<template>
  <c-field-col v-if="cols" :cols="`${cols}`">
    <v-btn
      class="c-btn"
      variant="outlined"
      :prepend-icon="!loading ? prependIcon : undefined"
      :disabled="disabled"
      :loading="loading"
    >
      <template v-if="!loading">
        {{ text }}
        <slot></slot>
      </template>

      <template v-if="loading" v-slot:loader>
        <v-progress-circular indeterminate :size="20" :width="2" color="primary"></v-progress-circular>
      </template>

      <v-tooltip v-if="props.hint" activator="parent" location="top">
        {{ props.hint }}
      </v-tooltip>
    </v-btn>
  </c-field-col>

  <template v-else>
    <v-btn
      class="c-btn"
      variant="outlined"
      :prepend-icon="!loading ? prependIcon : undefined"
      :disabled="disabled"
      :loading="loading"
    >
      <template v-if="!loading">
        {{ text }}
        <slot></slot>
      </template>

      <template v-if="loading" v-slot:loader>
        <v-progress-circular indeterminate :size="20" :width="2" color="primary"></v-progress-circular>
      </template>

      <v-tooltip v-if="props.hint" activator="parent" location="top">
        {{ props.hint }}
      </v-tooltip>
    </v-btn>
  </template>
</template>
<script setup lang="ts">
const props = defineProps({
  cols: {
    type: String,
    default: null,
  },
  hint: {
    type: String,
    default: null,
  },
  text: {
    type: String,
    default: null,
  },
  prependIcon: {
    type: String,
    default: null,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
});
import CFieldCol from '@/components/shared/CFieldCol.vue';
</script>
