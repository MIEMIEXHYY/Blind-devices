<script setup>
import { ref } from 'vue'

const weeks = ref([
  {
    week: 1,
    date: '2026年3月 第1周',
    title: '项目启动与需求调研',
    tasks: [
      '完成项目立项，确定HearLink作为听障提醒设备的品牌定位',
      '开展听障人群需求调研，收集120份有效问卷',
      '完成竞品分析报告，梳理市场上现有产品的优劣势',
      '确定技术栈选型：Vue 3 + Vite 前端，STM32 嵌入式平台'
    ],
    status: 'completed',
    color: 'mint'
  },
  {
    week: 2,
    date: '2026年3月 第2周',
    title: '硬件方案设计',
    tasks: [
      '完成主控芯片选型（STM32F407），确定外设接口方案',
      '设计振动马达驱动电路，支持多种振动模式',
      '选型OLED显示模块（1.3寸，128x64分辨率）',
      '完成PCB原理图初版设计'
    ],
    status: 'completed',
    color: 'lilac'
  },
  {
    week: 3,
    date: '2026年3月 第3周',
    title: '软件架构搭建',
    tasks: [
      '搭建Vue 3前端开发环境，配置Vite构建工具',
      '设计设备管理后台API接口规范（RESTful）',
      '实现嵌入式端FreeRTOS任务调度框架',
      '完成蓝牙通信协议栈移植'
    ],
    status: 'completed',
    color: 'sky'
  },
  {
    week: 4,
    date: '2026年4月 第1周',
    title: '声音识别模块开发',
    tasks: [
      '集成MFCC特征提取算法到STM32平台',
      '训练门铃声、火警声、电话声的分类模型',
      '模型量化与部署，推理延迟优化至200ms以内',
      '完成10种常见声音的识别测试，准确率达92%'
    ],
    status: 'completed',
    color: 'coral'
  },
  {
    week: 5,
    date: '2026年4月 第2周',
    title: '提醒系统集成',
    tasks: [
      '实现振动马达的多模式驱动（连续、脉冲、渐变）',
      '完成LED灯带的RGB控制与动画效果',
      '集成OLED文字显示驱动，支持中文字库',
      '三重提醒系统联调测试通过'
    ],
    status: 'completed',
    color: 'cream'
  },
  {
    week: 6,
    date: '2026年4月 第3周',
    title: '前端管理平台开发',
    tasks: [
      '开发设备管理Dashboard页面',
      '实现提醒规则自定义配置界面',
      '完成数据统计与可视化图表（ECharts）',
      '添加用户账户系统与权限管理'
    ],
    status: 'completed',
    color: 'pink'
  },
  {
    week: 7,
    date: '2026年5月 第1周',
    title: '系统联调与优化',
    tasks: [
      '前后端完整联调，修复15个接口问题',
      '优化设备功耗，待机时间从48h提升至72h',
      '进行无障碍测试，确保符合WCAG 2.1 AA标准',
      '完成响应式布局适配（桌面端、平板、手机）'
    ],
    status: 'in-progress',
    color: 'mint'
  },
  {
    week: 8,
    date: '2026年5月 第2周',
    title: '用户测试与迭代',
    tasks: [
      '邀请20位听障用户参与Beta测试',
      '收集用户反馈，优化振动模式感知度',
      '改进LED灯光在强光环境下的可见性',
      '完善使用指南文档与视频教程'
    ],
    status: 'in-progress',
    color: 'lilac'
  }
])

function getStatusLabel(status) {
  const map = { completed: '已完成', 'in-progress': '进行中', pending: '待开始' }
  return map[status] || status
}
</script>

