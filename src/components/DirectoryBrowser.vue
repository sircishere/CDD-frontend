<template>
  <div class="directory-browser">
    <div class="browser-header">
      <h3>Directory Browser</h3>
      <div class="header-actions">
        <button
          @click="createFolder"
          class="btn btn-primary"
          :disabled="!selectedDirectory || creatingFolder"
        >
          {{ creatingFolder ? 'Creating...' : 'Create Folder' }}
        </button>
        <button
          @click="triggerFileUpload"
          class="btn btn-primary"
          :disabled="!selectedDirectory || uploadingFile"
        >
          {{ uploadingFile ? 'Uploading...' : 'Upload File' }}
        </button>
        <input
          ref="fileInput"
          type="file"
          style="display: none"
          @change="handleFileSelect"
        />
        <button @click="loadDirectories" class="btn btn-secondary" :disabled="loading">
          {{ loading ? 'Loading...' : 'Refresh' }}
        </button>
      </div>
    </div>

    <div v-if="selectedDirectory" class="selected-info">
      <span class="selected-label">Selected:</span>
      <span class="selected-name">{{ selectedDirectory.name }}</span>
      <span class="selected-path">{{ selectedDirectory.fullPath }}</span>
    </div>

    <div v-if="loading" class="loading">
      <div class="loading-spinner"></div>
      Loading directories...
    </div>

    <div v-else-if="error" class="error">
      <span class="error-icon">❌</span>
      {{ error }}
    </div>

    <div v-else-if="directories.length === 0" class="empty">
      <span class="empty-icon">📁</span>
      No directories found
    </div>

    <div v-else class="directory-list">
      <DirectoryTreeItem
        v-for="directory in rootDirectories"
        :key="directory.id"
        :directory="directory"
        :selected-id="selectedDirectory?.id"
        :expanded-ids="expandedIds"
        @select="selectDirectory"
        @toggle="toggleExpand"
      />
    </div>

    <!-- Folder Creation Modal -->
    <div v-if="showCreateModal" class="modal-overlay" @click="closeModal">
      <div class="modal" @click.stop>
        <div class="modal-header">
          <h3>Create New Folder</h3>
          <button @click="closeModal" class="close-btn">&times;</button>
        </div>
        <div class="modal-body">
          <p class="modal-text">
            Creating folder in: <strong>{{ selectedDirectory?.fullPath }}</strong>
          </p>
          <input
            v-model="newFolderName"
            type="text"
            placeholder="Enter folder name"
            class="folder-input"
            @keydown.enter="submitCreateFolder"
            @keydown.escape="closeModal"
            ref="folderNameInput"
          >
          <div v-if="createError" class="modal-error">
            {{ createError }}
          </div>
        </div>
        <div class="modal-actions">
          <button @click="closeModal" class="btn btn-secondary">Cancel</button>
          <button
            @click="submitCreateFolder"
            class="btn btn-primary"
            :disabled="!newFolderName.trim() || creatingFolder"
          >
            {{ creatingFolder ? 'Creating...' : 'Create' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, computed, provide } from 'vue'
import { apiService } from '@/services/api'
import DirectoryTreeItem from './DirectoryTreeItem.vue'

const directories = ref([])
const files = ref([])
const loading = ref(false)
const error = ref('')

// Tree state
const expandedIds = ref(new Set())

// Selection state
const selectedDirectory = ref(null)

// Provide directories and files to all child components
provide('allDirectories', directories)
provide('allFiles', files)

// Compute root directories (those without parent)
const rootDirectories = computed(() => {
  return directories.value.filter(dir => !dir.parentId || dir.directoryType === 'root')
})

// Modal state
const showCreateModal = ref(false)
const newFolderName = ref('')
const creatingFolder = ref(false)
const createError = ref('')
const folderNameInput = ref(null)

// File upload state
const fileInput = ref(null)
const uploadingFile = ref(false)
const uploadError = ref('')

const loadDirectories = async () => {
  loading.value = true
  error.value = ''

  try {
    const [dirResponse, fileResponse] = await Promise.all([
      apiService.getDirectories(),
      apiService.getFiles()
    ])
    directories.value = dirResponse.data
    files.value = fileResponse.data

    console.log('Loaded directories:', directories.value)
    console.log('Loaded files:', files.value)
  } catch (err) {
    error.value = err.message || 'Failed to load directories and files'
    console.error('Load error:', err)
  } finally {
    loading.value = false
  }
}

const selectDirectory = (directory) => {
  selectedDirectory.value = directory
}

const toggleExpand = (directoryId) => {
  if (expandedIds.value.has(directoryId)) {
    expandedIds.value.delete(directoryId)
  } else {
    expandedIds.value.add(directoryId)
  }
  // Trigger reactivity
  expandedIds.value = new Set(expandedIds.value)
}

const createFolder = () => {
  if (!selectedDirectory.value) return

  showCreateModal.value = true
  newFolderName.value = ''
  createError.value = ''

  // Focus input after modal opens
  nextTick(() => {
    if (folderNameInput.value) {
      folderNameInput.value.focus()
    }
  })
}

const closeModal = () => {
  showCreateModal.value = false
  newFolderName.value = ''
  createError.value = ''
}

const submitCreateFolder = async () => {
  if (!newFolderName.value.trim() || !selectedDirectory.value) return

  creatingFolder.value = true
  createError.value = ''

  try {
    const folderData = {
      name: newFolderName.value.trim(),
      parentDirectoryId: selectedDirectory.value.id,
      directoryType: 'folder'
    }

    await apiService.createDirectory(folderData)

    // Success! Close modal and refresh directories
    closeModal()
    await loadDirectories()

  } catch (err) {
    createError.value = err.message || 'Failed to create folder'
  } finally {
    creatingFolder.value = false
  }
}

const triggerFileUpload = () => {
  if (!selectedDirectory.value) return
  fileInput.value.click()
}

const handleFileSelect = async (event) => {
  const file = event.target.files[0]
  if (!file || !selectedDirectory.value) return

  uploadingFile.value = true
  uploadError.value = ''

  try {
    const response = await apiService.uploadFile(file, selectedDirectory.value.id)

    // Show success message (you could add a toast notification here)
    console.log('File uploaded successfully:', response.data)

    // Reset file input
    if (fileInput.value) {
      fileInput.value.value = ''
    }

    // Optionally refresh the directory to show the uploaded file
    await loadDirectories()

  } catch (err) {
    uploadError.value = err.message || 'Failed to upload file'
    console.error('Upload error:', uploadError.value)
  } finally {
    uploadingFile.value = false
  }
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString()
}

onMounted(() => {
  loadDirectories()
})
</script>

<style scoped>
.directory-browser {
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  border: 1px solid #e2e8f0;
  margin-top: 2rem;
}

.browser-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e2e8f0;
}

