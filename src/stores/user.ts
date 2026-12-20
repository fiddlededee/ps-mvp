import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'pasports-user-name'

export const useUserStore = defineStore('user', () => {
  // Восстанавливаем имя из localStorage при инициализации
  const savedName = localStorage.getItem(STORAGE_KEY) || ''
  const userName = ref<string>(savedName)

  const isUserNameSet = computed(() => userName.value.trim().length > 0)

  function setUserName(name: string) {
    const trimmedName = name.trim()
    userName.value = trimmedName
    // Сохраняем в localStorage
    if (trimmedName) {
      localStorage.setItem(STORAGE_KEY, trimmedName)
    } else {
      localStorage.removeItem(STORAGE_KEY)
    }
  }

  function clearUserName() {
    userName.value = ''
    localStorage.removeItem(STORAGE_KEY)
  }

  return {
    userName,
    isUserNameSet,
    setUserName,
    clearUserName
  }
})