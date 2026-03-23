<template>
    <div class="container mt-4 fade-in">
        <h1 class="mb-4">Добро пожаловать на IT-share !</h1>
        <p>Здесь вы найдёте актуальные материалы по современным технологиям.</p>
        <div class="row">
            <div class="col-md-4" v-for="i in 3" :key="i">
                <div class="card mb-3">
                    <div class="card-body">
                        <h5 class="card-title">Новость {{ i }}</h5>
                        <p class="card-text">Краткое описание IT-новости</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>