<script setup>
import { ref, reactive, computed, onMounted, onUnmounted, nextTick } from 'vue'

/* ───── 设备列表 ───── */
const devices = ref([
  {
    id: 'HL-001',
    name: '客厅 HearLink',
    location: '客厅',
    status: 'online',
    battery: 82,
    firmware: 'v2.3.1',
    lastSync: '刚刚',
    signal: 'strong'
  },
  {
    id: 'HL-002',
    name: '卧室 HearLink',
    location: '主卧',
    status: 'online',
    battery: 65,
    firmware: 'v2.3.1',
    lastSync: '3分钟前',
    signal: 'medium'
  },
  {
    id: 'HL-003',
    name: '厨房 HearLink',
    location: '厨房',
    status: 'offline',
    battery: 12,
    firmware: 'v2.2.0',
    lastSync: '2小时前',
    signal: 'weak'
  }
])

const selectedDeviceId = ref('HL-001')
const selectedDevice = computed(() =>
  devices.value.find(d => d.id === selectedDeviceId.value)
)

/* ───── 设备设置 ───── */
const settings = reactive({
  vibrationMode: 'pulse',
  vibrationIntensity: 70,
  ledBrightness: 80,
  ledColor: '#0066cc',
  displayFontSize: 'medium',
  alertVolume: 60,
  autoConnect: true,
  nightMode: false
})

/* ───── 声音识别开关 ───── */
const soundToggles = ref([
  { id: 'doorbell', label: '门铃声', enabled: true, icon: 'door' },
  { id: 'fire', label: '火警/烟雾报警', enabled: true, icon: 'fire' },
  { id: 'phone', label: '电话铃声', enabled: true, icon: 'phone' },
  { id: 'baby', label: '婴儿哭声', enabled: false, icon: 'baby' },
  { id: 'knock', label: '敲门声', enabled: true, icon: 'knock' },
  { id: 'horn', label: '汽车喇叭', enabled: false, icon: 'horn' },
  { id: 'kitchen', label: '水壶/微波炉', enabled: true, icon: 'kitchen' },
  { id: 'alarm', label: '闹钟声', enabled: true, icon: 'alarm' }
])

/* ───── 告警历史 ───── */
const alertHistory = ref([
  { id: 1, type: '门铃已响', time: '14:32:08', device: 'HL-001', severity: 'info' },
  { id: 2, type: '电话来电', time: '13:15:22', device: 'HL-001', severity: 'info' },
  { id: 3, type: '烟雾警报!', time: '11:08:45', device: 'HL-002', severity: 'critical' },
  { id: 4, type: '水壶提示', time: '09:42:11', device: 'HL-003', severity: 'info' },
  { id: 5, type: '闹钟提醒', time: '07:00:00', device: 'HL-001', severity: 'info' },
  { id: 6, type: '敲门声', time: '昨天 20:15', device: 'HL-001', severity: 'info' },
  { id: 7, type: '门铃已响', time: '昨天 18:30', device: 'HL-002', severity: 'info' }
])

/* ───── 远程测试 ───── */
const testResults = ref([])
let testId = 0

function runRemoteTest(type) {
  const labels = {
    vibration: '振动测试',
    led: 'LED灯光测试',
    display: '屏幕显示测试'
  }
  const id = ++testId
  testResults.value.push({ id, type, label: labels[type], status: 'running', time: new Date().toLocaleTimeString() })
  setTimeout(() => {
    const result = testResults.value.find(r => r.id === id)
    if (result) result.status = 'success'
  }, 2000)
}

/* ───── 设备统计 ───── */
const deviceStats = computed(() => {
  const online = devices.value.filter(d => d.status === 'online').length
  const total = devices.value.length
  const avgBattery = Math.round(devices.value.reduce((s, d) => s + d.battery, 0) / total)
  const todayAlerts = alertHistory.value.filter(a => !a.time.includes('昨天')).length
  return { online, total, avgBattery, todayAlerts }
})

