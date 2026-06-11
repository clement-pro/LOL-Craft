import { createApp } from 'vue'
import { createVuetify } from 'vuetify'
import App from './App.vue'
import api from './api'
import 'vuetify/styles'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const vuetify = createVuetify({
    components,
    directives,
})

createApp(App)
    .use(api,{ baseUrl:'https://ddragon.leagueoflegends.com/cdn' })
    .use(vuetify)
    .mount('#app')
