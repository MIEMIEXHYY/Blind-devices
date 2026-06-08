<script setup>
import { ref } from 'vue'

const features = ref([
  {
    icon: 'vibrate',
    title: '触觉振动提醒',
    desc: '通过多种振动模式区分不同类型的提醒信息，如门铃、火警、电话等。',
    color: 'mint'
  },
  {
    icon: 'light',
    title: 'LED 灯光提示',
    desc: '可自定义的彩色LED灯光系统，不同颜色代表不同紧急程度的通知。',
    color: 'lilac'
  },
  {
    icon: 'display',
    title: '大屏文字显示',
    desc: '高对比度OLED屏幕实时显示提醒内容，支持多种字体大小调节。',
    color: 'sky'
  },
  {
    icon: 'connect',
    title: '智能家居联动',
    desc: '与主流智能家居平台无缝集成，统一管理家庭设备的提醒通知。',
    color: 'coral'
  }
])

const stats = ref([
  { value: '4.66亿', label: '全球听障人口' },
  { value: '98.5%', label: '提醒触达率' },
  { value: '0.3s', label: '平均响应时间' },
  { value: '72h', label: '超长续航时间' }
])
</script>

<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero" aria-labelledby="hero-title">
      <div class="container">
        <div class="hero__content">
          <span class="eyebrow">HearLink 智能提醒设备</span>
          <h1 id="hero-title" class="hero__title">
            让无声的世界<br />
            <span class="hero__title-accent">不再错过任何重要时刻</span>
          </h1>
          <p class="hero__desc">
            HearLink 是一款专为听障碍人士设计的智能信息提醒设备。
            通过触觉振动、LED灯光和大屏文字显示三重提醒机制，
            确保您不会错过任何重要的声音信息。
          </p>
          <div class="hero__actions">
            <router-link to="/final-project" class="btn btn-primary">
              了解设备详情
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </router-link>
            <router-link to="/weekly-work" class="btn btn-secondary">
              查看开发进度
            </router-link>
          </div>
        </div>
        <div class="hero__visual" aria-hidden="true">
          <div class="hero__device">
            <div class="hero__device-screen">
              <div class="hero__device-alert">
                <div class="hero__device-icon-ring">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    <path d="M20 8v12M20 28v2" stroke="white" stroke-width="3" stroke-linecap="round"/>
                    <path d="M10 20c0-5.523 4.477-10 10-10s10 4.477 10 10" stroke="white" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
                    <path d="M6 20c0-7.732 6.268-14 14-14s14 6.268 14 14" stroke="white" stroke-width="1.5" stroke-linecap="round" opacity="0.25"/>
                  </svg>
                </div>
                <span class="hero__device-text">门铃已响</span>
                <span class="hero__device-time">2 秒前</span>
              </div>
            </div>
            <div class="hero__device-led hero__device-led--1"></div>
            <div class="hero__device-led hero__device-led--2"></div>
            <div class="hero__device-led hero__device-led--3"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Bar -->
    <section class="stats" aria-label="关键数据">
      <div class="container">
        <div class="stats__grid">
          <div v-for="stat in stats" :key="stat.label" class="stats__item">
            <span class="stats__value" aria-hidden="true">{{ stat.value }}</span>
            <span class="stats__label">{{ stat.label }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section (Figma color blocks) -->
    <section class="features section" aria-labelledby="features-title">
      <div class="container">
        <div class="features__header">
          <span class="eyebrow">核心功能</span>
          <h2 id="features-title" class="section-title">三重提醒，全面覆盖</h2>
          <p class="section-desc">
            HearLink 采用触觉、视觉、文字三重提醒机制，确保每一条重要信息都能准确传达。
          </p>
        </div>

        <div class="features__grid">
          <article
            v-for="(feature, index) in features"
            :key="feature.title"
            class="feature-card"
            :class="`feature-card--${feature.color}`"
          >
            <div class="feature-card__icon" aria-hidden="true">
              <!-- Vibrate icon -->
              <svg v-if="feature.icon === 'vibrate'" width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect x="9" y="6" width="14" height="20" rx="3" stroke="currentColor" stroke-width="2"/>
                <path d="M5 12v8M27 12v8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <path d="M2 14v4M30 14v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>
                <circle cx="16" cy="22" r="1.5" fill="currentColor"/>
              </svg>
              <!-- Light icon -->
              <svg v-if="feature.icon === 'light'" width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="6" stroke="currentColor" stroke-width="2"/>
                <path d="M16 4v4M16 24v4M4 16h4M24 16h4M7.5 7.5l2.8 2.8M21.7 21.7l2.8 2.8M7.5 24.5l2.8-2.8M21.7 10.3l2.8-2.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <!-- Display icon -->
              <svg v-if="feature.icon === 'display'" width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect x="4" y="6" width="24" height="16" rx="2" stroke="currentColor" stroke-width="2"/>
                <path d="M12 26h8M16 22v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <path d="M8 12h6M8 16h10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
              <!-- Connect icon -->
              <svg v-if="feature.icon === 'connect'" width="32" height="32" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="4" stroke="currentColor" stroke-width="2"/>
                <circle cx="16" cy="16" r="10" stroke="currentColor" stroke-width="1.5" opacity="0.4"/>
                <circle cx="6" cy="8" r="2" stroke="currentColor" stroke-width="1.5"/>
                <circle cx="26" cy="8" r="2" stroke="currentColor" stroke-width="1.5"/>
                <circle cx="26" cy="24" r="2" stroke="currentColor" stroke-width="1.5"/>
                <path d="M8 9l6 5M24 9l-6 5M24 22l-6-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
            </div>
            <h3 class="feature-card__title">{{ feature.title }}</h3>
            <p class="feature-card__desc">{{ feature.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- How it works -->
    <section class="how-it-works section" style="background: var(--color-canvas-parchment);" aria-labelledby="how-title">
      <div class="container">
        <div class="how-it-works__header">
          <span class="eyebrow">工作原理</span>
          <h2 id="how-title" class="section-title">简单三步，轻松上手</h2>
        </div>

        <div class="steps">
          <div class="step">
            <div class="step__number" aria-hidden="true">01</div>
            <h3 class="step__title">设备配对</h3>
            <p class="step__desc">通过蓝牙或Wi-Fi将HearLink与您的手机配对，一键完成初始设置。</p>
          </div>
          <div class="step__arrow" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="step">
            <div class="step__number" aria-hidden="true">02</div>
            <h3 class="step__title">自定义提醒</h3>
            <p class="step__desc">在App中为不同的声音设置专属的振动模式、灯光颜色和文字标签。</p>
          </div>
          <div class="step__arrow" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="step">
            <div class="step__number" aria-hidden="true">03</div>
            <h3 class="step__title">实时提醒</h3>
            <p class="step__desc">设备自动监听环境声音，识别到关键声音时立即通过多重方式提醒您。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta section" aria-labelledby="cta-title">
      <div class="container">
        <div class="cta__content">
          <h2 id="cta-title" class="section-title">准备好体验 HearLink 了吗？</h2>
          <p class="section-desc">
            了解更多关于我们团队的开发历程，或直接查看最终项目成果。
          </p>
          <div class="cta__actions">
            <router-link to="/about-us" class="btn btn-primary">认识我们的团队</router-link>
            <router-link to="/final-project" class="btn btn-dark">查看项目详情</router-link>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Hero */
.hero {
  padding-top: calc(var(--nav-height) + var(--space-3xl));
  padding-bottom: var(--space-section);
  background: var(--color-canvas);
  overflow: hidden;
}

.hero .container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-2xl);
  align-items: center;
}

.hero__title {
  font-size: var(--text-hero);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.03em;
  margin-top: var(--space-sm);
  margin-bottom: var(--space-lg);
}

.hero__title-accent {
  background: linear-gradient(135deg, var(--color-primary), #5e6ad2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hero__desc {
  font-size: var(--text-body-lg);
  color: var(--color-ink-secondary);
  line-height: 1.7;
  margin-bottom: var(--space-xl);
  max-width: 520px;
}

.hero__actions {
  display: flex;
  gap: var(--space-md);
  flex-wrap: wrap;
}

/* Hero Device Illustration */
.hero__visual {
  display: flex;
  justify-content: center;
  align-items: center;
}

.hero__device {
  position: relative;
  width: 280px;
  height: 360px;
  background: var(--color-surface-dark);
  border-radius: 32px;
  padding: 24px;
  box-shadow: var(--shadow-elevated);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.hero__device::before {
  content: '';
  position: absolute;
  top: 12px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 4px;
  background: var(--color-surface-dark-2);
  border-radius: 2px;
}

.hero__device-screen {
  width: 100%;
  background: var(--color-surface-dark-2);
  border-radius: 16px;
  padding: 24px 16px;
  text-align: center;
}

.hero__device-alert {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.hero__device-icon-ring {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--color-primary), #5e6ad2);
  display: flex;
  align-items: center;
  justify-content: center;
  animation: pulse-ring 2s ease-in-out infinite;
}

@keyframes pulse-ring {
  0%, 100% { box-shadow: 0 0 0 0 rgba(0, 102, 204, 0.4); }
  50% { box-shadow: 0 0 0 12px rgba(0, 102, 204, 0); }
}

.hero__device-text {
  color: white;
  font-size: 1.125rem;
  font-weight: 600;
}

.hero__device-time {
  color: var(--color-ink-caption);
  font-size: var(--text-caption);
}

.hero__device-led {
  position: absolute;
  border-radius: 50%;
  animation: led-blink 2s ease-in-out infinite;
}

.hero__device-led--1 {
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 8px;
  height: 8px;
  background: var(--color-success);
  animation-delay: 0s;
}

.hero__device-led--2 {
  bottom: 20px;
  left: 40px;
  width: 6px;
  height: 6px;
  background: var(--color-primary);
  animation-delay: 0.5s;
}

.hero__device-led--3 {
  bottom: 20px;
  right: 40px;
  width: 6px;
  height: 6px;
  background: var(--color-warning);
  animation-delay: 1s;
}

@keyframes led-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

/* Stats */
.stats {
  background: var(--color-surface-dark);
  padding: var(--space-xl) 0;
}

.stats__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-lg);
  text-align: center;
}

.stats__value {
  display: block;
  font-size: var(--text-display-md);
  font-weight: 700;
  color: var(--color-canvas);
  letter-spacing: -0.02em;
}

.stats__label {
  display: block;
  font-size: var(--text-body-sm);
  color: var(--color-ink-caption);
  margin-top: var(--space-xxs);
}

/* Features */
.features__header {
  text-align: center;
  margin-bottom: var(--space-2xl);
}

.features__header .section-desc {
  margin: 0 auto;
}

.features__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-lg);
}

