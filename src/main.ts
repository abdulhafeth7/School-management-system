import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import { themeService } from '@/core/theme'

import '@/shared/styles/main.scss'

const app = createApp(App)

themeService.initialize()

app.use(createPinia())
app.use(router)

app.mount('#app')
