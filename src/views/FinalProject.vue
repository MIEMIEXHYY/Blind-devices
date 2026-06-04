<script setup>
import { ref } from 'vue'

const specs = ref([
  { label: '主控芯片', value: 'Renesas RA4M1 (ARM Cortex-M4)' },
  { label: 'WiFi模块', value: 'ESP32-S3 (Wi-Fi 802.11 b/g/n)' },
  { label: '蓝牙', value: 'BLE 5.0' },
  { label: '声音传感器', value: 'HS-SO5B' },
  { label: '超声波传感器', value: 'HE-SR04 (2cm-400cm)' },
  { label: '数字I/O引脚', value: '14个 (含6个PWM)' },
  { label: '模拟输入引脚', value: '6个 (12位ADC)' },
  { label: '工作电压', value: '5V' },
  { label: '输入电压', value: '6-24V (USB-C)' },
  { label: 'Flash存储', value: '256KB' },
  { label: 'SRAM', value: '32KB' },
  { label: '时钟频率', value: '48MHz' }
])

const supportedSounds = ref([
  { name: '门铃声', icon: 'door', accuracy: '96%' },
  { name: '火警/烟雾报警', icon: 'fire', accuracy: '98%' },
  { name: '电话铃声', icon: 'phone', accuracy: '94%' },
  { name: '婴儿哭声', icon: 'baby', accuracy: '93%' },
  { name: '敲门声', icon: 'knock', accuracy: '91%' },
  { name: '汽车喇叭', icon: 'horn', accuracy: '95%' },
  { name: '水壶/微波炉', icon: 'kitchen', accuracy: '89%' },
  { name: '闹钟声', icon: 'alarm', accuracy: '97%' }
])

const demoAlerts = ref([])
let alertId = 0

const alertTypes = [
  { text: '门铃已响', color: '#0066cc', vibration: '快速脉冲' },
  { text: '烟雾警报!', color: '#e53935', vibration: '强持续振动' },
  { text: '电话来电', color: '#1ea64a', vibration: '渐变振动' },
  { text: '婴儿哭声', color: '#bf8500', vibration: '中等脉冲' },
  { text: '闹钟提醒', color: '#5e6ad2', vibration: '快速渐强' }
]

function triggerDemo() {
  const type = alertTypes[Math.floor(Math.random() * alertTypes.length)]
  const id = ++alertId
  demoAlerts.value.push({ id, ...type })
  setTimeout(() => {
    demoAlerts.value = demoAlerts.value.filter(a => a.id !== id)
  }, 4000)
}
</script>

