import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/router.js'

createApp(App)
.use(router) // vue-router를 사용한다는것을 등록하는 처리 
.mount('#app')
