import { createApp } from 'vue'
import App from './App.vue'
import api from './api'

createApp(App)
    .use(api,{ baseUrl:'https://ddragon.leagueoflegends.com/cdn' })
    .mount('#app')
