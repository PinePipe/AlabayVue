<template>
  <div class="account-wrapper">
    <h1>Вы успешно зарегистрировались!</h1>
    <p>Ваш аккаунт:</p>
    <ul>
      <li><strong>Имя:</strong> {{ name }}</li>
      <li><strong>Фамилия:</strong> {{ surName }}</li>
      <li><strong>Логин:</strong> {{ login }}</li>
      <li><strong>Почта:</strong> {{ Mail }}</li>
    </ul>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router';

// Получаем данные из query параметров
const route = useRoute();
const name = route.query.name;
const surName = route.query.surName;
const login = route.query.login;
const Mail = route.query.Mail;
</script>

<style scoped>
/* Стили для страницы аккаунта */
</style>
