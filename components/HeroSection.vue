<script setup>
  import { RouterLink } from 'vue-router';
</script>

<template>
    <div>
    <img src="/movie.png" alt="No Money" class="herosectionbanner">
    <h1>Unlimited content whenever and wherever</h1>
    <h2>Bank account look like this? No problem! Join now to start watching your favourite content with as many pixels
      as . Prices start at $6.99.</h2>
      <RouterLink to="/register" class="button">Get Started</RouterLink>
    <h3>Cancel after 10 lifetimes</h3>
  </div>
</template>

<style scoped>
div {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  height: 100vh;
  text-align: center;
  background-color: lightgray;
  padding: 20px;
  box-sizing: border-box;
}

.herosectionbanner {
  max-width: 80%;
  height: auto;
  margin-bottom: 20px;
}
</style>