/* ───── 模拟实时数据刷新 ───── */
let refreshTimer = null
onMounted(() => {
  refreshTimer = setInterval(() => {
    devices.value.forEach(d => {
      if (d.status === 'online') {
        d.battery = Math.max(5, d.battery + (Math.random() > 0.7 ? -1 : 0))
      }
    })
  }, 10000)

  /* 初始化 range input track 颜色 */
  nextTick(() => {
    document.querySelectorAll('.setting-range').forEach(el => {
      const pct = ((el.value - el.min) / (el.max - el.min)) * 100
      el.style.setProperty('--range-pct', pct + '%')
    })
  })
})
onUnmounted(() => { clearInterval(refreshTimer) })

/* ───── 工具函数 ───── */
function getBatteryColor(level) {
  if (level > 50) return 'var(--color-success)'
  if (level > 20) return 'var(--color-warning)'
  return 'var(--color-error)'
}

function getSignalLabel(signal) {
  return { strong: '强', medium: '中', weak: '弱' }[signal] || signal
}

/* ───── Range input track color sync ───── */
function onRangeInput(e) {
  const el = e.target
  const pct = ((el.value - el.min) / (el.max - el.min)) * 100
  el.style.setProperty('--range-pct', pct + '%')
}
</script>

<template>
  <div class="device-control">
    <!-- Page Hero -->
    <section class="page-hero" aria-labelledby="dc-title">
      <div class="container">
        <span class="eyebrow">Device Control</span>
        <h1 id="dc-title" class="section-title">设备管理中心</h1>
        <p class="section-desc">
          通过云端Web平台远程管理和控制您的HearLink设备，实时监控设备状态、调整提醒参数。
        </p>
      </div>
    </section>

    <!-- Stats Bar -->
    <section class="dc-stats" aria-label="设备概览统计">
      <div class="container">
        <div class="dc-stats__grid">
          <div class="dc-stats__item">
            <span class="dc-stats__value">{{ deviceStats.online }}/{{ deviceStats.total }}</span>
            <span class="dc-stats__label">在线设备</span>
          </div>
          <div class="dc-stats__item">
            <span class="dc-stats__value">{{ deviceStats.avgBattery }}%</span>
            <span class="dc-stats__label">平均电量</span>
          </div>
          <div class="dc-stats__item">
            <span class="dc-stats__value">{{ deviceStats.todayAlerts }}</span>
            <span class="dc-stats__label">今日提醒</span>
          </div>
          <div class="dc-stats__item">
            <span class="dc-stats__value">98.5%</span>
            <span class="dc-stats__label">系统可用性</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Main Dashboard -->
    <section class="dashboard section" aria-label="设备控制面板">
      <div class="container">
        <div class="dashboard__layout">

          <!-- Left: Device List -->
          <aside class="device-list" aria-labelledby="device-list-title">
            <div class="device-list__header">
              <h2 id="device-list-title" class="device-list__title">我的设备</h2>
              <button class="device-list__add" aria-label="添加新设备">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M9 3v12M3 9h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </button>
            </div>

            <ul class="device-list__items" role="listbox" aria-label="设备列表">
              <li
                v-for="device in devices"
                :key="device.id"
                class="device-item"
                :class="{ 'device-item--selected': device.id === selectedDeviceId, 'device-item--offline': device.status === 'offline' }"
                role="option"
                :aria-selected="device.id === selectedDeviceId"
                tabindex="0"
                @click="selectedDeviceId = device.id"
                @keydown.enter="selectedDeviceId = device.id"
              >
                <div class="device-item__status-dot" :class="`device-item__status-dot--${device.status}`" aria-hidden="true"></div>
                <div class="device-item__info">
                  <span class="device-item__name">{{ device.name }}</span>
                  <span class="device-item__meta">{{ device.id }} · {{ device.location }}</span>
                </div>
                <div class="device-item__battery">
                  <div class="device-item__battery-bar">
                    <div
                      class="device-item__battery-fill"
                      :style="{ width: device.battery + '%', background: getBatteryColor(device.battery) }"
                    ></div>
                  </div>
                  <span class="device-item__battery-text">{{ device.battery }}%</span>
                </div>
              </li>
            </ul>
          </aside>

          <!-- Right: Control Panel -->
          <div class="control-panel">

            <!-- Device Info Card -->
            <div v-if="selectedDevice" class="panel-card device-info">
              <div class="device-info__header">
                <div>
                  <h3 class="device-info__name">{{ selectedDevice.name }}</h3>
                  <span class="device-info__id">{{ selectedDevice.id }} · 固件 {{ selectedDevice.firmware }}</span>
                </div>
                <span class="status-badge" :class="`status-badge--${selectedDevice.status}`">
                  <span class="status-badge__dot"></span>
                  {{ selectedDevice.status === 'online' ? '在线' : '离线' }}
                </span>
              </div>
              <div class="device-info__metrics">
                <div class="metric">
                  <span class="metric__label">电量</span>
                  <div class="metric__bar">
                    <div class="metric__bar-fill" :style="{ width: selectedDevice.battery + '%', background: getBatteryColor(selectedDevice.battery) }"></div>
                  </div>
                  <span class="metric__value">{{ selectedDevice.battery }}%</span>
                </div>
                <div class="metric">
                  <span class="metric__label">信号</span>
                  <span class="metric__value metric__value--signal">{{ getSignalLabel(selectedDevice.signal) }}</span>
                </div>
                <div class="metric">
                  <span class="metric__label">最后同步</span>
                  <span class="metric__value">{{ selectedDevice.lastSync }}</span>
                </div>
              </div>
            </div>

            <!-- Settings Panel -->
            <div class="panel-card">
              <h3 class="panel-card__title">提醒设置</h3>
              <div class="settings-grid">

                <!-- Vibration Mode -->
                <div class="setting-item">
                  <label class="setting-item__label">振动模式</label>
                  <div class="setting-item__control">
                    <select v-model="settings.vibrationMode" class="setting-select" aria-label="选择振动模式">
                      <option value="pulse">脉冲振动</option>
                      <option value="continuous">持续振动</option>
                      <option value="fade">渐变振动</option>
                      <option value="pattern">自定义模式</option>
                    </select>
                  </div>
                </div>

                <!-- Vibration Intensity -->
                <div class="setting-item">
                  <label class="setting-item__label" for="vibration-intensity">
                    振动强度 <span class="setting-item__value">{{ settings.vibrationIntensity }}%</span>
                  </label>
                  <input
                    id="vibration-intensity"
                    v-model.number="settings.vibrationIntensity"
                    type="range"
                    min="0"
                    max="100"
                    class="setting-range"
                    @input="onRangeInput"
                  />
                </div>

                <!-- LED Brightness -->
                <div class="setting-item">
                  <label class="setting-item__label" for="led-brightness">
                    LED 亮度 <span class="setting-item__value">{{ settings.ledBrightness }}%</span>
                  </label>
                  <input
                    id="led-brightness"
                    v-model.number="settings.ledBrightness"
                    type="range"
                    min="0"
                    max="100"
                    class="setting-range"
                    @input="onRangeInput"
                  />
                </div>

                <!-- LED Color -->
                <div class="setting-item">
                  <label class="setting-item__label">LED 默认颜色</label>
                  <div class="setting-item__control color-options">
                    <button
                      v-for="color in ['#0066cc', '#1ea64a', '#bf8500', '#e53935', '#5e6ad2', '#ffffff']"
                      :key="color"
                      class="color-swatch"
                      :class="{ 'color-swatch--active': settings.ledColor === color }"
                      :style="{ background: color }"
                      :aria-label="`选择颜色 ${color}`"
                      @click="settings.ledColor = color"
                    ></button>
                  </div>
                </div>

                <!-- Display Font Size -->
                <div class="setting-item">
                  <label class="setting-item__label">显示字体大小</label>
                  <div class="setting-item__control">
                    <select v-model="settings.displayFontSize" class="setting-select" aria-label="选择字体大小">
                      <option value="small">小号</option>
                      <option value="medium">中号</option>
                      <option value="large">大号</option>
                      <option value="xlarge">超大号</option>
                    </select>
                  </div>
                </div>

                <!-- Alert Volume -->
                <div class="setting-item">
                  <label class="setting-item__label" for="alert-volume">
                    提醒音量 <span class="setting-item__value">{{ settings.alertVolume }}%</span>
                  </label>
                  <input
                    id="alert-volume"
                    v-model.number="settings.alertVolume"
                    type="range"
                    min="0"
                    max="100"
                    class="setting-range"
                    @input="onRangeInput"
                  />
                </div>
              </div>

              <!-- Toggle Switches -->
              <div class="toggles">
                <label class="toggle-item">
                  <span class="toggle-item__label">自动重连</span>
                  <button
                    role="switch"
                    :aria-checked="settings.autoConnect"
                    class="toggle-switch"
                    :class="{ 'toggle-switch--on': settings.autoConnect }"
                    @click="settings.autoConnect = !settings.autoConnect"
                  >
                    <span class="toggle-switch__knob"></span>
                  </button>
                </label>
                <label class="toggle-item">
                  <span class="toggle-item__label">夜间模式</span>
                  <button
                    role="switch"
                    :aria-checked="settings.nightMode"
                    class="toggle-switch"
                    :class="{ 'toggle-switch--on': settings.nightMode }"
                    @click="settings.nightMode = !settings.nightMode"
                  >
                    <span class="toggle-switch__knob"></span>
                  </button>
                </label>
              </div>

              <button class="btn btn-primary" style="margin-top:var(--space-lg);width:100%;">
                保存设置并同步到设备
              </button>
            </div>

            <!-- Sound Recognition Toggles -->
            <div class="panel-card">
              <h3 class="panel-card__title">声音识别开关</h3>
              <p class="panel-card__desc">选择需要设备监听的声音类型</p>
              <div class="sound-toggles">
                <label
                  v-for="sound in soundToggles"
                  :key="sound.id"
                  class="sound-toggle"
                  :class="{ 'sound-toggle--on': sound.enabled }"
                >
                  <span class="sound-toggle__label">{{ sound.label }}</span>
                  <button
                    role="switch"
                    :aria-checked="sound.enabled"
                    class="toggle-switch"
                    :class="{ 'toggle-switch--on': sound.enabled }"
                    @click="sound.enabled = !sound.enabled"
                  >
                    <span class="toggle-switch__knob"></span>
                  </button>
                </label>
              </div>
            </div>

            <!-- Remote Test -->
            <div class="panel-card">
              <h3 class="panel-card__title">远程测试</h3>
              <p class="panel-card__desc">向设备发送测试指令，验证各模块功能是否正常</p>
              <div class="remote-tests">
                <button class="test-btn" @click="runRemoteTest('vibration')">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <rect x="5" y="3" width="10" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/>
                    <path d="M2 7v6M18 7v6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                  </svg>
                  测试振动
                </button>
                <button class="test-btn" @click="runRemoteTest('led')">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <circle cx="10" cy="10" r="4" stroke="currentColor" stroke-width="1.5"/>
                    <path d="M10 2v3M10 15v3M2 10h3M15 10h3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                  </svg>
                  测试LED
                </button>
                <button class="test-btn" @click="runRemoteTest('display')">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <rect x="2" y="4" width="16" height="10" rx="1.5" stroke="currentColor" stroke-width="1.5"/>
                    <path d="M7 17h6M10 14v3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                  </svg>
                  测试屏幕
                </button>
              </div>
              <TransitionGroup name="test-result" tag="div" class="test-results">
                <div
                  v-for="result in testResults"
                  :key="result.id"
                  class="test-result-item"
                  :class="`test-result-item--${result.status}`"
                  role="status"
                >
                  <span class="test-result-item__icon">
                    <svg v-if="result.status === 'running'" width="16" height="16" viewBox="0 0 16 16" fill="none" class="spinner">
                      <circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="2" stroke-dasharray="28" stroke-dashoffset="8" stroke-linecap="round"/>
                    </svg>
                    <svg v-else width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="M3 8l3.5 3.5L13 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </span>
                  <span class="test-result-item__text">{{ result.label }}</span>
                  <span class="test-result-item__status">{{ result.status === 'running' ? '执行中...' : '通过' }}</span>
                  <span class="test-result-item__time">{{ result.time }}</span>
                </div>
              </TransitionGroup>
            </div>

            <!-- Alert History -->
            <div class="panel-card">
              <h3 class="panel-card__title">告警历史</h3>
              <div class="alert-history" role="log" aria-label="告警记录">
                <div
                  v-for="alert in alertHistory"
                  :key="alert.id"
                  class="alert-row"
                  :class="`alert-row--${alert.severity}`"
                >
                  <span class="alert-row__severity" :class="`alert-row__severity--${alert.severity}`" aria-hidden="true">
                    <svg v-if="alert.severity === 'critical'" width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M7 1v6M7 10v1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                      <circle cx="7" cy="7" r="6" stroke="currentColor" stroke-width="1.5"/>
                    </svg>
                    <svg v-else width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <circle cx="7" cy="7" r="3" fill="currentColor" opacity="0.4"/>
                    </svg>
                  </span>
                  <span class="alert-row__type">{{ alert.type }}</span>
                  <span class="alert-row__device">{{ alert.device }}</span>
                  <span class="alert-row__time">{{ alert.time }}</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ───── Page Hero ───── */
