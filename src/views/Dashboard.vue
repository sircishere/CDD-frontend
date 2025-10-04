<template>
  <div class="dashboard">
    <!-- Header -->
    <div class="dashboard-header">
      <div class="container">
        <div class="header-content">
          <div class="header-left">
            <h1 class="page-title">CDD Dashboard</h1>
            <p class="page-subtitle">Construction Document Management System</p>
            <div class="user-info">
              <span class="user-name">{{ authStore.user?.name || 'User' }}</span>
              <span class="user-role">{{ authStore.user?.role || 'Member' }}</span>
            </div>
          </div>
          <div class="header-actions">
            <button @click="logout" class="btn btn-secondary">
              <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"/>
              </svg>
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="dashboard-content">
      <div class="container">
        <!-- Status Cards -->
        <div class="status-grid">
          <div class="status-card success">
            <div class="status-icon">✅</div>
            <div class="status-content">
              <h3>Authentication</h3>
              <p>Successfully logged into CDD frontend</p>
            </div>
          </div>

          <div class="status-card" :class="{ success: backendConnected, warning: !backendConnected }">
            <div class="status-icon">{{ backendConnected ? '🔗' : '⚠️' }}</div>
            <div class="status-content">
              <h3>Backend Connection</h3>
              <p>{{ backendStatusText }}</p>
            </div>
          </div>

          <div class="status-card info">
            <div class="status-icon">🏗️</div>
            <div class="status-content">
              <h3>Projects</h3>
              <p>Ready to manage construction documents</p>
            </div>
          </div>
        </div>

        <!-- Backend Integration Section -->
        <div class="integration-section">
          <div class="section-header">
            <h2 class="section-title">Backend Integration</h2>
            <p class="section-subtitle">
              CDD frontend is configured to work with the cdd-construction backend server
            </p>
          </div>

          <div class="integration-card">
            <div class="integration-info">
              <div class="info-grid">
                <div class="info-item">
                  <span class="info-label">Backend URL:</span>
                  <span class="info-value">http://localhost:8080</span>
                </div>
                <div class="info-item">
                  <span class="info-label">API Endpoint:</span>
                  <span class="info-value">/api</span>
                </div>
                <div class="info-item">
                  <span class="info-label">Status:</span>
                  <span class="info-value" :class="backendConnected ? 'success' : 'error'">
                    {{ backendStatusText }}
                  </span>
                </div>
              </div>

              <div class="integration-actions">
                <button @click="testBackendConnection" class="btn btn-primary" :disabled="testing">
                  <span v-if="testing" class="loading-spinner"></span>
                  {{ testing ? 'Testing...' : 'Test Backend Connection' }}
                </button>
                <a href="http://localhost:8080" target="_blank" class="btn btn-secondary">
                  Open Backend Server
                </a>
              </div>

              <div v-if="testResult" class="test-result" :class="{ success: testSuccess, error: !testSuccess }">
                <h4>Connection Test Result:</h4>
                <pre>{{ testResult }}</pre>
              </div>
            </div>
          </div>
        </div>

        <!-- Features Section -->
        <div class="features-section">
          <h2 class="section-title">Available Features</h2>
          <div class="features-grid">
            <div class="feature-card">
              <div class="feature-icon">🔐</div>
              <h3>Authentication System</h3>
              <p>Secure login with role-based access control</p>
              <div class="feature-status online">Online</div>
            </div>

            <div class="feature-card">
              <div class="feature-icon">📁</div>
              <h3>Document Management</h3>
              <p>File and directory management via backend</p>
              <div class="feature-status" :class="backendConnected ? 'online' : 'offline'">
                {{ backendConnected ? 'Available' : 'Backend Required' }}
              </div>
            </div>

            <div class="feature-card">
              <div class="feature-icon">📊</div>
              <h3>Project Analytics</h3>
              <p>Track progress and generate reports</p>
              <div class="feature-status" :class="backendConnected ? 'online' : 'offline'">
                {{ backendConnected ? 'Available' : 'Backend Required' }}
              </div>
            </div>

            <div class="feature-card">
              <div class="feature-icon">👥</div>
              <h3>Team Collaboration</h3>
              <p>Multi-user document sharing and editing</p>
              <div class="feature-status" :class="backendConnected ? 'online' : 'offline'">
                {{ backendConnected ? 'Available' : 'Backend Required' }}
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Actions -->
        <div class="actions-section">
          <h2 class="section-title">Quick Actions</h2>
          <div class="actions-grid">
            <button class="action-card" :disabled="!backendConnected">
              <div class="action-icon">📂</div>
              <h3>Browse Files</h3>
              <p>Access project documents</p>
            </button>

            <button class="action-card" :disabled="!backendConnected">
              <div class="action-icon">📤</div>
              <h3>Upload Document</h3>
              <p>Add new project files</p>
            </button>

            <button class="action-card" :disabled="!backendConnected">
              <div class="action-icon">📋</div>
              <h3>Create Project</h3>
              <p>Start a new project</p>
            </button>

            <button class="action-card">
              <div class="action-icon">⚙️</div>
              <h3>Settings</h3>
              <p>Configure your account</p>
            </button>
          </div>
        </div>

        <!-- Live Directory Browser -->
        <DirectoryBrowser v-if="backendConnected" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { apiService } from '@/services/api'
