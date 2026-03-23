import { defineStore } from 'pinia'

export const useReposStore = defineStore('repos', {
    state: () => ({
        photos: [],
        loading: false,
        error: null
    }),
    actions: {
        async fetchPhotos() {
            this.loading = true
            this.error = null
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/photos')
                if (!response.ok) throw new Error('Ошибка загрузки')
                this.photos = await response.json()
            } catch (err) {
                this.error = err.message
            } finally {
                this.loading = false
            }
        }
    }
})