.page-hero {
  padding-top: calc(var(--nav-height) + var(--space-3xl));
  padding-bottom: var(--space-xl);
  background: var(--color-canvas);
}
.page-hero .section-desc { margin-top: var(--space-sm); }

/* ───── Stats ───── */
.dc-stats { background: var(--color-surface-dark); padding: var(--space-lg) 0; }
.dc-stats__grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--space-lg); text-align: center; }
.dc-stats__value { display: block; font-size: var(--text-display-md); font-weight: 700; color: var(--color-canvas); letter-spacing: -0.02em; }
.dc-stats__label { display: block; font-size: var(--text-body-sm); color: var(--color-ink-caption); margin-top: var(--space-xxs); }

/* ───── Dashboard Layout ───── */
.dashboard__layout {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: var(--space-lg);
  align-items: start;
}

/* ───── Device List ───── */
.device-list {
  background: var(--color-canvas);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-hairline-soft);
  position: sticky;
  top: calc(var(--nav-height) + var(--space-lg));
}

.device-list__header {
  display: flex; justify-content: space-between; align-items: center;
  padding: var(--space-md) var(--space-lg); border-bottom: 1px solid var(--color-hairline-soft);
}
.device-list__title { font-size: var(--text-body); font-weight: 600; }
.device-list__add {
  width: 32px; height: 32px; border-radius: 50%;
  background: var(--color-canvas-parchment); display: flex; align-items: center; justify-content: center;
  color: var(--color-ink-muted); transition: all var(--transition-fast);
}
.device-list__add:hover { background: var(--color-primary); color: white; }

