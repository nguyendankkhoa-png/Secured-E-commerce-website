<template>
  <div class="auth-form">
    <h2>Login</h2>
    
    <form @submit.prevent="handleLogin">
      <div class="form-group">
        <label>Email</label>
        <input v-model="form.email" type="email" required />
      </div>

      <div class="form-group">
        <label>Password</label>
        <input v-model="form.password" type="password" required />
      </div>

      <button type="submit" class="btn-primary">Login</button>

      <div class="divider">OR</div>

      <button type="button" @click="loginWithGoogle" class="btn-google">
        Sign in with Google
      </button>

      <p class="form-footer">
        Don't have an account? <router-link to="/register">Register here</router-link>
      </p>
    </form>

    <div v-if="error" class="error-message">{{ error }}</div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@stores/auth'

declare global {
  interface Window {
    google: any
  }
}

const router = useRouter()
const authStore = useAuthStore()

const form = ref({
  email: '',
  password: ''
})

const error = ref('')

const handleLogin = async () => {
  error.value = ''

  try {
    const result = await authStore.login(form.value)
    
    if (result.requiresTwoFA) {
      router.push('/verify-2fa')
    } else {
      router.push('/')
    }
  } catch (err: any) {
    error.value = err.response?.data?.message || 'Login failed'
  }
}

const loginWithGoogle = () => {
  // Google Sign-In will be implemented with the Google SDK
  window.google.accounts.id.renderButton(
    document.getElementById('google-button'),
    { theme: 'outline', size: 'large' }
  )
}

onMounted(() => {
  // Load Google SDK
  const script = document.createElement('script')
  script.src = 'https://accounts.google.com/gsi/client'
  script.async = true
  script.defer = true
  document.head.appendChild(script)
})
</script>

<style scoped lang="scss">
.auth-form {
  max-width: 400px;
  margin: 0 auto;
  padding: 2rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  h2 {
    margin-bottom: 1.5rem;
    color: #333;
  }
}

.form-group {
  margin-bottom: 1rem;

  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 500;
    color: #333;
  }

  input {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;
    box-sizing: border-box;

    &:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
  }
}

.btn-primary, .btn-google {
  width: 100%;
  padding: 0.75rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  margin-bottom: 1rem;
}

.btn-primary {
  background: #667eea;
  color: white;

  &:hover {
    background: #5568d3;
  }
}

.btn-google {
  background: white;
  color: #333;
  border: 1px solid #ddd;

  &:hover {
    background: #f5f5f5;
  }
}

.divider {
  text-align: center;
  margin: 1.5rem 0;
  color: #999;
  position: relative;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: 50%;
    width: 45%;
    height: 1px;
    background: #ddd;
  }

  &::before {
    left: 0;
  }

  &::after {
    right: 0;
  }
}

.form-footer {
  text-align: center;
  color: #666;

  a {
    color: #667eea;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}

.error-message {
  margin-top: 1rem;
  padding: 0.75rem;
  background: #ffebee;
  color: #c62828;
  border-radius: 4px;
}
</style>
