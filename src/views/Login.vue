<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-card">
        <!-- Header -->
        <div class="login-header">
          <div class="logo-section">
            <div class="logo-icon">🏗️</div>
            <h2 class="login-title">Admin Access</h2>
            <p class="login-subtitle">Sign in to your CDD Dashboard</p>
          </div>
        </div>

        <!-- Login Form -->
        <form @submit.prevent="handleLogin" class="login-form">
          <!-- Email Field -->
          <div class="form-group">
            <label for="email" class="form-label">Email Address</label>
            <div class="input-wrapper">
              <input
                id="email"
                v-model="email"
                type="email"
                required
                class="form-input"
                :class="{ 'input-error': emailError }"
                placeholder="admin@cdd.com"
                autocomplete="email"
              >
              <div class="input-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              </div>
            </div>
            <span v-if="emailError" class="error-message">{{ emailError }}</span>
          </div>

          <!-- Password Field -->
          <div class="form-group">
            <label for="password" class="form-label">Password</label>
            <div class="input-wrapper">
              <input
                id="password"
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                required
                class="form-input"
                :class="{ 'input-error': passwordError }"
                placeholder="Enter your password"
                autocomplete="current-password"
              >
              <button
                type="button"
                @click="showPassword = !showPassword"
                class="password-toggle"
              >
                <svg v-if="showPassword" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L8.464 8.464m1.414 1.414L6.343 6.343m11.314 11.314a2 2 0 01-2.828 0L9.172 12l5.657-5.657a2 2 0 012.828 0L21 9.686" />
                </svg>
                <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </button>
            </div>
            <span v-if="passwordError" class="error-message">{{ passwordError }}</span>
          </div>

          <!-- Remember Me -->
          <div class="form-group">
            <label class="checkbox-wrapper">
              <input
                v-model="rememberMe"
                type="checkbox"
                class="checkbox-input"
              >
              <span class="checkbox-custom"></span>
              <span class="checkbox-label">Keep me signed in</span>
            </label>
          </div>

          <!-- Error Message -->
          <div v-if="authStore.error" class="alert alert-error">
            <svg class="alert-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <circle cx="12" cy="12" r="10"/>
              <line x1="15" y1="9" x2="9" y2="15"/>
              <line x1="9" y1="9" x2="15" y2="15"/>
            </svg>
            <span>{{ authStore.error }}</span>
          </div>

          <!-- Submit Button -->
          <button
            type="submit"
            :disabled="authStore.loading"
            class="submit-btn"
            :class="{ 'btn-loading': authStore.loading }"
          >
            <span v-if="authStore.loading" class="loading-spinner"></span>
            <span>{{ authStore.loading ? 'Signing In...' : 'Sign In' }}</span>
          </button>
        </form>

        <!-- Test Backend Connection -->
        <div class="backend-test">
          <button @click="testBackend" class="test-btn" :disabled="testingBackend">
            {{ testingBackend ? 'Testing...' : 'Test Backend Connection' }}
          </button>
          <div v-if="backendResult" class="backend-result" :class="{ success: backendSuccess, error: !backendSuccess }">
            {{ backendResult }}
          </div>
        </div>

        <!-- Footer -->
        <div class="login-footer">
          <p class="footer-text">
            <router-link to="/" class="footer-link">← Back to Website</router-link>
          </p>
          <p class="demo-info">
            Demo Login: admin@cdd.com / admin123
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { apiService } from '@/services/api'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

// Form fields using individual refs
const email = ref('')
const password = ref('')
const rememberMe = ref(false)
const showPassword = ref(false)

// Error fields
const emailError = ref('')
const passwordError = ref('')

// Backend testing
const testingBackend = ref(false)
const backendResult = ref('')
const backendSuccess = ref(false)

// Clear any previous errors when component mounts
onMounted(() => {
  authStore.clearError()
})

function validateForm() {
  emailError.value = ''
  passwordError.value = ''

  if (!email.value) {
    emailError.value = 'Email is required'
    return false
  }

  if (!email.value.includes('@')) {
    emailError.value = 'Please enter a valid email address'
    return false
  }

  if (!password.value) {
    passwordError.value = 'Password is required'
    return false
  }

  if (password.value.length < 6) {
    passwordError.value = 'Password must be at least 6 characters'
    return false
  }

  return true
}

async function handleLogin() {
  if (!validateForm()) {
    return
  }

  authStore.clearError()

  const result = await authStore.login({
    email: email.value,
    password: password.value
  })

  if (result.success) {
    // Redirect to dashboard or original requested page
    const redirectTo = route.query.redirect || '/dashboard'
    router.push(redirectTo)
  }
}

