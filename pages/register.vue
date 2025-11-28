<template>
  <div class="register-wrapper">
    <img src="../assets/images/logo_vhoda.svg" alt="Фон" class="logoRegisterImage" />
    <div class="register-box">
      <input type="text" v-model="name" placeholder="ВАШЕ ИМЯ" class="input name">
      <input type="text" v-model="surName" placeholder="ВАША ФАМИЛИЯ" class="input surName">
      <input type="text" v-model="login" placeholder="ПРИДУМАЙТЕ ЛОГИН" class="input login">
      <input type="password" v-model="createPassword" placeholder="СОЗДАЙТЕ ПАРОЛЬ" class="input createPassword">
      <input type="password" v-model="confirmPassword" placeholder="ПОДТВЕРДИТЕ ПАРОЛЬ" class="input confirmPassword">
      <input type="email" v-model="Mail" placeholder="ВВЕДИТЕ ПОЧТУ" class="input Mail">

      <button @click="register" class="btn">ЗАРЕГИСТРИРОВАТЬСЯ</button>

      <a class="haveAccount" href="#">У МЕНЯ УЖЕ ЕСТЬ АККАУНТ</a>
    </div>
  </div>
</template>

<script setup>
definePageMeta({
  layout: 'auth'
});

import { ref } from 'vue';
import { useRouter } from 'vue-router';

const name = ref('');
const surName = ref('');
const login = ref('');
const createPassword = ref('');
const confirmPassword = ref('');
const Mail = ref('');
const router = useRouter();

const register = async () => {
  try {
    const response = await fetch('/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: name.value,
        surName: surName.value,
        login: login.value,
        createPassword: createPassword.value,
        confirmPassword: confirmPassword.value,
        Mail: Mail.value,
      }),
    });

    const data = await response.json();
    alert(data.message);

    router.push({
      path: '/account',
      query: { name: name.value, surName: surName.value, login: login.value, Mail: Mail.value }
    });
  } catch (error) {
    console.error('Ошибка при регистрации:', error);
  }
};
</script>

<style scoped>

.register-wrapper {
    display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  height: 100vh;
  width: 100vw;
  background: url('../assets/images/register-bg.svg') no-repeat center center;
  background-size: cover;
  background-position: center center;
  margin: 0;
}

.logoRegisterImage {
    width: 696px;
    height: 187px;
    margin-top: 39px;
    margin-bottom: 30px;
}

.register-box {
  width: 490px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 30px;
  border-radius: 10px;
}

.input {
  width: 100%;
  height: 74px;
  padding: 14px 18px;
  border-radius: 6px;
  border: 1px solid white;
  background: transparent;
  color: white;
  padding-left: 40px;
  position: relative;
  box-shadow: none;
  font-size: larger;
}

.input::placeholder {
  color: white;
  opacity: 0.5;
}

.input.name {
  background-image: url('../assets/images/name-smile.svg');
  background-repeat: no-repeat;
  background-position: 14px center;
  padding-left: 14%;
  
}

.input.surName {
  background-image: url('../assets/images/name-smile.svg');
  background-repeat: no-repeat;
  background-position: 14px center;
  padding-left: 14%;
}

.input.login {
  background-image: url('../assets/images/user-icon.svg');
  background-repeat: no-repeat;
  background-position: 14px center;
  padding-left: 14%;
}

.input.createPassword {
  background-image: url('../assets/images/lock-icon.svg');
  background-repeat: no-repeat;
  background-position: 14px center;
  padding-left: 14%;
}

.input.confirmPassword {
  background-image: url('../assets/images/lock-icon.svg');
  background-repeat: no-repeat;
  background-position: 14px center;
  padding-left: 14%;
}

.input.Mail {
  background-image: url('../assets/images/register-mail.svg');
  background-repeat: no-repeat;
  background-position: 14px center;
  padding-left: 14%;
}

.btn {
  width: 100%;
  padding: 16px;
  border-radius: 6px;
  background: white;
  color: #2148C0;
  font-weight: 600;
  box-shadow: none;
  height: 74px;
  font-weight: 700;
}

.haveAccount {
  width: auto;
  height: auto;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  color: white;
  font-size: 20px;
  text-align: center;
  margin: 0;
  text-shadow: none;
  text-decoration: none;
}

</style>