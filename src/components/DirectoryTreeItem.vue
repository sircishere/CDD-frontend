<template>
  <div class="tree-item">
    <div
      class="directory-item"
      :class="{ 'selected': selectedId === directory.id }"
      @click.stop="handleSelect"
    >
      <div class="directory-main">
        <button
          v-if="hasChildren || hasFiles"
          @click.stop="handleToggle"
          class="expand-btn"
        >
          {{ isExpanded ? '▼' : '▶' }}
        </button>
        <span v-else class="expand-placeholder"></span>

        <div class="directory-icon">
          {{ directory.directoryType === 'root' ? '🗂️' : '📁' }}
        </div>

        <div class="directory-info">
          <h4 class="directory-name">{{ directory.name }}</h4>
          <p class="directory-path">{{ directory.fullPath }}</p>
          <span class="directory-type">{{ directory.directoryType }}</span>
        </div>

        <div class="directory-meta">
          <small>ID: {{ directory.id }}</small>
          <small>{{ formatDate(directory.createdAt) }}</small>
        </div>
      </div>
    </div>

    <!-- Children and Files -->
    <div v-if="isExpanded && (hasChildren || hasFiles)" class="children-container">
      <!-- Child Directories -->
      <DirectoryTreeItem
        v-for="child in children"
        :key="'dir-' + child.id"
        :directory="child"
        :selected-id="selectedId"
        :expanded-ids="expandedIds"
        @select="$emit('select', $event)"
        @toggle="$emit('toggle', $event)"
      />

      <!-- Files in this directory -->
      <div
        v-for="file in directoryFiles"
        :key="'file-' + file.id"
        class="file-item"
      >
        <div class="file-icon">
          <span v-if="isImage(file)">🖼️</span>
          <span v-else-if="isPDF(file)">📑</span>
          <span v-else>📄</span>
        </div>
        <div class="file-info">
          <h5 class="file-name">{{ file.originalName }}</h5>
          <div class="file-meta">
            <span class="file-size">{{ formatFileSize(file.fileSize) }}</span>
            <span class="file-type">{{ file.contentType }}</span>
          </div>
          <!-- Image preview -->
          <div v-if="isImage(file) && imageUrls[file.id]" class="file-preview">
            <img
              :src="imageUrls[file.id]"
              :alt="file.originalName"
              @error="handleImageError"
            />
          </div>
          <div v-else-if="isImage(file)" class="file-preview-loading">
            Loading preview...
          </div>
        </div>
        <div class="file-actions">
          <button @click.stop="downloadFile(file)" class="file-btn" title="Download">
            ⬇️
          </button>
          <button @click.stop="deleteFile(file)" class="file-btn delete" title="Delete">
            🗑️
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, inject, ref, watch } from 'vue'
import { apiService } from '@/services/api'

const props = defineProps({
  directory: {
    type: Object,
    required: true
  },
  selectedId: {
    type: Number,
    default: null
  },
  expandedIds: {
    type: Set,
    required: true
  }
})

const emit = defineEmits(['select', 'toggle'])

// Get all directories and files from parent - they're refs
const allDirectoriesRef = inject('allDirectories', ref([]))
const allFilesRef = inject('allFiles', ref([]))

// Store blob URLs for images
const imageUrls = ref({})

const isExpanded = computed(() => {
  return props.expandedIds.has(props.directory.id)
})

const children = computed(() => {
  const dirs = allDirectoriesRef.value || []
  if (dirs.length === 0) return []
  return dirs.filter(dir => dir.parentId === props.directory.id)
})

const directoryFiles = computed(() => {
  const files = allFilesRef.value || []
  if (files.length === 0) return []
  const filtered = files.filter(file => file.directoryId === props.directory.id)
  console.log(`Directory ${props.directory.id} (${props.directory.name}) has ${filtered.length} files:`, filtered)
  return filtered
})

const hasChildren = computed(() => {
  return children.value.length > 0
})

const hasFiles = computed(() => {
  return directoryFiles.value.length > 0
})

const handleSelect = () => {
  emit('select', props.directory)
}

const handleToggle = () => {
  emit('toggle', props.directory.id)
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString()
}