.device-list__items { list-style: none; padding: var(--space-xs); }
.device-item {
  display: flex; align-items: center; gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md); border-radius: var(--radius-sm);
  cursor: pointer; transition: all var(--transition-fast);
  min-height: 44px;
}
.device-item:hover { background: var(--color-canvas-parchment); }
.device-item--selected { background: rgba(0, 102, 204, 0.06); border: 1px solid rgba(0, 102, 204, 0.15); }
.device-item--offline { opacity: 0.6; }

.device-item__status-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.device-item__status-dot--online { background: var(--color-success); }
.device-item__status-dot--offline { background: var(--color-hairline); }

.device-item__info { flex: 1; min-width: 0; }
.device-item__name { display: block; font-size: var(--text-body-sm); font-weight: 500; }
.device-item__meta { display: block; font-size: var(--text-caption); color: var(--color-ink-caption); }

.device-item__battery { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
.device-item__battery-bar { width: 32px; height: 8px; border-radius: 4px; background: var(--color-hairline-soft); overflow: hidden; }
.device-item__battery-fill { height: 100%; border-radius: 4px; transition: width 0.5s ease; }
.device-item__battery-text { font-size: var(--text-caption); color: var(--color-ink-caption); font-variant-numeric: tabular-nums; }

/* ───── Control Panel ───── */
.control-panel { display: flex; flex-direction: column; gap: var(--space-lg); }

.panel-card {
  background: var(--color-canvas); border-radius: var(--radius-lg);
  padding: var(--space-xl); border: 1px solid var(--color-hairline-soft);
  box-shadow: var(--shadow-card);
}
.panel-card__title { font-size: var(--text-headline); font-weight: 600; margin-bottom: var(--space-xxs); }
.panel-card__desc { font-size: var(--text-body-sm); color: var(--color-ink-muted); margin-bottom: var(--space-lg); }

/* ───── Device Info ───── */
.device-info__header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: var(--space-lg); }
.device-info__name { font-size: var(--text-headline); font-weight: 600; }
.device-info__id { font-size: var(--text-body-sm); color: var(--color-ink-caption); }

