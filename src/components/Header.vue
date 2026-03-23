<template>
    <header class="bg-dark text-white p-3">
        <div class="container d-flex justify-content-between align-items-center">
            <h2 style="color: #ffc107; margin: 0;">IT Info</h2> <!-- инлайн стиль -->
            <nav>
                <router-link to="/" class="text-white me-3">Главная</router-link>
                <router-link to="/technologies" class="text-white me-3">Технологии</router-link>
                <router-link to="/contact" class="text-white me-3">Контакты</router-link>
                <router-link to="/about" class="text-white">О нас</router-link>
            </nav>
        </div>
    </header>
</template>

<style scoped>
    /* внутренние стили для этого компонента */
    header {
        border-bottom: 2px solid #ffc107;
    }

    .router-link-active {
        font-weight: bold;
        text-decoration: underline;
    }
</style>