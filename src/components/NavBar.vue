<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const navItems = [
  { path: '/', name: 'Home', label: '首页' },
  { path: '/weekly-work', name: 'WeeklyWork', label: '每周工作' },
  { path: '/final-project', name: 'FinalProject', label: '最终项目' },
  { path: '/device-control', name: 'DeviceControl', label: '设备管理' },
  { path: '/about-us', name: 'AboutUs', label: '关于我们' }
]

function handleScroll() {
  isScrolled.value = window.scrollY > 10
}

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

function closeMobileMenu() {
  isMobileMenuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header
    class="navbar"
    :class="{ 'navbar--scrolled': isScrolled }"
    role="banner"
  >
    <div class="navbar__inner">
      <router-link to="/" class="navbar__logo" aria-label="HearLink 首页" @click="closeMobileMenu">
        <svg class="navbar__logo-icon" width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="14" fill="currentColor"/>
          <path d="M8 18C8 18 10 12 14 12C18 12 20 18 20 18" stroke="white" stroke-width="2" stroke-linecap="round"/>
          <circle cx="14" cy="10" r="2" fill="white"/>
          <path d="M6 20L22 20" stroke="white" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
        </svg>
        <span class="navbar__logo-text">HearLink</span>
      </router-link>

      <nav class="navbar__nav" role="navigation" aria-label="主导航">
        <ul class="navbar__links">
          <li v-for="item in navItems" :key="item.path">
            <router-link
              :to="item.path"
              class="navbar__link"
              :class="{ 'navbar__link--active': route.path === item.path }"
              :aria-current="route.path === item.path ? 'page' : undefined"
              @click="closeMobileMenu"
            >
              {{ item.label }}
            </router-link>
          </li>
        </ul>
      </nav>

      <button
        class="navbar__hamburger"
        :aria-expanded="isMobileMenuOpen"
        aria-controls="mobile-menu"
        aria-label="切换导航菜单"
        @click="toggleMobileMenu"
      >
        <span class="navbar__hamburger-line" :class="{ 'navbar__hamburger-line--open': isMobileMenuOpen }"></span>
        <span class="navbar__hamburger-line" :class="{ 'navbar__hamburger-line--open': isMobileMenuOpen }"></span>
        <span class="navbar__hamburger-line" :class="{ 'navbar__hamburger-line--open': isMobileMenuOpen }"></span>
      </button>
    </div>

    <!-- Mobile Menu -->
    <Transition name="mobile-menu">
      <div
        v-if="isMobileMenuOpen"
        id="mobile-menu"
        class="navbar__mobile"
        role="navigation"
        aria-label="移动端导航"
      >
        <ul class="navbar__mobile-links">
          <li v-for="item in navItems" :key="item.path">
            <router-link
              :to="item.path"
              class="navbar__mobile-link"
              :class="{ 'navbar__mobile-link--active': route.path === item.path }"
              :aria-current="route.path === item.path ? 'page' : undefined"
              @click="closeMobileMenu"
            >
              {{ item.label }}
            </router-link>
          </li>
        </ul>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: rgba(255, 255, 255, 0.72);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  border-bottom: 1px solid transparent;
  transition: all var(--transition-fast);
  height: var(--nav-height);
}

.navbar--scrolled {
  border-bottom-color: var(--color-hairline-soft);
  background: rgba(255, 255, 255, 0.92);
}

.navbar__inner {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 var(--space-lg);
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}

.navbar__logo {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  text-decoration: none;
  color: var(--color-primary);
  font-weight: 700;
  font-size: 1.125rem;
  letter-spacing: -0.02em;
}

.navbar__logo-icon {
  flex-shrink: 0;
}

.navbar__logo-text {
  color: var(--color-ink);
}

.navbar__nav {
  display: flex;
}

.navbar__links {
  display: flex;
  list-style: none;
  gap: var(--space-xl);
  align-items: center;
}

.navbar__link {
  font-size: var(--text-body-sm);
  font-weight: 400;
  color: var(--color-ink-secondary);
  text-decoration: none;
  padding: 4px 0;
  position: relative;
  transition: color var(--transition-fast);
  min-height: 44px;
  display: flex;
  align-items: center;
}

.navbar__link:hover {
  color: var(--color-ink);
}

.navbar__link--active {
  color: var(--color-ink);
  font-weight: 500;
}

.navbar__link--active::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--color-primary);
  border-radius: 1px;
}

.navbar__hamburger {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 10px;
  min-height: 44px;
  min-width: 44px;
  align-items: center;
  justify-content: center;
}

.navbar__hamburger-line {
  display: block;
  width: 20px;
  height: 1.5px;
  background: var(--color-ink);
  border-radius: 1px;
  transition: all var(--transition-fast);
}

.navbar__hamburger-line--open:first-child {
  transform: translateY(6.5px) rotate(45deg);
}

.navbar__hamburger-line--open:nth-child(2) {
  opacity: 0;
}

.navbar__hamburger-line--open:last-child {
  transform: translateY(-6.5px) rotate(-45deg);
}

.navbar__mobile {
  position: absolute;
  top: var(--nav-height);
  left: 0;
  right: 0;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: saturate(180%) blur(20px);
  border-bottom: 1px solid var(--color-hairline-soft);
  padding: var(--space-lg);
}

.navbar__mobile-links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.navbar__mobile-link {
  display: block;
  padding: var(--space-sm) var(--space-md);
  font-size: var(--text-body-lg);
  color: var(--color-ink-secondary);
  text-decoration: none;
  border-radius: var(--radius-sm);
  transition: all var(--transition-fast);
  min-height: 44px;
  display: flex;
  align-items: center;
}

.navbar__mobile-link:hover {
  background: var(--color-canvas-parchment);
  color: var(--color-ink);
}

.navbar__mobile-link--active {
  color: var(--color-primary);
  font-weight: 600;
  background: rgba(0, 102, 204, 0.06);
}

/* Mobile menu transitions */
.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: all 0.3s ease;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

@media (max-width: 768px) {
  .navbar__nav {
    display: none;
  }

  .navbar__hamburger {
    display: flex;
  }
}
</style>