const formatFileSize = (bytes) => {
  if (!bytes) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

const downloadFile = async (file) => {
  try {
    const { blob, filename } = await apiService.downloadFile(file.id)
    // Create a download link
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', filename || file.originalName)
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.URL.revokeObjectURL(url)
  } catch (err) {
    console.error('Failed to download file:', err)
    alert('Failed to download file: ' + (err.message || 'Unknown error'))
  }
}

const deleteFile = async (file) => {
  if (!confirm(`Are you sure you want to delete "${file.originalName}"?`)) {
    return
  }

  try {
    await apiService.deleteFile(file.id)
    // Refresh files by removing from the list
    const index = allFilesRef.value.findIndex(f => f.id === file.id)
    if (index > -1) {
      allFilesRef.value.splice(index, 1)
    }
  } catch (err) {
    console.error('Failed to delete file:', err)
    alert('Failed to delete file: ' + (err.message || 'Unknown error'))
  }
}

const isImage = (file) => {
  return file.contentType && file.contentType.startsWith('image/')
}

const isPDF = (file) => {
  return file.contentType === 'application/pdf'
}

const getFileUrl = (fileId) => {
  const credentials = btoa('admin:admin123')
  return `http://localhost:8080/api/files/download/${fileId}`
}

const handleImageError = (event) => {
  console.error('Failed to load image:', event.target.src)
  event.target.style.display = 'none'
}

// Load image previews when directory is expanded and has image files
watch([isExpanded, directoryFiles], async ([expanded, files]) => {
  if (expanded && files.length > 0) {
    for (const file of files) {
      if (isImage(file) && !imageUrls.value[file.id]) {
        try {
          const { blob } = await apiService.downloadFile(file.id)
          imageUrls.value[file.id] = URL.createObjectURL(blob)
        } catch (err) {
          console.error(`Failed to load image preview for file ${file.id}:`, err)
        }
      }
    }
  }
}, { immediate: true })
</script>

<style scoped>
.tree-item {
  width: 100%;
}

.directory-item {
  display: flex;
  flex-direction: column;
  background: #f8fafc;
  border-radius: 0.5rem;
  border: 1px solid #e2e8f0;
  transition: all 0.3s ease;
  cursor: pointer;
  margin-bottom: 0.5rem;
}

.directory-item:hover {
  background: #f1f5f9;
  border-color: #3b82f6;
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.directory-item.selected {
  background: #dbeafe;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.directory-item.selected:hover {
  background: #bfdbfe;
}

.directory-main {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
}

.expand-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 0.75rem;
  padding: 0.25rem;
  color: #6b7280;
  transition: all 0.2s ease;
  width: 1.5rem;
  height: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 0.25rem;
}

.expand-btn:hover {
  background: #e5e7eb;
  color: #1f2937;
}

.expand-placeholder {
  width: 1.5rem;
  height: 1.5rem;
}

.directory-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.directory-info {
  flex: 1;
}

.directory-name {
  margin: 0 0 0.25rem 0;
  font-size: 1rem;
  font-weight: 600;
  color: #1f2937;
}

.directory-path {
  margin: 0 0 0.5rem 0;
  font-size: 0.875rem;
  color: #6b7280;
  font-family: monospace;
}

.directory-type {
  display: inline-block;
  padding: 0.25rem 0.5rem;
  background: #dbeafe;
  color: #1e40af;
  border-radius: 0.25rem;
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
}

.directory-meta {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  text-align: right;
  font-size: 0.75rem;
  color: #9ca3af;
}

.children-container {
  margin-left: 2rem;
  padding-left: 1rem;
  border-left: 2px solid #e5e7eb;
}

/* File Item Styles */
.file-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  background: #fefce8;
  border-radius: 0.375rem;
  border: 1px solid #fde047;
  margin-bottom: 0.5rem;
  transition: all 0.2s ease;
}

.file-item:hover {
  background: #fef9c3;
  border-color: #facc15;
  transform: translateX(2px);
}

.file-icon {
  font-size: 1.25rem;
  flex-shrink: 0;
}

.file-info {
  flex: 1;
  min-width: 0;
}

.file-name {
  margin: 0 0 0.25rem 0;
  font-size: 0.875rem;
  font-weight: 600;
  color: #78716c;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.file-meta {
  display: flex;
  gap: 0.75rem;
  font-size: 0.75rem;
  color: #a8a29e;
}

.file-size {
  font-weight: 500;
}

.file-type {
  font-family: monospace;
  color: #78716c;
}

.file-preview {
  margin-top: 0.5rem;
  border-radius: 0.375rem;
  overflow: hidden;
  background: white;
  border: 1px solid #e5e7eb;
}

.file-preview img {
  width: 100%;
  max-width: 300px;
  height: auto;
  display: block;
  object-fit: contain;
}

.file-preview-loading {
  margin-top: 0.5rem;
  padding: 1rem;
  background: #f3f4f6;
  border-radius: 0.375rem;
  color: #6b7280;
  font-size: 0.875rem;
  text-align: center;
}

.file-actions {
  display: flex;
  gap: 0.5rem;
  align-self: flex-start;
}

.file-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  padding: 0.25rem;
  transition: transform 0.2s ease;
  border-radius: 0.25rem;
}

.file-btn:hover {
  transform: scale(1.2);
  background: rgba(0, 0, 0, 0.05);
}

.file-btn.delete:hover {
  background: #fee2e2;
}

@media (max-width: 768px) {
  .directory-main {
    flex-wrap: wrap;
  }

  .directory-meta {
    text-align: left;
    width: 100%;
    margin-left: 2.5rem;
  }

  .children-container {
    margin-left: 1rem;
    padding-left: 0.5rem;
  }

  .file-item {
    flex-wrap: wrap;
  }

  .file-actions {
    width: 100%;
    justify-content: flex-end;
  }
}
</style>