.browser-header h3 {
  margin: 0;
  color: #1f2937;
  font-size: 1.25rem;
  font-weight: 600;
}

.header-actions {
  display: flex;
  gap: 0.75rem;
}

.selected-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  background: #eff6ff;
  border: 1px solid #dbeafe;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
}

.selected-label {
  font-weight: 600;
  color: #1e40af;
  font-size: 0.875rem;
}

.selected-name {
  font-weight: 600;
  color: #1f2937;
}

.selected-path {
  font-family: monospace;
  font-size: 0.875rem;
  color: #6b7280;
}

.loading {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 2rem;
  text-align: center;
  color: #6b7280;
}

.loading-spinner {
  width: 1.5rem;
  height: 1.5rem;
  border: 2px solid transparent;
  border-top: 2px solid #3b82f6;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.error {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem;
  background: #fef2f2;
  color: #dc2626;
  border-radius: 0.5rem;
  border: 1px solid #fecaca;
}

.empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  padding: 2rem;
  color: #6b7280;
}

.empty-icon {
  font-size: 2rem;
  opacity: 0.5;
}

.directory-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Modal Styles */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal {
  background: white;
  border-radius: 1rem;
  max-width: 500px;
  width: 90%;
  max-height: 80vh;
  overflow: hidden;
  box-shadow: 0 20px 25px rgba(0, 0, 0, 0.1);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
  border-bottom: 1px solid #e2e8f0;
}

.modal-header h3 {
  margin: 0;
  color: #1f2937;
  font-size: 1.25rem;
  font-weight: 600;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  cursor: pointer;
  color: #6b7280;
  padding: 0;
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s ease;
}

.close-btn:hover {
  background: #f3f4f6;
  color: #374151;
}

.modal-body {
  padding: 1.5rem;
}

.modal-text {
  margin: 0 0 1rem 0;
  color: #6b7280;
}

.folder-input {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #d1d5db;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: border-color 0.2s ease;
}

.folder-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.modal-error {
  margin-top: 0.75rem;
  padding: 0.5rem 0.75rem;
  background: #fef2f2;
  color: #dc2626;
  border-radius: 0.375rem;
  border: 1px solid #fecaca;
  font-size: 0.875rem;
}

.modal-actions {
  padding: 1.5rem;
  border-top: 1px solid #e2e8f0;
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
}

@media (max-width: 768px) {
  .directory-item {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .directory-meta {
    text-align: left;
    width: 100%;
  }

  .browser-header {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }

  .header-actions {
    flex-direction: column;
  }

  .selected-info {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }

  .modal {
    width: 95%;
    margin: 1rem;
  }

  .modal-actions {
    flex-direction: column;
  }
}
</style>