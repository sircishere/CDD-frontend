<template>
  <div class="contact">
    <Navigation />

    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">Contact Us</h1>
          <p class="hero-subtitle">
            Ready to transform your construction document management? Get in touch with our team today.
          </p>
        </div>
      </div>
    </section>

    <!-- Contact Section -->
    <section class="contact-section">
      <div class="container">
        <div class="contact-grid">
          <!-- Contact Form -->
          <div class="contact-form-container">
            <h2 class="form-title">Send us a message</h2>
            <form @submit.prevent="submitForm" class="contact-form">
              <div class="form-group">
                <label for="name" class="form-label">Full Name</label>
                <input
                  id="name"
                  v-model="form.name"
                  type="text"
                  required
                  class="form-input"
                  placeholder="Your full name"
                >
              </div>

              <div class="form-group">
                <label for="email" class="form-label">Email Address</label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  required
                  class="form-input"
                  placeholder="your.email@company.com"
                >
              </div>

              <div class="form-group">
                <label for="company" class="form-label">Company</label>
                <input
                  id="company"
                  v-model="form.company"
                  type="text"
                  class="form-input"
                  placeholder="Your company name"
                >
              </div>

              <div class="form-group">
                <label for="subject" class="form-label">Subject</label>
                <select id="subject" v-model="form.subject" required class="form-input">
                  <option value="">Select a subject</option>
                  <option value="demo">Request a Demo</option>
                  <option value="pricing">Pricing Information</option>
                  <option value="support">Technical Support</option>
                  <option value="partnership">Partnership Opportunities</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div class="form-group">
                <label for="message" class="form-label">Message</label>
                <textarea
                  id="message"
                  v-model="form.message"
                  required
                  rows="5"
                  class="form-input"
                  placeholder="Tell us about your project and how we can help..."
                ></textarea>
              </div>

              <button type="submit" :disabled="submitting" class="btn btn-primary submit-btn">
                <span v-if="submitting">Sending...</span>
                <span v-else>Send Message</span>
              </button>

              <div v-if="submitMessage" class="submit-message" :class="{ success: submitSuccess, error: !submitSuccess }">
                {{ submitMessage }}
              </div>
            </form>
          </div>

          <!-- Contact Info -->
          <div class="contact-info">
            <h2 class="info-title">Get in touch</h2>
            <p class="info-description">
              Ready to streamline your construction document management? Our team is here to help you get started.
            </p>

            <div class="info-items">
              <div class="info-item">
                <div class="info-icon">📧</div>
                <div class="info-content">
                  <h4 class="info-label">Email</h4>
                  <p class="info-value">contact@cdd-construction.com</p>
                </div>
              </div>

              <div class="info-item">
                <div class="info-icon">📞</div>
                <div class="info-content">
                  <h4 class="info-label">Phone</h4>
                  <p class="info-value">+1 (555) 123-4567</p>
                </div>
              </div>

              <div class="info-item">
                <div class="info-icon">📍</div>
                <div class="info-content">
                  <h4 class="info-label">Office</h4>
                  <p class="info-value">123 Construction Ave<br>Building City, BC 12345</p>
                </div>
              </div>

              <div class="info-item">
                <div class="info-icon">🕒</div>
                <div class="info-content">
                  <h4 class="info-label">Business Hours</h4>
                  <p class="info-value">Monday - Friday<br>9:00 AM - 6:00 PM PST</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Navigation from '@/components/Navigation.vue'

const form = ref({
  name: '',
  email: '',
  company: '',
  subject: '',
  message: ''
})

const submitting = ref(false)
const submitMessage = ref('')
const submitSuccess = ref(false)

const submitForm = async () => {
  submitting.value = true
  submitMessage.value = ''

  try {
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Mock success response
    submitSuccess.value = true
    submitMessage.value = 'Thank you for your message! We\'ll get back to you within 24 hours.'

    // Reset form
    form.value = {
      name: '',
      email: '',
      company: '',
      subject: '',
      message: ''
    }
  } catch (error) {
    submitSuccess.value = false
    submitMessage.value = 'Sorry, there was an error sending your message. Please try again.'
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.hero {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: white;
  padding: 4rem 0;
  text-align: center;
}

.hero-title {
  font-size: 3rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.25rem;
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto;
}

.contact-section {
  padding: 6rem 0;
  background: white;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

.form-title,
.info-title {
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1.5rem;
}

.contact-form {
  background: #f8fafc;
  padding: 2rem;
  border-radius: 1rem;
  border: 1px solid #e2e8f0;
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

.form-input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 2px solid #e5e7eb;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  background: white;
}

.form-input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.submit-btn {
  width: 100%;
  justify-content: center;
}

.submit-message {
  margin-top: 1rem;
  padding: 0.75rem;
  border-radius: 0.5rem;
  font-size: 0.875rem;
}

.submit-message.success {
  background: #d1fae5;
  color: #047857;
  border: 1px solid #a7f3d0;
}

.submit-message.error {
  background: #fef2f2;
  color: #dc2626;
  border: 1px solid #fecaca;
}

.info-description {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 2rem;
}

.info-items {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.info-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.info-icon {
  font-size: 1.5rem;
  background: #f3f4f6;
  padding: 0.75rem;
  border-radius: 0.5rem;
  flex-shrink: 0;
}

.info-label {
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 0.25rem;
}

.info-value {
  color: #6b7280;
  line-height: 1.5;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }

  .contact-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .contact-form {
    padding: 1.5rem;
  }
}
</style>