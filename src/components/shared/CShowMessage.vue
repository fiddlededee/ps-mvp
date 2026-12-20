<template>
  <v-alert v-model="localShow" :type="alertType ?? localAlertType" class="c-show-message" :closable="true">
    <div v-html="localMessage"></div>
    <slot></slot>
  </v-alert>
</template>

<script setup lang="ts">
import { onMounted, PropType, ref } from 'vue';
import { emitter } from '@/utils/emitter';

const props = defineProps({
  listenKey: {
    type: String,
    default: 'message',
  },
  alertType: {
    type: String as PropType<'error' | 'success' | 'warning' | 'info' | undefined>,
    default: null,
  },
  timeOut: {
    type: Number,
    default: 5000,
  },
});

const localShow = ref(false);
const localMessage = ref<string>('');
let localAlertType: 'error' | 'success' | 'warning' | 'info' | undefined = undefined;

const showAlert = () => {
  localShow.value = true;
  setTimeout(() => {
    localShow.value = false;
  }, props.timeOut);
};

onMounted(() => {
  emitter.on(`show-info-${props.listenKey}`, (value) => {
    localMessage.value = String(value);
    localAlertType = 'info';
    showAlert();
  });
  emitter.on(`show-error-${props.listenKey}`, (value) => {
    localMessage.value = String(value);
    localAlertType = 'error';
    showAlert();
  });
});
</script>