async function testBackend() {
  testingBackend.value = true
  backendResult.value = ''

  try {
    const response = await apiService.getStatus()
    backendSuccess.value = true
    backendResult.value = `✅ ${response.data}`
  } catch (error) {
    backendSuccess.value = false
    backendResult.value = `❌ Connection failed - ${error.message}`
  } finally {
    testingBackend.value = false
  }
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.login-container {
  width: 100%;
  max-width: 400px;
}

.login-card {
  background: white;
  border-radius: 1rem;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  overflow: hidden;
  animation: slideIn 0.6s ease-out;
}

.login-header {
  padding: 2rem 2rem 1rem;
  text-align: center;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
}

.logo-section {
  margin-bottom: 1rem;
}

.logo-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  display: inline-block;
  animation: bounce 2s infinite;
}

.login-title {
  font-size: 1.875rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.login-subtitle {
  color: #6b7280;
  font-size: 0.875rem;
}

.login-form {
  padding: 2rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.5rem;
}

.input-wrapper {
  position: relative;
}

.form-input {
  width: 100%;
  padding: 0.75rem 1rem;
  padding-right: 2.5rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: all 0.3s ease;
  background: #f9fafb;
}

.form-input:focus {
  outline: none;
  border-color: #3b82f6;
  background: white;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-input.input-error {
  border-color: #ef4444;
  background: #fef2f2;
}

.input-icon {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  width: 1.25rem;
  height: 1.25rem;
  color: #9ca3af;
  pointer-events: none;
}

.password-toggle {
  position: absolute;
  right: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  width: 1.25rem;
  height: 1.25rem;
  color: #9ca3af;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  transition: color 0.3s ease;
}

.password-toggle:hover {
  color: #6b7280;
}

.checkbox-wrapper {
  display: flex;
  align-items: center;
  cursor: pointer;
  font-size: 0.875rem;
  color: #374151;
}

.checkbox-input {
  position: absolute;
  opacity: 0;
  pointer-events: none;
}

.checkbox-custom {
  width: 1.25rem;
  height: 1.25rem;
  border: 2px solid #d1d5db;
  border-radius: 0.25rem;
  margin-right: 0.75rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  background: white;
}

.checkbox-input:checked + .checkbox-custom {
  background: #3b82f6;
  border-color: #3b82f6;
}

.checkbox-input:checked + .checkbox-custom::after {
  content: '✓';
  color: white;
  font-weight: bold;
  font-size: 0.875rem;
}

.error-message {
  color: #ef4444;
  font-size: 0.75rem;
  margin-top: 0.25rem;
  display: block;
}

.alert {
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
}

.alert-error {
  background: #fef2f2;
  color: #dc2626;
  border: 1px solid #fecaca;
}

.alert-icon {
  width: 1rem;
  height: 1rem;
  flex-shrink: 0;
}

.submit-btn {
  width: 100%;
  padding: 0.875rem 1rem;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
  transform: none;
}

.loading-spinner {
  width: 1rem;
  height: 1rem;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.backend-test {
  padding: 1rem 2rem;
  border-top: 1px solid #e5e7eb;
  background: #f8fafc;
}

.test-btn {
  width: 100%;
  padding: 0.5rem 1rem;
  background: #6b7280;
  color: white;
  border: none;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  cursor: pointer;
  transition: background 0.3s ease;
}

.test-btn:hover:not(:disabled) {
  background: #4b5563;
}

.test-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.backend-result {
  margin-top: 0.75rem;
  padding: 0.5rem;
  border-radius: 0.375rem;
  font-size: 0.75rem;
  font-family: monospace;
}

.backend-result.success {
  background: #d1fae5;
  color: #047857;
  border: 1px solid #a7f3d0;
}

.backend-result.error {
  background: #fef2f2;
  color: #dc2626;
  border: 1px solid #fecaca;
}

.login-footer {
  padding: 1.5rem 2rem;
  background: #f8fafc;
  text-align: center;
  border-top: 1px solid #e5e7eb;
}

.footer-text {
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0 0 0.5rem 0;
}

.footer-link {
  color: #3b82f6;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.footer-link:hover {
  color: #1d4ed8;
}

.demo-info {
  font-size: 0.75rem;
  color: #9ca3af;
  font-family: monospace;
  margin: 0;
}

/* Animations */
@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10px);
  }
  60% {
    transform: translateY(-5px);
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Responsive Design */
@media (max-width: 480px) {
  .login-form {
    padding: 1.5rem;
  }

  .login-header {
    padding: 1.5rem 1.5rem 1rem;
  }

  .login-footer {
    padding: 1rem 1.5rem;
  }

  .login-title {
    font-size: 1.5rem;
  }
}
</style>