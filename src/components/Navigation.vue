<template>
  <nav class="navbar">
    <div class="container">
      <div class="nav-content">
        <!-- Logo -->
        <router-link to="/" class="logo">
          <div class="logo-icon">🏗️</div>
          <span class="logo-text">CDD</span>
        </router-link>

        <!-- Desktop Navigation -->
        <div class="nav-links desktop-nav">
          <router-link to="/" class="nav-link">Home</router-link>
          <router-link to="/services" class="nav-link">Services</router-link>
          <router-link to="/portfolio" class="nav-link">Portfolio</router-link>
          <router-link to="/about" class="nav-link">About</router-link>
          <router-link to="/contact" class="nav-link">Contact</router-link>
        </div>

        <!-- Auth Section -->
        <div class="nav-auth desktop-nav">
          <router-link v-if="!authStore.isAuthenticated" to="/login" class="btn btn-primary">
            Login
          </router-link>
          <div v-else class="auth-menu">
            <router-link to="/dashboard" class="btn btn-secondary">
              Dashboard
            </router-link>
            <button @click="handleLogout" class="btn btn-secondary">
              Logout
            </button>
          </div>
        </div>

        <!-- Mobile Menu Button -->
        <button @click="toggleMobileMenu" class="mobile-menu-btn">
          <span class="hamburger" :class="{ open: mobileMenuOpen }"></span>
        </button>
      </div>

      <!-- Mobile Navigation -->
      <div class="mobile-nav" :class="{ open: mobileMenuOpen }">
        <div class="mobile-nav-links">
          <router-link to="/" class="mobile-nav-link" @click="closeMobileMenu">Home</router-link>
          <router-link to="/services" class="mobile-nav-link" @click="closeMobileMenu">Services</router-link>
          <router-link to="/portfolio" class="mobile-nav-link" @click="closeMobileMenu">Portfolio</router-link>
          <router-link to="/about" class="mobile-nav-link" @click="closeMobileMenu">About</router-link>
          <router-link to="/contact" class="mobile-nav-link" @click="closeMobileMenu">Contact</router-link>

          <div class="mobile-auth">
            <router-link v-if="!authStore.isAuthenticated" to="/login" class="btn btn-primary" @click="closeMobileMenu">
              Login
            </router-link>
            <div v-else class="mobile-auth-menu">
              <router-link to="/dashboard" class="btn btn-secondary" @click="closeMobileMenu">
                Dashboard
              </router-link>
              <button @click="handleLogout" class="btn btn-secondary">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const mobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}

const handleLogout = async () => {
  await authStore.logout()
  closeMobileMenu()
  router.push('/')
}
</script>

<style scoped>
.navbar {
  background: white;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 0;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  font-size: 1.5rem;
  color: #1f2937;
}

.logo-icon {
  font-size: 2rem;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 2rem;
}

.nav-link {
  color: #4b5563;
  font-weight: 500;
  transition: color 0.3s ease;
  position: relative;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: #3b82f6;
}

.nav-link.router-link-active::after {
  content: '';
  position: absolute;
  bottom: -0.5rem;
  left: 0;
  right: 0;
  height: 2px;
  background: #3b82f6;
}

.nav-auth {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.auth-menu {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.mobile-menu-btn {
  display: none;
  flex-direction: column;
  justify-content: center;
  width: 2rem;
  height: 2rem;
  background: none;
  border: none;
  cursor: pointer;
}

.hamburger {
  width: 1.5rem;
  height: 2px;
  background: #4b5563;
  transition: all 0.3s ease;
  position: relative;
}

.hamburger::before,
.hamburger::after {
  content: '';
  position: absolute;
  width: 1.5rem;
  height: 2px;
  background: #4b5563;
  transition: all 0.3s ease;
}

.hamburger::before {
  top: -0.5rem;
}

.hamburger::after {
  bottom: -0.5rem;
}

.hamburger.open {
  background: transparent;
}

.hamburger.open::before {
  transform: rotate(45deg);
  top: 0;
}

.hamburger.open::after {
  transform: rotate(-45deg);
  bottom: 0;
}

.mobile-nav {
  display: none;
  background: white;
  border-top: 1px solid #e5e7eb;
  padding: 1rem 0;
}

.mobile-nav.open {
  display: block;
}

.mobile-nav-links {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.mobile-nav-link {
  color: #4b5563;
  font-weight: 500;
  padding: 0.5rem 0;
  border-bottom: 1px solid #f3f4f6;
}

.mobile-nav-link:hover,
.mobile-nav-link.router-link-active {
  color: #3b82f6;
}

.mobile-auth {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
}

.mobile-auth-menu {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

@media (max-width: 768px) {
  .desktop-nav {
    display: none;
  }

  .mobile-menu-btn {
    display: flex;
  }
}
</style>