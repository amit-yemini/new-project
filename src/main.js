import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import './style.css' // We will clear or use this next

const app = createApp(App)

app.use(router)

app.mount('#app')
