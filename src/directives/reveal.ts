import type { App, Directive, DirectiveBinding } from 'vue'

let observer: IntersectionObserver | null = null

function getObserver() {
  if (!observer) {
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            observer?.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )
  }
  return observer
}

/**
 * v-reveal —— 滚动进入视口时淡入上移
 * 用法：v-reveal 或 v-reveal="120"（延迟毫秒，用于同组元素错落出现）
 */
const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted(el: HTMLElement, binding: DirectiveBinding<number | undefined>) {
    el.classList.add('reveal')
    if (binding.value) el.style.transitionDelay = `${binding.value}ms`

    // 已经在视口内的元素（首屏、带头部锚点直达）直接就位，
    // 不依赖观察器回调，避免出现「整屏空白」的极端情况
    const rect = el.getBoundingClientRect()
    const inView = rect.top < window.innerHeight * 0.95 && rect.bottom > 0
    if (inView) {
      requestAnimationFrame(() => el.classList.add('in'))
      return
    }

    getObserver().observe(el)
  },
  unmounted(el: HTMLElement) {
    observer?.unobserve(el)
  },
}

export default {
  install(app: App) {
    app.directive('reveal', vReveal)
  },
}
