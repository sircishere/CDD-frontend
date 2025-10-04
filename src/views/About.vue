<template>
  <div class="about">
    <Navigation />

    <!-- Hero Section -->
    <section class="hero">
      <div class="container">
        <div class="hero-content">
          <h1 class="hero-title">About CDD</h1>
          <p class="hero-subtitle">
            Revolutionizing construction document management with innovative technology and industry expertise.
          </p>
        </div>
      </div>
    </section>

    <!-- Mission Section -->
    <section class="mission">
      <div class="container">
        <div class="mission-content">
          <h2 class="section-title">Our Mission</h2>
          <p class="mission-text">
            We're dedicated to transforming how construction professionals manage, organize, and collaborate on project documents.
            Our platform combines cutting-edge technology with deep industry knowledge to deliver solutions that actually work in the field.
          </p>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="values">
      <div class="container">
        <h2 class="section-title">Our Values</h2>
        <div class="values-grid">
          <div class="value-card">
            <div class="value-icon">🎯</div>
            <h3 class="value-title">Precision</h3>
            <p class="value-description">
              Every detail matters in construction. We build our platform with the same precision you bring to your projects.
            </p>
          </div>

          <div class="value-card">
            <div class="value-icon">🤝</div>
            <h3 class="value-title">Collaboration</h3>
            <p class="value-description">
              Great projects are built by great teams. We facilitate seamless collaboration across all stakeholders.
            </p>
          </div>

          <div class="value-card">
            <div class="value-icon">⚡</div>
            <h3 class="value-title">Efficiency</h3>
            <p class="value-description">
              Time is money in construction. Our tools are designed to save you both through streamlined workflows.
            </p>
          </div>

          <div class="value-card">
            <div class="value-icon">🔒</div>
            <h3 class="value-title">Security</h3>
            <p class="value-description">
              Your project data is valuable. We protect it with enterprise-grade security and compliance standards.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta">
      <div class="container">
        <div class="cta-content">
          <h2 class="cta-title">Ready to experience the difference?</h2>
          <p class="cta-subtitle">
            Discover how CDD can transform your construction document management today.
          </p>
          <router-link to="/contact" class="btn btn-primary">
            Contact Us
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
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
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

.mission {
  padding: 6rem 0;
  background: white;
}

.mission-content {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 2rem;
}

.mission-text {
  font-size: 1.125rem;
  line-height: 1.8;
  color: #4b5563;
}

.values {
  padding: 6rem 0;
  background: #f8fafc;
}

.values .section-title {
  text-align: center;
  margin-bottom: 4rem;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.value-card {
  background: white;
  border-radius: 1rem;
  padding: 2rem;
  text-align: center;
  border: 1px solid #e2e8f0;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.value-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.value-icon {
  font-size: 3rem;
  margin-bottom: 1.5rem;
  display: block;
}

.value-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 1rem;
}

.value-description {
  color: #6b7280;
  line-height: 1.6;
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

  .values-grid {
    grid-template-columns: 1fr;
  }
}
</style>