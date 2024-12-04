<script setup>
  import { RouterLink } from 'vue-router';
</script>

<template>
    <div class="topbar">
    <a href="#" class="logo">
      <RouterLink to="/"><img src="/sitelogo.png" alt="BrokeFlix Logo"></RouterLink>
    </a>
    <button class="button">Trending</button>
    <button class="button">Popular</button>
    <button class="button">New</button>
    <button class="button">Upcoming</button>
    <RouterLink to="/login" class="button">Log In</RouterLink>
  </div>
</template>

<style scoped>
.logo img {
  height: 50px;
  background-color: gray;
  border-radius: 5px;
}

.topbar {
  background-color: black;
  padding: 15px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}
</style>