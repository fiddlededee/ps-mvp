<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import CToolbar from '@/components/shared/CToolbar.vue';
import CBtn from '@/components/shared/CBtn.vue';

const props = defineProps({
  okLabel: {
    type: String,
    default: 'OK',
  },
  okMobileLabel: {
    type: String,
    default: '',
  },

  cancelLabel: {
    type: String,
    default: 'Отмена',
  },
  cancelMobileLabel: {
    type: String,
    default: '',
  },

  cancelOnly: {
    type: Boolean,
    default: false,
  },

  loading: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(['saveEvent', 'cancelEvent']);

function saveClick() {
  emit('saveEvent');
}

function cancelClick() {
  emit('cancelEvent');
}

const width = ref(window.innerWidth);

const onResize = () => {
  width.value = window.innerWidth;
};

onMounted(() => window.addEventListener('resize', onResize));
onUnmounted(() => window.removeEventListener('resize', onResize));

const isMobile = computed(() => width.value < 600);

const okFinalLabel = computed(() => {
  return isMobile.value && props.okMobileLabel ? props.okMobileLabel : props.okLabel;
});

const cancelFinalLabel = computed(() => {
  return isMobile.value && props.cancelMobileLabel ? props.cancelMobileLabel : props.cancelLabel;
});
</script>

<template>
  <c-toolbar>
    <v-spacer />

    <c-btn id="ok-cancel-buttons-cancel-btn" v-if="cancelFinalLabel !== ''" @click="cancelClick">
      {{ cancelFinalLabel }}
    </c-btn>

    <c-btn v-if="!cancelOnly" id="ok-cancel-buttons-ok-btn" @click="saveClick" :loading="loading">
      {{ okFinalLabel }}
    </c-btn>

    <slot></slot>
  </c-toolbar>
</template>
