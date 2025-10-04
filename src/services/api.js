// API service for backend communication
const API_BASE_URL = 'http://localhost:8080/api'

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`

    const headers = { ...options.headers }

    // For FormData, browser must set Content-Type with boundary
    // Don't set it manually or it will break multipart
    const isFormData = options.body instanceof FormData

    if (!isFormData) {
      // Only set default Content-Type for non-FormData requests
      if (!headers.hasOwnProperty('Content-Type')) {
        headers['Content-Type'] = 'application/json'
      }
    }

    // Allow explicit removal via null
    if (headers['Content-Type'] === null) {
      delete headers['Content-Type']
    }

    const config = {
      ...options,
      headers
    }

    try {
      const response = await fetch(url, config)

      // Handle different response types
      const contentType = response.headers.get('content-type')
      let data

      if (contentType && contentType.includes('application/json')) {
        data = await response.json()
      } else {
        data = await response.text()
      }

      if (!response.ok) {
        throw new Error(data.message || `HTTP error! status: ${response.status}`)
      }

      return { data, status: response.status, ok: response.ok }
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  // Auth endpoints
  async login(credentials) {
    return this.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    })
  }

  async logout() {
    return this.request('/auth/logout', {
      method: 'POST'
    })
  }

  async getCurrentUser() {
    return this.request('/auth/user')
  }

  // Status endpoints
  async getStatus() {
    return this.request('/status')
  }

  async testAPI() {
    return this.request('/test')
  }

  // Directory endpoints
  async getDirectories() {
    return this.request('/directories', {
      headers: this.getAuthHeaders()
    })
  }

  async getRootDirectories() {
    return this.request('/directories/root', {
      headers: this.getAuthHeaders()
    })
  }

  async getDirectory(id) {
    return this.request(`/directories/${id}`, {
      headers: this.getAuthHeaders()
    })
  }

  async getDirectoryChildren(id) {
    return this.request(`/directories/${id}/children`, {
      headers: this.getAuthHeaders()
    })
  }

  async createDirectory(directoryData) {
    // Convert to the expected backend format
    const payload = {
      parentId: directoryData.parentDirectoryId,
      directoryName: directoryData.name
    };

    console.log('Creating directory with payload:', payload);
    console.log('Using endpoint: /directories/subdirectory');

    return this.request('/directories/subdirectory', {
      method: 'POST',
      body: JSON.stringify(payload),
      headers: this.getAuthHeaders()
    });
  }

  async updateDirectory(id, directoryData) {
    return this.request(`/directories/${id}`, {
      method: 'PUT',
      body: JSON.stringify(directoryData),
      headers: this.getAuthHeaders()
    })
  }

  async deleteDirectory(id) {
    return this.request(`/directories/${id}`, {
      method: 'DELETE',
      headers: this.getAuthHeaders()
    })
  }

  // File endpoints
  async getFiles() {
    return this.request('/files', {
      headers: this.getAuthHeaders()
    })
  }

  async getFilesInDirectory(directoryId) {
    return this.request(`/files/directory/${directoryId}`, {
      headers: this.getAuthHeaders()
    })
  }

  async uploadFile(file, directoryId) {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('directoryId', directoryId)

    return this.request('/files/upload', {
      method: 'POST',
      body: formData,
      headers: this.getAuthHeaders()
    })
  }

  async downloadFile(fileId) {
    const url = `${this.baseURL}/files/download/${fileId}`

    const response = await fetch(url, {
      headers: this.getAuthHeaders()
    })

    if (!response.ok) {
      throw new Error(`Download failed: ${response.status}`)
    }

    const blob = await response.blob()
    const contentDisposition = response.headers.get('content-disposition')
    let filename = 'download'

    if (contentDisposition) {
      const matches = /filename="?([^"]+)"?/.exec(contentDisposition)
      if (matches && matches[1]) {
        filename = matches[1]
      }
    }

    return { blob, filename }
  }

  async deleteFile(fileId) {
    return this.request(`/files/${fileId}`, {
      method: 'DELETE',
      headers: this.getAuthHeaders()
    })
  }

  // Helper method to get auth headers (for Basic Auth)
  getAuthHeaders() {
    // For now, using Basic Auth with default credentials
    // In production, you'd want to use JWT tokens or session-based auth
    const credentials = btoa('admin:admin123')
    return {
      'Authorization': `Basic ${credentials}`
    }
  }

  // Helper method to set custom auth headers
  setAuthToken(token) {
    this.authToken = token
  }

  // Helper method to clear auth
  clearAuth() {
    this.authToken = null
  }
}

// Export a singleton instance
export const apiService = new ApiService()
export default apiService