<template>
  <div class="portfolio">
    <Navigation />

    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">Our Portfolio</h1>
          <p class="hero-subtitle">
            Explore successful construction projects managed through our document dashboard platform.
          </p>
        </div>
      </div>
    </section>

    <!-- Portfolio Grid -->
    <section class="portfolio-section">
      <div class="container">
        <div class="portfolio-grid">
          <div class="project-card">
            <div class="project-image">
              <div class="project-placeholder">🏢</div>
            </div>
            <div class="project-info">
              <h3 class="project-title">Downtown Office Complex</h3>
              <p class="project-description">
                45-story commercial building with mixed-use retail and office spaces. Managed 2,500+ documents.
              </p>
              <div class="project-stats">
                <div class="stat">
                  <span class="stat-value">2,500+</span>
                  <span class="stat-label">Documents</span>
                </div>
                <div class="stat">
                  <span class="stat-value">24 months</span>
                  <span class="stat-label">Duration</span>
                </div>
                <div class="stat">
                  <span class="stat-value">$250M</span>
                  <span class="stat-label">Value</span>
                </div>
              </div>
            </div>
          </div>

          <div class="project-card">
            <div class="project-image">
              <div class="project-placeholder">🏠</div>
            </div>
            <div class="project-info">
              <h3 class="project-title">Residential Development</h3>
              <p class="project-description">
                120-unit residential complex with amenities. Streamlined document flow for multiple stakeholders.
              </p>
              <div class="project-stats">
                <div class="stat">
                  <span class="stat-value">1,800+</span>
                  <span class="stat-label">Documents</span>
                </div>
                <div class="stat">
                  <span class="stat-value">18 months</span>
                  <span class="stat-label">Duration</span>
                </div>
                <div class="stat">
                  <span class="stat-value">$85M</span>
                  <span class="stat-label">Value</span>
                </div>
              </div>
            </div>
          </div>

          <div class="project-card">
            <div class="project-image">
              <div class="project-placeholder">🏭</div>
            </div>
            <div class="project-info">
              <h3 class="project-title">Manufacturing Facility</h3>
              <p class="project-description">
                State-of-the-art manufacturing plant with complex infrastructure requirements and regulatory compliance.
              </p>
              <div class="project-stats">
                <div class="stat">
                  <span class="stat-value">3,200+</span>
                  <span class="stat-label">Documents</span>
                </div>
                <div class="stat">
                  <span class="stat-value">30 months</span>
                  <span class="stat-label">Duration</span>
                </div>
                <div class="stat">
                  <span class="stat-value">$180M</span>
                  <span class="stat-label">Value</span>
                </div>
              </div>
            </div>
          </div>

          <div class="project-card">
            <div class="project-image">
              <div class="project-placeholder">🏥</div>
            </div>
            <div class="project-info">
              <h3 class="project-title">Medical Center</h3>
              <p class="project-description">
                Multi-specialty medical facility with specialized equipment requirements and strict compliance standards.
              </p>
              <div class="project-stats">
                <div class="stat">
                  <span class="stat-value">4,100+</span>
                  <span class="stat-label">Documents</span>
                </div>
                <div class="stat">
                  <span class="stat-value">36 months</span>
                  <span class="stat-label">Duration</span>
                </div>
                <div class="stat">
                  <span class="stat-value">$320M</span>
                  <span class="stat-label">Value</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">Ready to manage your next project?</h2>
          <p class="cta-subtitle">
            Join the construction professionals who trust CDD for their document management needs.
          </p>
          <router-link to="/contact" class="btn btn-primary">
            Start Your Project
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
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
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

.portfolio-section {
  padding: 6rem 0;
  background: white;
}

.portfolio-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
}

.project-card {
  background: #f8fafc;
  border-radius: 1rem;
  overflow: hidden;
  border: 1px solid #e2e8f0;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.project-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.project-image {
  height: 200px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.project-placeholder {
  font-size: 4rem;
}

.project-info {
  padding: 2rem;
}

.project-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 1rem;
}

.project-description {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.project-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}

.stat {
  text-align: center;
}

.stat-value {
  display: block;
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
}

.stat-label {
  font-size: 0.875rem;
  color: #6b7280;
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

  .portfolio-grid {
    grid-template-columns: 1fr;
  }

  .project-stats {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
}
</style>