.feature-card {
  padding: var(--space-xl);
  border-radius: var(--radius-xl);
  transition: all var(--transition-base);
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-card-hover);
}

.feature-card--mint {
  background: var(--color-block-mint);
}

.feature-card--lilac {
  background: var(--color-block-lilac);
}

.feature-card--sky {
  background: var(--color-block-sky);
}

.feature-card--coral {
  background: var(--color-block-coral);
}

.feature-card__icon {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--space-md);
  color: var(--color-ink);
}

.feature-card__title {
  font-size: var(--text-headline);
  font-weight: 600;
  margin-bottom: var(--space-sm);
  color: var(--color-ink);
}

.feature-card__desc {
  font-size: var(--text-body);
  color: var(--color-ink-secondary);
  line-height: 1.7;
}

/* Steps */
.how-it-works__header {
  text-align: center;
  margin-bottom: var(--space-2xl);
}

.steps {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: var(--space-lg);
}

.step {
  text-align: center;
  max-width: 280px;
  flex: 1;
}

.step__number {
  font-size: var(--text-display-lg);
  font-weight: 700;
  color: var(--color-primary);
  opacity: 0.3;
  margin-bottom: var(--space-sm);
}

.step__title {
  font-size: var(--text-headline);
  font-weight: 600;
  margin-bottom: var(--space-sm);
}

