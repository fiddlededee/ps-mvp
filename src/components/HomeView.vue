<template>
  <div class="home-view pa-8">
    <h1 class="text-h4 mb-6">Документы</h1>
    <v-list>
      <v-list-item
        v-for="doc in documents"
        :key="doc.id"
        :to="`/docs/${doc.id}`"
        prepend-icon="mdi-file-document-outline"
        :title="doc.title"
        rounded
        class="mb-2"
      />
    </v-list>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const documents = ref([
  { id: 'doc-1', title: 'Документ 1' },
  { id: 'doc-2', title: 'Документ 2' },
  { id: 'doc-3', title: 'Документ 3' },
  { id: 'doc-4', title: 'Документ 4' },
  { id: 'doc-5', title: 'Документ 5' },
])
</script>

<style scoped>
.home-view {
  max-width: 600px;
  margin: 0 auto;
}
</style>