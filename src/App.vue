<template>
  <v-app>
    <AppToolbar />

    <v-main>
      <CShowMessage />
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import AppToolbar from '@/components/toolbar/AppToolbar.vue'
import CShowMessage from '@/components/shared/CShowMessage.vue'
</script>

<style scoped>
/* Глобальные стили приложения */
</style>