<script setup>
import { ref } from 'vue'

const team = ref([
  {
    name: '肖胡杨',
    role: '项目负责人 / 嵌入式开发',
    desc: '负责项目整体规划与嵌入式固件开发，主导硬件选型与系统架构设计。',
    avatar: 'XH'
  },
  {
    name: '张婧萱',
    role: '前端开发 / UI设计',
    desc: '负责Web管理平台的前端开发与界面设计，确保无障碍标准的落地实施。',
    avatar: 'ZJ'
  },
  {
    name: '董浩然',
    role: 'AI算法 / 后端开发',
    desc: '负责声音识别算法开发与后端服务搭建，专注于边缘AI推理优化。',
    avatar: 'DH'
  }
])

const values = ref([
  {
    title: '以人为本',
    desc: '深入了解听障用户的真实需求，每一个设计决策都以用户体验为核心出发点。',
    color: 'mint'
  },
  {
    title: '科技创新',
    desc: '运用前沿的AI声音识别和边缘计算技术，为听障人群提供智能化的解决方案。',
    color: 'lilac'
  },
  {
    title: '无障碍优先',
    desc: '严格遵循WCAG 2.1标准，确保产品在各个层面都具备出色的可访问性。',
    color: 'sky'
  },
  {
    title: '开放协作',
    desc: '与听障社区保持紧密合作，收集反馈并持续迭代改进产品功能。',
    color: 'coral'
  }
])
</script>

<template>
  <div class="about-us">
    <!-- Hero -->
    <section class="page-hero" aria-labelledby="au-title">
      <div class="container">
        <span class="eyebrow">About Us</span>
        <h1 id="au-title" class="section-title">关于我们的团队</h1>
        <p class="section-desc">
          我们是一支由3名充满热情的学生组成的团队，致力于利用科技力量改善听障碍人士的生活质量。
        </p>
      </div>
    </section>

    <!-- Mission -->
    <section class="mission section" aria-labelledby="mission-title">
      <div class="container">
        <div class="mission__grid">
          <div class="mission__content">
            <span class="eyebrow">我们的使命</span>
            <h2 id="mission-title" class="section-title">用科技连接无声世界</h2>
            <p class="mission__text">
              全球约有4.66亿人患有不同程度的听力障碍。在日常生活中，他们面临着错过门铃、
              警报、电话等重要声音信息的困扰。这些问题不仅影响生活便利性，更可能危及生命安全。
            </p>
            <p class="mission__text">
              HearLink 项目诞生于2026年春季，我们的目标是通过智能硬件和AI技术，
              为听障人士构建一个全方位的声音信息提醒系统。我们相信，
              科技应该让每一个人都能平等地感知这个世界。
            </p>
          </div>
          <div class="mission__visual" aria-hidden="true">
            <div class="mission__graphic">
              <div class="mission__circle mission__circle--1"></div>
              <div class="mission__circle mission__circle--2"></div>
              <div class="mission__circle mission__circle--3"></div>
              <div class="mission__center-icon">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path d="M24 8v16M24 36v4" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
                  <circle cx="24" cy="24" r="8" stroke="currentColor" stroke-width="2"/>
                  <circle cx="24" cy="24" r="16" stroke="currentColor" stroke-width="1.5" opacity="0.4"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="values section" style="background: var(--color-canvas-parchment);" aria-labelledby="values-title">
      <div class="container">
        <div style="text-align:center;margin-bottom:var(--space-2xl);">
          <span class="eyebrow">核心价值观</span>
          <h2 id="values-title" class="section-title">驱动我们前行的理念</h2>
        </div>

        <div class="values__grid">
          <article
            v-for="val in values"
            :key="val.title"
            class="value-card"
            :class="`value-card--${val.color}`"
          >
            <h3 class="value-card__title">{{ val.title }}</h3>
            <p class="value-card__desc">{{ val.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Team -->
    <section class="team section" aria-labelledby="team-title">
      <div class="container">
        <div style="text-align:center;margin-bottom:var(--space-2xl);">
          <span class="eyebrow">团队成员</span>
          <h2 id="team-title" class="section-title">认识我们的团队</h2>
          <p class="section-desc" style="margin:var(--space-sm) auto 0;">
            每位成员都在各自的专业领域拥有扎实的技术功底和丰富的项目经验。
          </p>
        </div>

        <div class="team__grid">
          <article v-for="member in team" :key="member.name" class="team-card">
            <div class="team-card__avatar" aria-hidden="true">
              {{ member.avatar }}
            </div>
            <h3 class="team-card__name">{{ member.name }}</h3>
            <span class="team-card__role">{{ member.role }}</span>
            <p class="team-card__desc">{{ member.desc }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Timeline / Milestones -->
    <section class="milestones section" style="background: var(--color-surface-dark); color: white;" aria-labelledby="milestones-title">
      <div class="container">
        <div style="text-align:center;margin-bottom:var(--space-2xl);">
          <span class="eyebrow" style="color:var(--color-ink-caption);">发展历程</span>
          <h2 id="milestones-title" class="section-title" style="color:white;">项目里程碑</h2>
        </div>

        <div class="milestones__list">
          <div class="milestone">
            <span class="milestone__date">2026.03</span>
            <div class="milestone__content">
              <h3>项目启动</h3>
              <p>团队组建完成，开始需求调研和技术选型</p>
            </div>
          </div>
          <div class="milestone">
            <span class="milestone__date">2026.04</span>
            <div class="milestone__content">
              <h3>原型机完成</h3>
              <p>硬件原型制作完成，核心功能验证通过</p>
            </div>
          </div>
          <div class="milestone">
            <span class="milestone__date">2026.05</span>
            <div class="milestone__content">
              <h3>Beta 测试</h3>
              <p>邀请听障用户参与测试，收集反馈并迭代</p>
            </div>
          </div>
          <div class="milestone">
            <span class="milestone__date">2026.06</span>
            <div class="milestone__content">
              <h3>项目发布</h3>
              <p>完成所有功能开发，正式展示最终项目成果</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.page-hero {
  padding-top: calc(var(--nav-height) + var(--space-3xl));
  padding-bottom: var(--space-xl);
  background: var(--color-canvas);
}

.page-hero .section-desc {
  margin-top: var(--space-sm);
}

/* Mission */
.mission__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-2xl);
  align-items: center;
}

.mission__text {
  font-size: var(--text-body-lg);
  color: var(--color-ink-secondary);
  line-height: 1.8;
  margin-top: var(--space-md);
}

/* Mission Graphic */
.mission__visual {
  display: flex;
  justify-content: center;
}

.mission__graphic {
  position: relative;
  width: 280px;
  height: 280px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mission__circle {
  position: absolute;
  border-radius: 50%;
  border: 2px solid;
}

.mission__circle--1 {
  width: 100%;
  height: 100%;
  border-color: var(--color-block-mint);
  opacity: 0.4;
  animation: expand 3s ease-in-out infinite;
}

.mission__circle--2 {
  width: 75%;
  height: 75%;
  border-color: var(--color-block-lilac);
  opacity: 0.5;
  animation: expand 3s ease-in-out infinite 0.5s;
}

.mission__circle--3 {
  width: 50%;
  height: 50%;
  border-color: var(--color-block-sky);
  opacity: 0.6;
  animation: expand 3s ease-in-out infinite 1s;
}

@keyframes expand {
  0%, 100% { transform: scale(1); opacity: 0.3; }
  50% { transform: scale(1.05); opacity: 0.6; }
}

.mission__center-icon {
  color: var(--color-primary);
  z-index: 1;
}

/* Values */
.values__grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-lg);
}