.status-badge {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 4px 12px; border-radius: var(--radius-pill);
  font-size: var(--text-caption); font-weight: 500;
}
.status-badge__dot { width: 6px; height: 6px; border-radius: 50%; }
.status-badge--online { background: rgba(30, 166, 74, 0.1); color: var(--color-success); }
.status-badge--online .status-badge__dot { background: var(--color-success); }
.status-badge--offline { background: rgba(229, 57, 53, 0.1); color: var(--color-error); }
.status-badge--offline .status-badge__dot { background: var(--color-error); }

.device-info__metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-lg); }
.metric__label { display: block; font-size: var(--text-caption); color: var(--color-ink-caption); margin-bottom: var(--space-xxs); }
.metric__value { font-size: var(--text-body-sm); font-weight: 500; }
.metric__bar { height: 6px; border-radius: 3px; background: var(--color-hairline-soft); margin: 4px 0; overflow: hidden; }
.metric__bar-fill { height: 100%; border-radius: 3px; transition: width 0.5s ease; }
.metric__value--signal { color: var(--color-success); font-weight: 600; }

/* ───── Settings ───── */
.settings-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-lg); margin-bottom: var(--space-lg); }
.setting-item { display: flex; flex-direction: column; gap: var(--space-xs); }
.setting-item__label { font-size: var(--text-body-sm); font-weight: 500; color: var(--color-ink-secondary); display: flex; justify-content: space-between; }
.setting-item__value { color: var(--color-primary); font-weight: 600; }

