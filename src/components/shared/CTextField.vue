<script setup lang="ts">
import { computed, PropType } from 'vue';
import CFieldCol from '@/components/shared/CFieldCol.vue';
import { Density } from 'vuetify/lib/composables/density.js';

const props = defineProps({
  modelValue: {
    type: String as PropType<string | number | null>,
    default: null,
  },
  label: {
    type: String,
    default: null,
  },
  placeholder: {
    type: String,
    default: null,
  },
  readonly: {
    type: Boolean,
    default: false,
  },
  clearable: {
    type: Boolean,
    default: true,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  hidden: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: 'text',
  },
  viewmode: {
    type: Boolean,
    default: false,
  },
  hideDetails: {
    type: Boolean,
    default: false,
  },
  limitRate: {
    type: Number,
    default: 0,
  },
  density: {
    type: String as PropType<Density>,
    default: 'comfortable',
  },
});
let fireQuery = 0;
const emit = defineEmits(['update:modelValue', 'update']);
const localValue = computed({
  get() {
    return props.modelValue;
  },
  set(value) {
    if (props.limitRate == 0) {
      emit('update:modelValue', value);
      emit('update', value);
    } else {
      fireQuery += 1;
      setTimeout(function () {
        fireQuery -= 1;
        if (fireQuery == 0) {
          emit('update:modelValue', value);
          emit('update', value);
        }
      }, props.limitRate);
    }
  },
});
</script>

<template>
  <c-field-col v-bind="$attrs">
    <v-text-field
      v-model="localValue"
      :readonly="readonly || viewmode"
      :disabled="disabled"
      :hidden="hidden"
      :label="label"
      :clearable="clearable"
      :type="type"
      :placeholder="placeholder"
      :density="density"
      :hide-details="hideDetails"
    >
      <template v-if="$slots.append != null" #append>
        <div class="append-no-round"></div>
        <slot name="append" />
      </template>
    </v-text-field>
  </c-field-col>
</template>
