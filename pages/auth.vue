<script setup>
definePageMeta({
  layout: 'auth'
})
</script>

<template>
  <div class="auth-wrapper">
    <img src="../assets/images/logo_vhoda.svg" alt="Фон" class="logoAuthImage" />

    <div class="auth-box">
      <div class="Register">
        <nuxt-link to="/register">зарегестрироваться</nuxt-link>
      </div>
      
      <input type="text" placeholder="Ваш логин" class="input user">
      <input type="password" placeholder="Пароль" class="input lock">

      <button class="btn">ВОЙТИ</button>

      <a class="forgot" href="#">Забыли пароль?</a>
    </div>
  </div>
</template>


<style scoped>

.auth-wrapper {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  height: 100vh;
  width: 100vw;
  background: url('../assets/images/auth-bg.svg') no-repeat center center;
  background-size: cover;
  background-position: center center;
  margin: 0;
}

.logoAuthImage {
  width: 696px;
  height: 187px;
  margin-top: 39px;
  margin-bottom: 30px;
}
.auth-box {
  width: 490px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 30px;
  border-radius: 10px;
}

.Register a {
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
  color: white; /* Белый цвет текста плейсхолдера */
  opacity: 0.5;   /* Убираем прозрачность, чтобы текст был четким */
}

.input.user {
  background-image: url('../assets/images/user-icon.svg');
  background-repeat: no-repeat;
  background-position: 14px center;
  padding-left: 14%;
}

.input.lock {
  background-image: url('../assets/images/lock-icon.svg');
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
}

.forgot {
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