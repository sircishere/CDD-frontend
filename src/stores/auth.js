import { defineStore } from 'pinia'
import { ref } from 'vue'
import { apiService } from '@/services/api'

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref(false)
  const user = ref(null)
  const loading = ref(false)
  const error = ref('')

  const login = async (credentials) => {
    loading.value = true
    error.value = ''

    try {
      // Call the real backend API
      const response = await apiService.login({
        username: credentials.email.split('@')[0], // Convert email to username
        password: credentials.password
      })

      if (response.data.success) {
        isAuthenticated.value = true
        user.value = {
          id: 1,
          email: response.data.user.email,
          name: response.data.user.username,
          role: response.data.user.role.toLowerCase()
        }

        // Store auth state in localStorage
        localStorage.setItem('cdd_auth', JSON.stringify({
          isAuthenticated: true,
          user: user.value
        }))

        return { success: true }
      } else {
        error.value = response.data.message || 'Login failed'
        return { success: false, error: error.value }
      }
    } catch (err) {
      error.value = err.message || 'Login failed. Please try again.'
      return { success: false, error: error.value }
    } finally {
      loading.value = false
    }
  }

  const logout = async () => {
    isAuthenticated.value = false
    user.value = null
    error.value = ''

    // Remove auth state from localStorage
    localStorage.removeItem('cdd_auth')
  }

  const checkAuthState = () => {
    try {
      const stored = localStorage.getItem('cdd_auth')
      if (stored) {
        const authData = JSON.parse(stored)
        if (authData.isAuthenticated && authData.user) {
          isAuthenticated.value = true
          user.value = authData.user
        }
      }
    } catch (err) {
      console.error('Error checking auth state:', err)
      localStorage.removeItem('cdd_auth')
    }
  }

  const clearError = () => {
    error.value = ''
  }

  // Initialize auth state on store creation
  checkAuthState()

  return {
    isAuthenticated,
    user,
    loading,
    error,
    login,
    logout,
    checkAuthState,
    clearError
  }
})