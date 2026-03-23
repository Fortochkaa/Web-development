<template>
    <div class="card h-100 shadow-sm">
        
        <img :src="`https://picsum.dev/800/600?blur=${photo.id}`" class="card-img-top" :alt="photo.title">
        <div class="card-body">
            <h5 class="card-title">{{ photo.title }}</h5>
            <p class="card-text">ID: {{ photo.id }}</p>
            <a :href="photo.url" target="_blank" class="btn btn-sm btn-outline-primary">Перейти к статье</a>
        </div>
    </div>
</template>

<script setup>
    defineProps(['photo'])
</script>