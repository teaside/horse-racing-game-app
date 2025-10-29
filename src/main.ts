import { createApp } from 'vue'
import App from './App.vue'
import store from './store'
// import router from './router'

// Import global styles
import './styles/variables.css'
import './styles/utilities.css'

const app = createApp(App)

app.use(store)
// app.use(router)

app.mount('#app')
