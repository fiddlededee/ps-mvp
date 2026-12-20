<template>
  <div class="markdown-editor">
    <codemirror
      v-model="localMarkdown"
      :extensions="extensions"
      :style="{ height: '100%' }"
      @update="handleUpdate"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { Codemirror } from 'vue-codemirror'
import { markdown } from '@codemirror/lang-markdown'
import { EditorView } from '@codemirror/view'

const props = defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const localMarkdown = ref(props.modelValue)

const extensions = [
  markdown(),
  EditorView.lineWrapping,
]

watch(
  () => props.modelValue,
  (newVal) => {
    if (newVal !== localMarkdown.value) {
      localMarkdown.value = newVal
    }
  }
)

function handleUpdate() {
  emit('update:modelValue', localMarkdown.value)
}
</script>

<style scoped>
.markdown-editor {
  height: 100%;
}

.markdown-editor :deep(.cm-editor) {
  height: 100%;
}

.markdown-editor :deep(.cm-scroller) {
  font-family: monospace;
  font-size: 14px;
}
</style>