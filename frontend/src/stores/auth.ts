import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  twoFaEnabled: boolean
  twoFaMethod?: 'email' | 'authenticator'
}

interface LoginPayload {
  email: string
  password: string
  twoFaCode?: string
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string>(localStorage.getItem('token') || '')
  const refreshToken = ref<string>(localStorage.getItem('refreshToken') || '')
  const isLoggedIn = computed(() => !!token.value && !!user.value)
  const needs2FA = ref(false)
  const twoFAMethod = ref<'email' | 'authenticator' | null>(null)

  const setAuth = (newUser: User, newToken: string, newRefreshToken: string) => {
    user.value = newUser
    token.value = newToken
    refreshToken.value = newRefreshToken
    localStorage.setItem('token', newToken)
    localStorage.setItem('refreshToken', newRefreshToken)
    axios.defaults.headers.common['Authorization'] = `Bearer ${newToken}`
  }

  const register = async (data: {
    firstName: string
    lastName: string
    email: string
    password: string
    confirmPassword: string
  }) => {
    try {
      const response = await axios.post('/api/auth/register', data)
      return response.data
    } catch (error) {
      console.error('Registration error:', error)
      throw error
    }
  }

  const login = async (credentials: LoginPayload) => {
    try {
      const response = await axios.post('/api/auth/login', credentials)
      
      if (response.data.requiresTwoFA) {
        needs2FA.value = true
        twoFAMethod.value = response.data.twoFAMethod
        return response.data
      }

      setAuth(response.data.user, response.data.token, response.data.refreshToken)
      return response.data
    } catch (error) {
      console.error('Login error:', error)
      throw error
    }
  }

  const loginWithGoogle = async (googleToken: string) => {
    try {
      const response = await axios.post('/api/auth/google', { token: googleToken })
      
      if (response.data.requiresTwoFA) {
        needs2FA.value = true
        twoFAMethod.value = response.data.twoFAMethod
        return response.data
      }

      setAuth(response.data.user, response.data.token, response.data.refreshToken)
      return response.data
    } catch (error) {
      console.error('Google login error:', error)
      throw error
    }
  }

  const verify2FA = async (code: string) => {
    try {
      const response = await axios.post('/api/auth/verify-2fa', { code })
      setAuth(response.data.user, response.data.token, response.data.refreshToken)
      needs2FA.value = false
      return response.data
    } catch (error) {
      console.error('2FA verification error:', error)
      throw error
    }
  }

  const refreshAccessToken = async () => {
    try {
      const response = await axios.post('/api/auth/refresh', {
        refreshToken: refreshToken.value
      })
      token.value = response.data.token
      localStorage.setItem('token', response.data.token)
      axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`
      return response.data
    } catch (error) {
      logout()
      throw error
    }
  }

  const logout = () => {
    user.value = null
    token.value = ''
    refreshToken.value = ''
    needs2FA.value = false
    localStorage.removeItem('token')
    localStorage.removeItem('refreshToken')
    delete axios.defaults.headers.common['Authorization']
  }

  // Set up axios interceptor for token refresh
  axios.interceptors.response.use(
    (response) => response,
    async (error) => {
      if (error.response?.status === 401 && refreshToken.value) {
        try {
          await refreshAccessToken()
          return axios(error.config)
        } catch {
          logout()
        }
      }
      return Promise.reject(error)
    }
  )

  return {
    user,
    token,
    isLoggedIn,
    needs2FA,
    twoFAMethod,
    setAuth,
    register,
    login,
    loginWithGoogle,
    verify2FA,
    refreshAccessToken,
    logout
  }
})
