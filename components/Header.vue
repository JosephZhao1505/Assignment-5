<script setup>
  import { RouterLink } from 'vue-router';
</script>

<template>
    <div class="TopBar">
    <a href="#" class="Logo">
      <RouterLink to="/"><img src="/SiteLogo.png" alt="BrokeFlix Logo"></RouterLink>
    </a>
    <button class="Button">Trending</button>
    <button class="Button">Popular</button>
    <button class="Button">New</button>
    <button class="Button">Upcoming</button>
    <ul class="AccountButton">
      <button type="button">Log In</button>
    </ul>
  </div>
</template>