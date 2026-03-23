<template>
    <div class="container mt-4 fade-in">
        <h1>Свяжитесь с нами</h1>
        <form @submit.prevent="submitForm" class="col-md-6">
            <div class="mb-3">
                <label for="name" class="form-label">Имя</label>
                <input type="text" class="form-control" id="name" v-model="form.name" required>
            </div>
            <div class="mb-3">
                <label for="email" class="form-label">Email</label>
                <input type="email" class="form-control" id="email" v-model="form.email" required>
            </div>
            <div class="mb-3">
                <label for="message" class="form-label">Сообщение</label>
                <textarea class="form-control" id="message" rows="3" v-model="form.message" required></textarea>
            </div>
            <button type="submit" class="btn btn-success">Отправить</button>
        </form>
    </div>
</template>

<script setup>
import { reactive } from 'vue'

const form = reactive({
  name: '',
  email: '',
  message: ''
})

function submitForm() {
  // собираем данные в объект
  const formData = { ...form }
  console.log('Отправка формы:', formData)
  alert('Форма отправлена (данные в консоли)')
  // здесь можно было бы отправить на сервер, но по ТЗ достаточно собрать в объект
}
</script>

<style scoped>
    /* внутренние стили для этой страницы */
    form {
        background: white;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 0 10px rgba(0,0,0,0.1);
    }
</style>