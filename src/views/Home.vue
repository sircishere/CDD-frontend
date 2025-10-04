<template>
  <div class="home">
    <Navigation />

    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <div class="hero-text">
            <h1 class="hero-title">
              Construction Document Dashboard
            </h1>
            <p class="hero-subtitle">
              Streamline your construction project management with our comprehensive document dashboard.
              Organize, track, and manage all your construction documents in one centralized platform.
            </p>
            <div class="hero-actions">
              <router-link to="/services" class="btn btn-primary">
                Our Services
              </router-link>
              <router-link to="/portfolio" class="btn btn-secondary">
                View Projects
              </router-link>
            </div>
          </div>
          <div class="hero-image">
            <div class="hero-card">
              <div class="card-header">
                <div class="card-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span class="card-title">Project Dashboard</span>
              </div>
              <div class="card-content">
                <div class="dashboard-item">
                  <div class="item-icon">📁</div>
                  <div class="item-text">
                    <div class="item-title">Documents</div>
                    <div class="item-subtitle">245 files</div>
                  </div>
                </div>
                <div class="dashboard-item">
                  <div class="item-icon">📊</div>
                  <div class="item-text">
                    <div class="item-title">Progress</div>
                    <div class="item-subtitle">78% complete</div>
                  </div>
                </div>
                <div class="dashboard-item">
                  <div class="item-icon">👥</div>
                  <div class="item-text">
                    <div class="item-title">Team</div>
                    <div class="item-subtitle">12 members</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Powerful Features</h2>
          <p class="section-subtitle">
            Everything you need to manage your construction projects efficiently
          </p>
        </div>

        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">📋</div>
            <h3 class="feature-title">Document Management</h3>
            <p class="feature-description">
              Organize and store all your construction documents in a centralized, secure location with easy search and retrieval.
            </p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">📊</div>
            <h3 class="feature-title">Project Tracking</h3>
            <p class="feature-description">
              Monitor project progress, track milestones, and stay on top of deadlines with our intuitive dashboard.
            </p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">👥</div>
            <h3 class="feature-title">Team Collaboration</h3>
            <p class="feature-description">
              Enable seamless collaboration between team members, contractors, and stakeholders on all project documents.
            </p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">🔒</div>
            <h3 class="feature-title">Secure Access</h3>
            <p class="feature-description">
              Ensure document security with role-based access controls and encryption for sensitive project information.
            </p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">📱</div>
            <h3 class="feature-title">Mobile Ready</h3>
            <p class="feature-description">
              Access your documents and project information from anywhere with our responsive, mobile-friendly interface.
            </p>
          </div>

          <div class="feature-card">
            <div class="feature-icon">⚡</div>
            <h3 class="feature-title">Real-time Updates</h3>
            <p class="feature-description">
              Stay informed with real-time notifications and updates on document changes and project progress.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">Ready to streamline your construction projects?</h2>
          <p class="cta-subtitle">
            Join hundreds of construction professionals who trust CDD for their document management needs.
          </p>
          <div class="cta-actions">
            <router-link to="/contact" class="btn btn-primary">
              Get Started
            </router-link>
            <router-link to="/about" class="btn btn-secondary">
              Learn More
            </router-link>
          </div>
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
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4rem 0;
  min-height: 80vh;
  display: flex;
  align-items: center;
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 1.5rem;
}

.hero-subtitle {
  font-size: 1.25rem;
  line-height: 1.6;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.hero-actions {
  display: flex;
  gap: 1rem;
}

.hero-image {
  display: flex;
  justify-content: center;
}

.hero-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 1rem;
  padding: 1.5rem;
  width: 100%;
  max-width: 400px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.card-dots {
  display: flex;
  gap: 0.25rem;
}

.card-dots span {
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.6);
}

.card-title {
  font-weight: 600;
  font-size: 1.125rem;
}

.dashboard-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.dashboard-item:last-child {
  border-bottom: none;
}

.item-icon {
  font-size: 1.5rem;
}

.item-title {
  font-weight: 600;
  font-size: 0.875rem;
}

.item-subtitle {
  font-size: 0.75rem;
  opacity: 0.7;
}

.features {
  padding: 6rem 0;
  background: white;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 1rem;
}

.section-subtitle {
  font-size: 1.125rem;
  color: #6b7280;
  max-width: 600px;
  margin: 0 auto;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.feature-card {
  background: #f8fafc;
  border-radius: 1rem;
  padding: 2rem;
  text-align: center;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid #e2e8f0;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1.5rem;
  display: block;
}

.feature-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 1rem;
}

.feature-description {
  color: #6b7280;
  line-height: 1.6;
}

.cta {
  background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
  color: white;
  padding: 6rem 0;
}

.cta-content {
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

.cta-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

@media (max-width: 768px) {
  .hero-content {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }

  .hero-title {
    font-size: 2.5rem;
  }

  .hero-actions {
    justify-content: center;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }

  .cta-actions {
    flex-direction: column;
    align-items: center;
  }
}
</style>