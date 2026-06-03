<template>
  <div>
    <h2>Sign In</h2>
    <form>
      <div>
        <label for="email">Email:</label>
        <input type="email" id="email" v-model="email" required>
      </div>
      <div>
        <label for="password">Password:</label>
        <input type="password" id="password" v-model="password" required>
      </div>
      <button type="submit">Sign In</button>
    </form>
  </div>
</template>


<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

// replace to a path
function goToDashboard() {
    router.replace('/dashboard ')
}

// replace to a named route
function goToSignUp() {
    router.replace({ name: 'SignUp' })
}
</script>