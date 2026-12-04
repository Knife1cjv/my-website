import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import reveal from './directives/reveal'

// 先开启动效开关，避免首帧可见再被隐藏
document.documentElement.classList.add('anim')

createApp(App).use(router).use(reveal).mount('#app')