.value-card {
  padding: var(--space-xl);
  border-radius: var(--radius-xl);
  transition: all var(--transition-base);
}

.value-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-card-hover);
}

.value-card--mint { background: var(--color-block-mint); }
.value-card--lilac { background: var(--color-block-lilac); }
.value-card--sky { background: var(--color-block-sky); }
.value-card--coral { background: var(--color-block-coral); }

.value-card__title {
  font-size: var(--text-headline);
  font-weight: 600;
  margin-bottom: var(--space-sm);
}

.value-card__desc {
  font-size: var(--text-body);
  color: var(--color-ink-secondary);
  line-height: 1.7;
}

/* Team */
.team__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-lg);
}

.team-card {
  text-align: center;
  padding: var(--space-xl);
  border-radius: var(--radius-lg);
  background: var(--color-canvas);
  border: 1px solid var(--color-hairline-soft);
  transition: all var(--transition-base);
}

.team-card:hover {
  box-shadow: var(--shadow-card-hover);
  transform: translateY(-2px);
}

.team-card__avatar {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--color-primary), #5e6ad2);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto var(--space-md);
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: 1px;
}

.team-card__name {
  font-size: var(--text-headline);
  font-weight: 600;
  margin-bottom: var(--space-xxs);
}

.team-card__role {
  font-size: var(--text-body-sm);
  color: var(--color-primary);
  font-weight: 500;
  display: block;
  margin-bottom: var(--space-sm);
}

.team-card__desc {
  font-size: var(--text-body-sm);
  color: var(--color-ink-muted);
  line-height: 1.6;
}

/* Milestones */
.milestones__list {
  max-width: 700px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-xl);
}

.milestone {
  padding: var(--space-lg);
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all var(--transition-base);
}

.milestone:hover {
  background: rgba(255, 255, 255, 0.08);
}

.milestone__date {
  font-size: var(--text-eyebrow);
  font-weight: 700;
  color: var(--color-primary);
  font-family: var(--font-mono);
  letter-spacing: 1px;
  display: block;
  margin-bottom: var(--space-sm);
}

.milestone__content h3 {
  font-size: var(--text-headline);
  font-weight: 600;
  color: white;
  margin-bottom: var(--space-xxs);
}

.milestone__content p {
  font-size: var(--text-body-sm);
  color: var(--color-ink-caption);
  line-height: 1.6;
}

@media (max-width: 1024px) {
  .mission__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .values__grid {
    grid-template-columns: 1fr;
  }

  .team__grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .milestones__list {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .team__grid {
    grid-template-columns: 1fr;
  }
}
</style>