<template>
  <div class="final-project">
    <!-- Hero -->
    <section class="page-hero" aria-labelledby="fp-title">
      <div class="container">
        <span class="eyebrow">Final Project</span>
        <h1 id="fp-title" class="section-title">HearLink 最终项目</h1>
        <p class="section-desc">
          查看HearLink智能听障提醒设备的完整功能规格、技术参数和交互演示。
        </p>
      </div>
    </section>

    <!-- Device Showcase -->
    <section class="showcase section" aria-labelledby="showcase-title">
      <div class="container">
        <div class="showcase__grid">
          <div class="showcase__info">
            <h2 id="showcase-title" class="section-title">产品概览</h2>
            <p class="showcase__text">
              HearLink 采用先进的声音识别算法，能够实时识别8种以上常见的环境声音，
              并通过<strong>触觉振动</strong>、<strong>LED灯光</strong>和<strong>OLED文字显示</strong>
              三种方式同时提醒用户。
            </p>
            <p class="showcase__text">
              设备内置高性能STM32F407微处理器，配合边缘AI推理引擎，
              可在200毫秒内完成声音分类，确保提醒的实时性。
              2000mAh大容量电池提供长达72小时的续航能力。
            </p>
            <div class="showcase__badges">
              <span class="badge">BLE 5.0</span>
              <span class="badge">Wi-Fi</span>
              <span class="badge">Type-C</span>
              <span class="badge">IP54</span>
              <span class="badge">72h续航</span>
            </div>
          </div>

          <!-- Interactive Demo -->
          <div class="demo-panel" aria-labelledby="demo-title">
            <div class="demo-panel__header">
              <h3 id="demo-title" class="demo-panel__title">实时提醒演示</h3>
              <span class="demo-panel__live" aria-label="实时状态">
                <span class="demo-panel__live-dot"></span>
                监听中
              </span>
            </div>

            <div class="demo-panel__screen">
              <div v-if="demoAlerts.length === 0" class="demo-panel__idle">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
                  <circle cx="24" cy="24" r="20" stroke="currentColor" stroke-width="1.5" opacity="0.2"/>
                  <path d="M18 28c0 0 3-8 6-8s6 8 6 8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                  <circle cx="24" cy="18" r="3" stroke="currentColor" stroke-width="2"/>
                </svg>
                <p>设备待机中，点击下方按钮模拟声音事件</p>
              </div>

              <TransitionGroup name="alert" tag="div" class="demo-panel__alerts">
                <div
                  v-for="alert in demoAlerts"
                  :key="alert.id"
                  class="demo-alert"
                  role="alert"
                  aria-live="assertive"
                  :style="{ '--alert-color': alert.color }"
                >
                  <div class="demo-alert__icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M12 2v8M12 18v2" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
                      <path d="M8 12c0-2.2 1.8-4 4-4s4 1.8 4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                  </div>
                  <div class="demo-alert__info">
                    <span class="demo-alert__text">{{ alert.text }}</span>
                    <span class="demo-alert__mode">振动: {{ alert.vibration }}</span>
                  </div>
                </div>
              </TransitionGroup>
            </div>

            <button class="btn btn-primary demo-panel__btn" @click="triggerDemo">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M9 2v6M9 14v2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                <path d="M5 9c0-2.2 1.8-4 4-4s4 1.8 4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                <path d="M3 10.5c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" stroke-width="1" stroke-linecap="round" opacity="0.4"/>
              </svg>
              模拟声音提醒
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Supported Sounds -->
    <section class="sounds section" style="background: var(--color-canvas-parchment);" aria-labelledby="sounds-title">
      <div class="container">
        <div style="text-align:center;margin-bottom:var(--space-2xl);">
          <span class="eyebrow">声音识别</span>
          <h2 id="sounds-title" class="section-title">支持的声音类型</h2>
          <p class="section-desc" style="margin:var(--space-sm) auto 0;">
            HearLink可识别以下8种常见环境声音，后续可通过OTA更新扩展更多类型。
          </p>
        </div>

        <div class="sounds__grid">
          <div v-for="sound in supportedSounds" :key="sound.name" class="sound-card">
            <div class="sound-card__icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <circle cx="14" cy="14" r="10" stroke="currentColor" stroke-width="1.5"/>
                <path d="M10 14h8M14 10v8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </div>
            <h3 class="sound-card__name">{{ sound.name }}</h3>
            <span class="sound-card__accuracy">
              准确率 {{ sound.accuracy }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- Technical Specs -->
    <section class="specs section" aria-labelledby="specs-title">
      <div class="container">
        <div style="text-align:center;margin-bottom:var(--space-2xl);">
          <span class="eyebrow">技术参数</span>
          <h2 id="specs-title" class="section-title">硬件规格</h2>
        </div>

        <div class="specs__table-wrapper">
          <table class="specs__table" role="table">
            <thead>
              <tr>
                <th scope="col">参数</th>
                <th scope="col">规格</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="spec in specs" :key="spec.label">
                <td>{{ spec.label }}</td>
                <td>{{ spec.value }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- Architecture Diagram -->
    <section class="architecture section" style="background: var(--color-surface-dark); color: white;" aria-labelledby="arch-title">
      <div class="container">
        <div style="text-align:center;margin-bottom:var(--space-2xl);">
          <span class="eyebrow" style="color:var(--color-ink-caption);">系统架构</span>
          <h2 id="arch-title" class="section-title" style="color:white;">软件架构总览</h2>
        </div>

        <div class="arch-layers">
          <div class="arch-layer arch-layer--app">
            <h3 class="arch-layer__title">应用层</h3>
            <p class="arch-layer__desc">Vue 3 前端管理平台 / 移动端App</p>
          </div>
          <div class="arch-layer__arrow" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14M6 13l6 6 6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="arch-layer arch-layer--api">
            <h3 class="arch-layer__title">服务层</h3>
            <p class="arch-layer__desc">RESTful API / WebSocket 实时通信 / 数据存储</p>
          </div>
          <div class="arch-layer__arrow" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14M6 13l6 6 6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="arch-layer arch-layer--firmware">
            <h3 class="arch-layer__title">固件层</h3>
            <p class="arch-layer__desc">FreeRTOS / BLE协议栈 / 声音识别引擎 / 外设驱动</p>
          </div>
          <div class="arch-layer__arrow" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14M6 13l6 6 6-6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div class="arch-layer arch-layer--hardware">
            <h3 class="arch-layer__title">硬件层</h3>
            <p class="arch-layer__desc">STM32F407 / 麦克风 / 振动马达 / LED / OLED / 电池管理</p>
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

/* Showcase */
.showcase__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-2xl);
  align-items: start;
}

.showcase__text {
  font-size: var(--text-body-lg);
  color: var(--color-ink-secondary);
  line-height: 1.8;
  margin-top: var(--space-md);
}

.showcase__text strong {
  color: var(--color-ink);
  font-weight: 600;
}

.showcase__badges {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  margin-top: var(--space-xl);
}

.badge {
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  background: var(--color-canvas-parchment);
  border-radius: var(--radius-pill);
  font-size: var(--text-body-sm);
  font-weight: 500;
  color: var(--color-ink-secondary);
}

