<template>
  <v-dialog v-model="dialogVisible" max-width="500" persistent>
    <v-card>
      <v-card-title class="text-h6">Введите ваше имя</v-card-title>
      <v-card-text>
        <c-text-field
          v-model="userNameInput"
          label="Имя пользователя"
          placeholder="Введите ваше имя"
          autofocus
          hide-details
          @keyup.enter="saveUserName"
        />
      </v-card-text>
      <v-card-actions>
        <c-ok-cancel-buttons
          ok-label="Сохранить"
          cancel-label="Отмена"
          @save-event="saveUserName"
          @cancel-event="closeDialog"
        />
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useUserStore } from '@/stores/user'
import CTextField from '@/components/shared/CTextField.vue'
import COkCancelButtons from '@/components/shared/COkCancelButtons.vue'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const userStore = useUserStore()
const userNameInput = ref('')
const dialogVisible = ref(props.modelValue)

watch(() => props.modelValue, (value) => {
  dialogVisible.value = value
  if (value) {
    userNameInput.value = userStore.userName
  }
})

watch(dialogVisible, (value) => {
  emit('update:modelValue', value)
})

function saveUserName() {
  const name = userNameInput.value.trim()
  if (name.length > 0) {
    userStore.setUserName(name)
    dialogVisible.value = false
  }
}

function closeDialog() {
  dialogVisible.value = false
}
</script>
