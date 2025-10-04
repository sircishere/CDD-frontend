<template>
  <div class="services">
    <Navigation />

    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">Our Services</h1>
          <p class="hero-subtitle">
            Comprehensive construction document management solutions tailored to your project needs.
          </p>
        </div>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="services-section">
      <div class="container">
        <div class="services-grid">
          <div class="service-card">
            <div class="service-icon">📋</div>
            <h3 class="service-title">Document Organization</h3>
            <p class="service-description">
              Systematic organization of all construction documents including blueprints, permits, contracts, and specifications.
            </p>
            <ul class="service-features">
              <li>Digital filing system</li>
              <li>Version control</li>
              <li>Search functionality</li>
              <li>Automated categorization</li>
            </ul>
          </div>

          <div class="service-card">
            <div class="service-icon">⚡</div>
            <h3 class="service-title">Real-time Collaboration</h3>
            <p class="service-description">
              Enable seamless collaboration between architects, contractors, and project managers with real-time document sharing.
            </p>
            <ul class="service-features">
              <li>Live document editing</li>
              <li>Comment system</li>
              <li>Approval workflows</li>
              <li>Notification alerts</li>
            </ul>
          </div>

          <div class="service-card">
            <div class="service-icon">📊</div>
            <h3 class="service-title">Project Analytics</h3>
            <p class="service-description">
              Comprehensive analytics and reporting to track project progress, document usage, and team productivity.
            </p>
            <ul class="service-features">
              <li>Progress tracking</li>
              <li>Custom reports</li>
              <li>Timeline analysis</li>
              <li>Performance metrics</li>
            </ul>
          </div>

          <div class="service-card">
            <div class="service-icon">🔒</div>
            <h3 class="service-title">Security & Compliance</h3>
            <p class="service-description">
              Enterprise-grade security with role-based access controls and compliance with industry standards.
            </p>
            <ul class="service-features">
              <li>Data encryption</li>
              <li>Access controls</li>
              <li>Audit trails</li>
              <li>Backup systems</li>
            </ul>
          </div>

          <div class="service-card">
            <div class="service-icon">📱</div>
            <h3 class="service-title">Mobile Access</h3>
            <p class="service-description">
              Access your construction documents from anywhere with our mobile-responsive platform.
            </p>
            <ul class="service-features">
              <li>Mobile app</li>
              <li>Offline access</li>
              <li>Photo uploads</li>
              <li>Field annotations</li>
            </ul>
          </div>

          <div class="service-card">
            <div class="service-icon">🔧</div>
            <h3 class="service-title">Integration Support</h3>
            <p class="service-description">
              Seamless integration with existing construction management tools and software systems.
            </p>
            <ul class="service-features">
              <li>API connections</li>
              <li>Third-party tools</li>
              <li>Data migration</li>
              <li>Custom integrations</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">Ready to optimize your document management?</h2>
          <p class="cta-subtitle">
            Contact us today to learn how CDD can streamline your construction projects.
          </p>
          <router-link to="/contact" class="btn btn-primary">
            Get Started
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import Navigation from '@/components/Navigation.vue'
</script>

<style scoped>
.hero {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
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

.services-section {
  padding: 6rem 0;
  background: white;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

.service-card {
  background: #f8fafc;
  border-radius: 1rem;
  padding: 2rem;
  border: 1px solid #e2e8f0;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.service-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.service-icon {
  font-size: 3rem;
  margin-bottom: 1.5rem;
  display: block;
}

.service-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 1rem;
}

.service-description {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.service-features {
  list-style: none;
  padding: 0;
}

.service-features li {
  color: #4b5563;
  padding: 0.5rem 0;
  position: relative;
  padding-left: 1.5rem;
}

.service-features li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #10b981;
  font-weight: bold;
}

.cta {
  background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
  color: white;
  padding: 4rem 0;
  text-align: center;
}

.cta-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.cta-subtitle {
  font-size: 1.125rem;
  opacity: 0.9;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }

  .services-grid {
    grid-template-columns: 1fr;
  }
}
</style>