.step__desc {
  font-size: var(--text-body);
  color: var(--color-ink-secondary);
  line-height: 1.7;
}

.step__arrow {
  color: var(--color-hairline);
  padding-top: 40px;
  flex-shrink: 0;
}

/* CTA */
.cta {
  background: var(--color-canvas);
}

.cta__content {
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
}

.cta__content .section-desc {
  margin: 0 auto var(--space-xl);
}

.cta__actions {
  display: flex;
  gap: var(--space-md);
  justify-content: center;
  flex-wrap: wrap;
}

/* Responsive */
@media (max-width: 1024px) {
  .hero .container {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero__desc {
    max-width: 100%;
    margin-left: auto;
    margin-right: auto;
  }

  .hero__actions {
    justify-content: center;
  }

  .hero__device {
    width: 240px;
    height: 300px;
  }
}

@media (max-width: 768px) {
  .stats__grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-xl);
  }

  .features__grid {
    grid-template-columns: 1fr;
  }

  .steps {
    flex-direction: column;
    align-items: center;
  }

  .step__arrow {
    transform: rotate(90deg);
    padding-top: 0;
  }
}

@media (max-width: 480px) {
  .stats__grid {
    grid-template-columns: 1fr 1fr;
    gap: var(--space-lg);
  }
}
</style>