.setting-select {
  padding: 10px 14px; border: 1px solid var(--color-hairline); border-radius: var(--radius-sm);
  font-family: inherit; font-size: var(--text-body-sm); background: var(--color-canvas);
  color: var(--color-ink); min-height: 44px; cursor: pointer;
  transition: border-color var(--transition-fast);
}
.setting-select:focus { border-color: var(--color-primary); outline: none; }

.setting-range {
  -webkit-appearance: none; appearance: none;
  width: 100%; height: 6px; border-radius: 3px;
  background: var(--color-hairline-soft);
  cursor: pointer; outline: none;
}
.setting-range::-webkit-slider-thumb {
  -webkit-appearance: none; width: 20px; height: 20px; border-radius: 50%;
  background: white; border: 2px solid var(--color-primary);
  box-shadow: 0 1px 4px rgba(0,0,0,0.15); cursor: pointer;
  margin-top: -7px;
}
.setting-range::-webkit-slider-runnable-track {
  height: 6px; border-radius: 3px;
  background: linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) var(--range-pct, 50%), var(--color-hairline-soft) var(--range-pct, 50%), var(--color-hairline-soft) 100%);
}
.setting-range::-moz-range-thumb {
  width: 20px; height: 20px; border-radius: 50%; border: 2px solid var(--color-primary);
  background: white; box-shadow: 0 1px 4px rgba(0,0,0,0.15); cursor: pointer;
}
.setting-range::-moz-range-track {
  height: 6px; border-radius: 3px; background: var(--color-hairline-soft);
}
.setting-range::-moz-range-progress {
  height: 6px; border-radius: 3px; background: var(--color-primary);
}
.setting-range:focus-visible::-webkit-slider-thumb {
  box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.3);
}

.color-options { display: flex; gap: var(--space-xs); flex-wrap: wrap; }
.color-swatch {
  width: 32px; height: 32px; border-radius: 50%; border: 2px solid transparent;
  cursor: pointer; transition: all var(--transition-fast); min-height: 44px; min-width: 44px;
  display: flex; align-items: center; justify-content: center;
}
.color-swatch::after { content: ''; width: 24px; height: 24px; border-radius: 50%; background: inherit; }
.color-swatch--active { border-color: var(--color-ink); box-shadow: 0 0 0 2px white, 0 0 0 4px var(--color-ink); }

/* ───── Toggles ───── */
.toggles { display: flex; gap: var(--space-xl); padding-top: var(--space-lg); border-top: 1px solid var(--color-hairline-soft); }
.toggle-item { display: flex; align-items: center; justify-content: space-between; gap: var(--space-md); cursor: pointer; }
.toggle-item__label { font-size: var(--text-body-sm); font-weight: 500; }

