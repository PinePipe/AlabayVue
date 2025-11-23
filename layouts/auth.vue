<template>
  <div class="auth-layout">
    <NuxtPage /> <!-- Этот компонент должен быть внутри layout для рендеринга страниц -->
  </div>
</template>

<script setup></script>

<style scoped>
.auth-layout {
  width: 100%;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
