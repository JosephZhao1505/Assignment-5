<script setup>
import { RouterLink, useRouter } from 'vue-router';
import { ref } from 'vue';

const router = useRouter();
const password = ref('');

const handleLogin = () => {
  if (password.value === "dataharvesting.thankyou") {
    router.push("/movies");
  } else {
    alert("Invalid Password");
  }
};
</script>

<template>
<h1>BrokeFlix</h1>
<RouterLink to="/register" class="Button">Register</RouterLink>
<h2>Login to Your Account</h2>
<form @submit.prevent="handleLogin">
    <input type="email" placeholder="Email" class="input-field" required />
    <input v-model:="password" type="password" placeholder="Password" class="input-field" required />
    <button type="submit" class="Button">Login</button>
</form>
</template>

<style scoped>

</style>