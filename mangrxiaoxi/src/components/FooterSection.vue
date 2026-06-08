<script setup>
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="footer" role="contentinfo">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          <div class="footer__logo">
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <circle cx="14" cy="14" r="14" fill="currentColor"/>
              <path d="M8 18C8 18 10 12 14 12C18 12 20 18 20 18" stroke="white" stroke-width="2" stroke-linecap="round"/>
              <circle cx="14" cy="10" r="2" fill="white"/>
              <path d="M6 20L22 20" stroke="white" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
            </svg>
            <span>HearLink</span>
          </div>
          <p class="footer__desc">
            专为听障碍人士设计的智能信息提醒设备，用科技连接无声世界。
          </p>
        </div>

        <div class="footer__col">
          <h3 class="footer__col-title">导航</h3>
          <ul class="footer__links">
            <li><router-link to="/">首页</router-link></li>
            <li><router-link to="/weekly-work">每周工作</router-link></li>
            <li><router-link to="/final-project">最终项目</router-link></li>
            <li><router-link to="/device-control">设备管理</router-link></li>
            <li><router-link to="/about-us">关于我们</router-link></li>
          </ul>
        </div>

        <div class="footer__col">
          <h3 class="footer__col-title">资源</h3>
          <ul class="footer__links">
            <li><a href="#accessibility">无障碍声明</a></li>
            <li><a href="#privacy">隐私政策</a></li>
            <li><a href="#terms">使用条款</a></li>
          </ul>
        </div>

        <div class="footer__col">
          <h3 class="footer__col-title">联系我们</h3>
          <ul class="footer__links">
            <li><a href="mailto:contact@hearlink.dev">contact@hearlink.dev</a></li>
            <li><a href="tel:+861012345678">010-1234-5678</a></li>
          </ul>
        </div>
      </div>

      <div class="footer__bottom">
        <p>&copy; {{ currentYear }} HearLink. 保留所有权利。</p>
        <p class="footer__a11y">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.2"/>
            <circle cx="8" cy="4" r="1.5" fill="currentColor"/>
            <path d="M5 7h6M8 7v5M6 12h4" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
          </svg>
          符合 WCAG 2.1 AA 无障碍标准
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--color-canvas-parchment);
  padding: var(--space-3xl) 0 var(--space-xl);
  color: var(--color-ink-secondary);
  font-size: var(--text-body-sm);
}

.footer__grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: var(--space-2xl);
  margin-bottom: var(--space-2xl);
}

.footer__brand {
  max-width: 300px;
}

.footer__logo {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  font-weight: 700;
  font-size: var(--text-body-lg);
  color: var(--color-primary);
  margin-bottom: var(--space-sm);
}

.footer__desc {
  color: var(--color-ink-muted);
  line-height: 1.7;
}

.footer__col-title {
  font-size: var(--text-body-sm);
  font-weight: 600;
  color: var(--color-ink);
  margin-bottom: var(--space-sm);
}

.footer__links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.footer__links a {
  color: var(--color-ink-muted);
  text-decoration: none;
  transition: color var(--transition-fast);
  min-height: 44px;
  display: inline-flex;
  align-items: center;
}

.footer__links a:hover {
  color: var(--color-primary);
}

.footer__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: var(--space-lg);
  border-top: 1px solid var(--color-hairline-soft);
  color: var(--color-ink-caption);
  font-size: var(--text-caption);
}

.footer__a11y {
  display: flex;
  align-items: center;
  gap: var(--space-xxs);
}

@media (max-width: 768px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
    gap: var(--space-xl);
  }

  .footer__brand {
    grid-column: 1 / -1;
  }

  .footer__bottom {
    flex-direction: column;
    gap: var(--space-xs);
    text-align: center;
  }
}

@media (max-width: 480px) {
  .footer__grid {
    grid-template-columns: 1fr;
  }
}
</style>