/* Demo Panel */
.demo-panel {
  background: var(--color-canvas);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-elevated);
  border: 1px solid var(--color-hairline-soft);
  overflow: hidden;
}

.demo-panel__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-md) var(--space-lg);
  border-bottom: 1px solid var(--color-hairline-soft);
}

.demo-panel__title {
  font-size: var(--text-body);
  font-weight: 600;
}

.demo-panel__live {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-body-sm);
  color: var(--color-success);
  font-weight: 500;
}

.demo-panel__live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-success);
  animation: blink 1.5s ease-in-out infinite;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.3; }
}

.demo-panel__screen {
  min-height: 200px;
  padding: var(--space-lg);
  background: var(--color-surface-dark);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.demo-panel__idle {
  text-align: center;
  color: var(--color-ink-caption);
  font-size: var(--text-body-sm);
}

.demo-panel__idle svg {
  margin: 0 auto var(--space-sm);
}

.demo-panel__alerts {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.demo-alert {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-sm) var(--space-md);
  background: rgba(255, 255, 255, 0.08);
  border-radius: var(--radius-md);
  border-left: 3px solid var(--alert-color);
}

.demo-alert__icon {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--alert-color);
  flex-shrink: 0;
  animation: vibrate 0.3s ease-in-out;
}

@keyframes vibrate {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-3px); }
  75% { transform: translateX(3px); }
}

.demo-alert__text {
  display: block;
  color: white;
  font-weight: 600;
  font-size: var(--text-body);
}

.demo-alert__mode {
  font-size: var(--text-caption);
  color: var(--color-ink-caption);
}

.demo-panel__btn {
  margin: var(--space-md) var(--space-lg) var(--space-lg);
  width: calc(100% - var(--space-lg) * 2);
}

/* Alert transitions */
.alert-enter-active {
  transition: all 0.3s ease;
}

.alert-leave-active {
  transition: all 0.3s ease;
}

.alert-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.alert-leave-to {
  opacity: 0;
  transform: translateX(20px);
}

/* Sounds Grid */
.sounds__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-md);
}

.sound-card {
  background: var(--color-canvas);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  text-align: center;
  transition: all var(--transition-base);
  border: 1px solid var(--color-hairline-soft);
}

.sound-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-card);
}

.sound-card__icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--color-canvas-parchment);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto var(--space-sm);
  color: var(--color-primary);
}

.sound-card__name {
  font-size: var(--text-body);
  font-weight: 600;
  margin-bottom: var(--space-xxs);
}

.sound-card__accuracy {
  font-size: var(--text-caption);
  color: var(--color-success);
  font-weight: 500;
}

/* Specs Table */
.specs__table-wrapper {
  max-width: 700px;
  margin: 0 auto;
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-card);
  border: 1px solid var(--color-hairline-soft);
}

.specs__table {
  width: 100%;
  border-collapse: collapse;
  font-size: var(--text-body);
}

.specs__table th {
  background: var(--color-surface-dark);
  color: var(--color-canvas);
  padding: var(--space-sm) var(--space-lg);
  text-align: left;
  font-weight: 600;
  font-size: var(--text-body-sm);
}

.specs__table td {
  padding: var(--space-sm) var(--space-lg);
  border-bottom: 1px solid var(--color-hairline-soft);
}

.specs__table td:first-child {
  font-weight: 500;
  color: var(--color-ink-secondary);
}

.specs__table tr:last-child td {
  border-bottom: none;
}

.specs__table tbody tr:nth-child(even) {
  background: var(--color-canvas-parchment);
}

/* Architecture */
.arch-layers {
  max-width: 600px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
}

.arch-layer {
  width: 100%;
  padding: var(--space-lg);
  border-radius: var(--radius-lg);
  text-align: center;
}

.arch-layer--app { background: rgba(0, 102, 204, 0.2); border: 1px solid rgba(0, 102, 204, 0.3); }
.arch-layer--api { background: rgba(94, 106, 210, 0.2); border: 1px solid rgba(94, 106, 210, 0.3); }
.arch-layer--firmware { background: rgba(30, 166, 74, 0.2); border: 1px solid rgba(30, 166, 74, 0.3); }
.arch-layer--hardware { background: rgba(191, 133, 0, 0.2); border: 1px solid rgba(191, 133, 0, 0.3); }

.arch-layer__title {
  font-size: var(--text-headline);
  font-weight: 600;
  color: white;
  margin-bottom: var(--space-xxs);
}

.arch-layer__desc {
  font-size: var(--text-body-sm);
  color: var(--color-ink-caption);
}

.arch-layer__arrow {
  color: var(--color-ink-caption);
  padding: var(--space-xs) 0;
}

@media (max-width: 1024px) {
  .showcase__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 768px) {
  .sounds__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .sounds__grid {
    grid-template-columns: 1fr;
  }
}
</style>