<template>
  <div class="weekly-work">
    <!-- Hero -->
    <section class="page-hero" aria-labelledby="ww-title">
      <div class="container">
        <span class="eyebrow">Weekly Work</span>
        <h1 id="ww-title" class="section-title">每周工作报告</h1>
        <p class="section-desc">
          记录HearLink项目从零到一的完整开发过程，每周的工作进展、遇到的挑战和解决方案。
        </p>
      </div>
    </section>

    <!-- Timeline -->
    <section class="timeline section" aria-label="项目时间线">
      <div class="container">
        <div class="timeline__list">
          <article
            v-for="item in weeks"
            :key="item.week"
            class="timeline-item"
            :class="`timeline-item--${item.color}`"
          >
            <div class="timeline-item__marker" aria-hidden="true">
              <div class="timeline-item__dot" :class="{ 'timeline-item__dot--done': item.status === 'completed' }">
                <svg v-if="item.status === 'completed'" width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8l3.5 3.5L13 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
              <div class="timeline-item__line"></div>
            </div>

            <div class="timeline-item__content">
              <div class="timeline-item__header">
                <span class="timeline-item__week">Week {{ item.week }}</span>
                <span class="timeline-item__status" :class="`timeline-item__status--${item.status}`">
                  {{ getStatusLabel(item.status) }}
                </span>
              </div>
              <time class="timeline-item__date">{{ item.date }}</time>
              <h3 class="timeline-item__title">{{ item.title }}</h3>
              <ul class="timeline-item__tasks">
                <li v-for="(task, idx) in item.tasks" :key="idx">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <circle cx="7" cy="7" r="3" fill="currentColor" opacity="0.3"/>
                  </svg>
                  {{ task }}
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Progress Summary -->
    <section class="progress-summary section" style="background: var(--color-canvas-parchment);" aria-labelledby="progress-title">
      <div class="container">
        <h2 id="progress-title" class="section-title" style="text-align:center;">项目进度总览</h2>
        <div class="progress-cards grid-3" style="margin-top: var(--space-xl);">
          <div class="card" style="text-align:center;">
            <div class="progress-number" style="font-size:var(--text-display-lg);font-weight:700;color:var(--color-success);">6</div>
            <p style="color:var(--color-ink-muted);margin-top:4px;">已完成阶段</p>
          </div>
          <div class="card" style="text-align:center;">
            <div class="progress-number" style="font-size:var(--text-display-lg);font-weight:700;color:var(--color-primary);">2</div>
            <p style="color:var(--color-ink-muted);margin-top:4px;">进行中阶段</p>
          </div>
          <div class="card" style="text-align:center;">
            <div class="progress-number" style="font-size:var(--text-display-lg);font-weight:700;color:var(--color-warning);">75%</div>
            <p style="color:var(--color-ink-muted);margin-top:4px;">总体完成度</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Page Hero */
.page-hero {
  padding-top: calc(var(--nav-height) + var(--space-3xl));
  padding-bottom: var(--space-xl);
  background: var(--color-canvas);
}

.page-hero .section-desc {
  margin-top: var(--space-sm);
}

/* Timeline */
.timeline__list {
  max-width: 800px;
  margin: 0 auto;
}

.timeline-item {
  display: flex;
  gap: var(--space-lg);
  position: relative;
}

.timeline-item__marker {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex-shrink: 0;
  width: 32px;
}

.timeline-item__dot {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: var(--color-canvas);
  border: 2px solid var(--color-hairline);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  z-index: 1;
  color: var(--color-hairline);
}

.timeline-item__dot--done {
  background: var(--color-success);
  border-color: var(--color-success);
  color: white;
}

.timeline-item__line {
  width: 2px;
  flex: 1;
  background: var(--color-hairline-soft);
  min-height: 24px;
}

.timeline-item:last-child .timeline-item__line {
  display: none;
}

.timeline-item__content {
  flex: 1;
  padding-bottom: var(--space-xl);
}

.timeline-item__header {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-bottom: var(--space-xxs);
}

.timeline-item__week {
  font-size: var(--text-eyebrow);
  font-weight: 700;
  color: var(--color-primary);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.timeline-item__status {
  font-size: var(--text-caption);
  padding: 2px 10px;
  border-radius: var(--radius-pill);
  font-weight: 500;
}

.timeline-item__status--completed {
  background: rgba(30, 166, 74, 0.1);
  color: var(--color-success);
}

.timeline-item__status--in-progress {
  background: rgba(0, 102, 204, 0.1);
  color: var(--color-primary);
}

.timeline-item__date {
  font-size: var(--text-body-sm);
  color: var(--color-ink-caption);
}

.timeline-item__title {
  font-size: var(--text-headline);
  font-weight: 600;
  margin: var(--space-sm) 0;
}

.timeline-item__tasks {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.timeline-item__tasks li {
  display: flex;
  align-items: flex-start;
  gap: var(--space-xs);
  font-size: var(--text-body-sm);
  color: var(--color-ink-secondary);
  line-height: 1.6;
}

.timeline-item__tasks li svg {
  flex-shrink: 0;
  margin-top: 4px;
}

/* Color variants for timeline cards */
.timeline-item--mint .timeline-item__title { color: #1a6b2e; }
.timeline-item--lilac .timeline-item__title { color: #5b3fb5; }
.timeline-item--sky .timeline-item__title { color: #1a5f8a; }
.timeline-item--coral .timeline-item__title { color: #8b4513; }
.timeline-item--cream .timeline-item__title { color: #6b5a1e; }
.timeline-item--pink .timeline-item__title { color: #8b3a3a; }

@media (max-width: 768px) {
  .timeline-item__marker {
    width: 24px;
  }

  .timeline-item__dot {
    width: 24px;
    height: 24px;
  }
}
</style>