.toggle-switch {
  position: relative; width: 48px; height: 28px; flex-shrink: 0;
  border-radius: 14px; background: var(--color-hairline);
  transition: background var(--transition-fast); cursor: pointer;
  border: none; padding: 0;
  /* 扩大点击区域至 44px 最小触摸目标 */
  margin: 8px -10px;
}
.toggle-switch--on { background: var(--color-primary); }
.toggle-switch__knob {
  position: absolute; top: 3px; left: 3px;
  width: 22px; height: 22px; border-radius: 50%;
  background: white; box-shadow: 0 1px 3px rgba(0,0,0,0.2);
  transition: left var(--transition-fast); pointer-events: none;
}
.toggle-switch--on .toggle-switch__knob { left: 23px; }

/* ───── Sound Toggles ───── */
.sound-toggles { display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-sm); }
.sound-toggle {
  display: flex; align-items: center; justify-content: space-between;
  padding: var(--space-sm) var(--space-md); border-radius: var(--radius-sm);
  background: var(--color-canvas-parchment); transition: all var(--transition-fast);
}
.sound-toggle--on { background: rgba(0, 102, 204, 0.06); }
.sound-toggle__label { font-size: var(--text-body-sm); font-weight: 500; }

/* ───── Remote Test ───── */
.remote-tests { display: flex; gap: var(--space-md); margin-bottom: var(--space-md); }
.test-btn {
  display: flex; align-items: center; gap: var(--space-xs);
  padding: 10px 20px; border-radius: var(--radius-pill);
  background: var(--color-canvas-parchment); color: var(--color-ink-secondary);
  font-size: var(--text-body-sm); font-weight: 500; cursor: pointer;
  transition: all var(--transition-fast); min-height: 44px;
}
.test-btn:hover { background: var(--color-primary); color: white; }

.test-results { display: flex; flex-direction: column; gap: var(--space-xs); }
.test-result-item {
  display: flex; align-items: center; gap: var(--space-sm);
  padding: var(--space-xs) var(--space-sm); border-radius: var(--radius-sm);
  font-size: var(--text-body-sm);
}
.test-result-item--running { background: rgba(0, 102, 204, 0.05); }
.test-result-item--success { background: rgba(30, 166, 74, 0.05); }
.test-result-item__icon { flex-shrink: 0; }
.test-result-item--running .test-result-item__icon { color: var(--color-primary); }
.test-result-item--success .test-result-item__icon { color: var(--color-success); }
.test-result-item__text { font-weight: 500; flex: 1; }
.test-result-item__status { color: var(--color-ink-muted); }
.test-result-item__time { color: var(--color-ink-caption); font-size: var(--text-caption); }

.spinner { animation: spin 1s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

.test-result-enter-active { transition: all 0.3s ease; }
.test-result-enter-from { opacity: 0; transform: translateY(-8px); }

/* ───── Alert History ───── */
.alert-history { display: flex; flex-direction: column; gap: var(--space-xxs); }
.alert-row {
  display: flex; align-items: center; gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md); border-radius: var(--radius-sm);
  transition: background var(--transition-fast);
}
.alert-row:hover { background: var(--color-canvas-parchment); }
.alert-row__severity { flex-shrink: 0; }
.alert-row__severity--critical { color: var(--color-error); }
.alert-row__severity--info { color: var(--color-ink-caption); }
.alert-row__type { flex: 1; font-size: var(--text-body-sm); font-weight: 500; }
.alert-row__device { font-size: var(--text-caption); color: var(--color-ink-caption); font-family: var(--font-mono); }
.alert-row__time { font-size: var(--text-caption); color: var(--color-ink-caption); min-width: 80px; text-align: right; }
.alert-row--critical { background: rgba(229, 57, 53, 0.04); }

/* ───── Responsive ───── */
@media (max-width: 1024px) {
  .dashboard__layout { grid-template-columns: 1fr; }
  .device-list { position: static; }
  .settings-grid { grid-template-columns: 1fr; }
}

@media (max-width: 768px) {
  .dc-stats__grid { grid-template-columns: repeat(2, 1fr); }
  .sound-toggles { grid-template-columns: 1fr; }
  .remote-tests { flex-wrap: wrap; }
  .device-info__metrics { grid-template-columns: 1fr; }
  .toggles { flex-direction: column; gap: var(--space-md); }
}
</style>