import DirectoryBrowser from '@/components/DirectoryBrowser.vue'

const router = useRouter()
const authStore = useAuthStore()

const testing = ref(false)
const backendConnected = ref(false)
const backendStatusText = ref('Not tested')
const testResult = ref('')
const testSuccess = ref(false)

const logout = async () => {
  await authStore.logout()
  router.push('/')
}

const testBackendConnection = async () => {
  testing.value = true
  testResult.value = ''

  try {
    // Test status endpoint
    const statusResponse = await apiService.getStatus()

    // Test authenticated endpoint
    const dirsResponse = await apiService.getRootDirectories()

    backendConnected.value = true
    backendStatusText.value = 'Connected'
    testSuccess.value = true
    testResult.value = `✅ Status: ${statusResponse.data}\n✅ Auth: Working\n✅ Directories: ${dirsResponse.data.length} found`

  } catch (error) {
    backendConnected.value = false
    backendStatusText.value = 'Backend unavailable'
    testSuccess.value = false
    testResult.value = `❌ Connection failed: ${error.message}`
  } finally {
    testing.value = false
  }
}

// Lifecycle
onMounted(() => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
    return
  }

  // Auto-test backend connection on load
  testBackendConnection()
})
</script>

<style scoped>
.dashboard {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.dashboard-header {
  background: white;
  border-bottom: 1px solid #e2e8f0;
  padding: 2rem 0;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 2rem;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.page-subtitle {
  color: #6b7280;
  font-size: 1.25rem;
  margin-bottom: 1rem;
}

.user-info {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.user-name {
  font-weight: 600;
  color: #374151;
}

.user-role {
  font-size: 0.875rem;
  color: #9ca3af;
  text-transform: uppercase;
  font-weight: 500;
}

.header-actions {
  display: flex;
  gap: 1rem;
}

.btn-icon {
  width: 1.25rem;
  height: 1.25rem;
}

.dashboard-content {
  padding: 2rem 0;
}

.status-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.status-card {
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  border-left: 4px solid #e5e7eb;
}

.status-card.success {
  border-left-color: #10b981;
}

.status-card.warning {
  border-left-color: #f59e0b;
}

.status-card.info {
  border-left-color: #3b82f6;
}

.status-icon {
  font-size: 2rem;
}

.status-content h3 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.25rem;
}

.status-content p {
  color: #6b7280;
  font-size: 0.875rem;
}

.integration-section,
.features-section,
.actions-section {
  margin-bottom: 3rem;
}

.section-header {
  text-align: center;
  margin-bottom: 2rem;
}

.section-title {
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.section-subtitle {
  color: #6b7280;
  font-size: 1.125rem;
}

.integration-card {
  background: white;
  border-radius: 1rem;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: #f8fafc;
  border-radius: 0.5rem;
  border: 1px solid #e2e8f0;
}

.info-label {
  font-weight: 500;
  color: #374151;
}

.info-value {
  font-family: monospace;
  font-size: 0.875rem;
  color: #6b7280;
}

.info-value.success {
  color: #10b981;
  font-weight: 600;
}

.info-value.error {
  color: #ef4444;
  font-weight: 600;
}

.integration-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}

.test-result {
  padding: 1rem;
  border-radius: 0.5rem;
  border: 1px solid #e2e8f0;
}

.test-result h4 {
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.test-result.success {
  background: #d1fae5;
  border-color: #a7f3d0;
  color: #047857;
}

.test-result.error {
  background: #fef2f2;
  border-color: #fecaca;
  color: #dc2626;
}

.test-result pre {
  background: white;
  padding: 0.75rem;
  border-radius: 0.375rem;
  font-family: monospace;
  font-size: 0.875rem;
  margin: 0;
  white-space: pre-wrap;
  word-break: break-word;
}

.features-grid,
.actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
}

.feature-card {
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
  position: relative;
}

.feature-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  display: block;
}

.feature-card h3 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.feature-card p {
  color: #6b7280;
  font-size: 0.875rem;
  margin-bottom: 1rem;
}

.feature-status {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
}

.feature-status.online {
  background: #d1fae5;
  color: #047857;
}

.feature-status.offline {
  background: #fef2f2;
  color: #dc2626;
}

.action-card {
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  text-align: center;
  border: 1px solid #e2e8f0;
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-card:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 8px 15px rgba(0, 0, 0, 0.1);
  border-color: #3b82f6;
}

.action-card:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.action-icon {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  display: block;
}

.action-card h3 {
  font-size: 1.125rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.action-card p {
  color: #6b7280;
  font-size: 0.875rem;
}

.loading-spinner {
  width: 1rem;
  height: 1rem;
  border: 2px solid transparent;
  border-top: 2px solid currentColor;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Responsive */
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    align-items: stretch;
  }

  .page-title {
    font-size: 2rem;
  }

  .integration-actions {
    flex-direction: column;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }
}
</style>