<template>
    <h1>Signup</h1>   
    <form>
      <div>
        <label for="email">Email:</label>
        <input type="email" id="email" v-model="email" required>
      </div>
      <div>
        <label for="password">Password:</label>
        <input type="password" id="password" v-model="password" required>
      </div>
      <button type="submit">Sign Up</button>
    </form>
</template>

<!-- <script>
export default {
  data() {
    return {
      email: '',
      password: ''
    }
  },
  methods: {
    signUp() {
      // Sign up logic here
    }
  }
}
</script> -->

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

// push to a path
function goToDashboard() {
    router.push('/dashboard')
}

// push to a named route
function goToSignIn() {
    router.push({ name: 'SignIn' })
}
</script>