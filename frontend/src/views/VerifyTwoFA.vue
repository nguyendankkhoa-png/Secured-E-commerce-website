<template>
  <div class="verify-2fa">
    <h2>Two-Factor Authentication</h2>
    <p>Enter the code from your {{ authStore.twoFAMethod === 'authenticator' ? 'authenticator app' : 'email' }}</p>

    <form @submit.prevent="handleVerify2FA">
      <div class="form-group">
        <label>Verification Code</label>
        <input 
          v-model="code" 
          type="text" 
          placeholder="000000"
          maxlength="6"
          required
        />
      </div>

      <button type="submit" class="btn-primary">Verify</button>
    </form>

    <div v-if="error" class="error-message">{{ error }}</div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const code = ref('')
const error = ref('')

const handleVerify2FA = async () => {
  error.value = ''

  try {
    await authStore.verify2FA(code.value)
    router.push('/')
  } catch (err: any) {
    error.value = err.response?.data?.message || '2FA verification failed'
  }
}
</script>

<style scoped lang="scss">
.verify-2fa {
  max-width: 400px;
  margin: 0 auto;
  padding: 2rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  h2 {
    margin-bottom: 1rem;
    color: #333;
  }

  p {
    color: #666;
    margin-bottom: 1.5rem;
  }
}

.form-group {
  margin-bottom: 1.5rem;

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
    font-size: 1.5rem;
    letter-spacing: 0.5rem;
    text-align: center;
    box-sizing: border-box;

    &:focus {
      outline: none;
      border-color: #667eea;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }
  }
}

.btn-primary {
  width: 100%;
  padding: 0.75rem;
  background: #667eea;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.3s;

  &:hover {
    background: #5568d3;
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
