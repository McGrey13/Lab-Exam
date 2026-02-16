import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// global design tokens and utilities
import './assets/main.css'

createApp(App).use(router).mount('#app')
