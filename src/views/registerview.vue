<script setup>
</script>

<template>
  <div class="navbar">
    <h1>BrokeFlix</h1>
    <RouterLink to="/login" class="button register">Login</RouterLink>
  </div>
  <div class="form-container">
    <h2>Make An Account</h2>
    <form @submit.prevent="handleLogin">
      <input type="firstname" placeholder="First Name" class="input-field" required />
      <input type="lastname" placeholder="Last Name" class="input-field" required />
      <input type="email" placeholder="Email" class="input-field" required />
      <input v-model:="password" type="password" placeholder="Password" class="input-field" required />
      <input v-model:="password" type="password-re-enter" placeholder="Retype Password" class="input-field" required />
      <button type="submit" class="button signin">Sign Up</button>
    </form>
  </div>
</template>

<style scoped>
body {
  font-family: Arial, sans-serif;
  background-color: #121212;
  color: #e0e0e0;
  margin: 0;
  padding: 0;
}

.navbar {
  background-color: #1f1f1f;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navbar h1 {
  color: #e0e0e0;
  font-size: 24px;
}

.button {
  background-color: #333;
  color: #e0e0e0;
  border: none;
  padding: 10px 20px;
  cursor: pointer;
  text-decoration: none;
  border-radius: 5px;
  transition: background-color 0.3s;
}

.button:hover {
  background-color: #cc5140;
}

.register {
  text-decoration: none;
}

.form-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 20px;
  background-color: #1f1f1f;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  box-sizing: border-box;
}

h2 {
  text-align: center;
  color: #e0e0e0;
  margin-bottom: 20px;
}

.input-field {
  width: 100%;
  padding: 12px;
  margin: 10px 0;
  border-radius: 5px;
  border: 1px solid #555;
  background-color: #333;
  color: #e0e0e0;
  font-size: 14px;
  box-sizing: border-box;
}

.input-field:focus {
  outline: none;
  border-color: #888;
  background-color: #444;
}

input::placeholder {
  color: #bbb;
}

.signin {
  width: 100%;
  background-color: #444;
}

.signin:hover {
  background-color: #cc5140;
}
</style>