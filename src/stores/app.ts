import { ref } from 'vue'
import { defineStore, acceptHMRUpdate } from 'pinia'

export const useAppStore = defineStore('app', () => {
  const loading = ref<boolean>(false)
  const errorMessage = ref<string>('')
  const successMessage = ref<string>('')
  const viewMode = ref<'visual' | 'markdown'>('visual')

  function toggleViewMode() {
    viewMode.value = viewMode.value === 'visual' ? 'markdown' : 'visual'
  }

  function setLoading(value: boolean) {
    loading.value = value
  }

  function setError(message: string) {
    errorMessage.value = message
    successMessage.value = ''
  }

  function setSuccess(message: string) {
    successMessage.value = message
    errorMessage.value = ''
  }

  function clearMessages() {
    errorMessage.value = ''
    successMessage.value = ''
  }

  return {
    loading,
    errorMessage,
    successMessage,
    viewMode,
    toggleViewMode,
    setLoading,
    setError,
    setSuccess,
    clearMessages,
  }
})

// HMR
if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useAppStore, import.meta.hot))
}