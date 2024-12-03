<script setup>
  import { RouterLink } from 'vue-router';
</script>

<template>
    <div class="TopBar">
    <a href="#" class="Logo">
      <RouterLink to="/movies"><img src="/SiteLogo.png" alt="BrokeFlix Logo"></RouterLink>
    </a>
    <button class="Button">Trending</button>
    <button class="Button">Popular</button>
    <button class="Button">New</button>
    <button class="Button">Upcoming</button>
    <RouterLink to="/login" class="Button">Log In</RouterLink>
  </div>
</template>

<style scoped>
.Logo img {
  height: 50px;
  background-color: gray;
  border-radius: 5px;
}
</style>