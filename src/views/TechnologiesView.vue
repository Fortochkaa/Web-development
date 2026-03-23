<template>
  <div class="container mt-4 fade-in">
    <h1>Фотографии (JSONPlaceholder)</h1>
    
    <!-- Загрузка -->
    <div v-if="photosStore.loading" class="text-center my-5">
      <div class="spinner-border text-primary" role="status">
        <span class="visually-hidden">Загрузка...</span>
      </div>
    </div>

    <!-- Если ошибка -->
    <div v-else-if="photosStore.error" class="alert alert-danger">
      {{ photosStore.error }}
    </div>

    <!-- Фотки если бы загрузлись -->
    <div v-else class="row">
      <div v-for="photo in photosStore.photos.slice(0, 12)" :key="photo.id" class="col-md-6 col-lg-4 mb-3">
        <RepoCard :photo="photo" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useReposStore } from '@/stores/reposStore'
import RepoCard from '@/components/RepoCard.vue'

const photosStore = useReposStore()

// Загрузка фоток
onMounted(() => {
  photosStore.fetchPhotos()
})
</script>