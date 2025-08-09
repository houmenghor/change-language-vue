import '../node_modules/bootstrap/dist/css/bootstrap.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle'
import '@/assets/css/main.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createI18n } from 'vue-i18n'
import {en} from '@/lang/eng.js'
import {kh} from '@/lang/kh.js'


import App from './App.vue'
import router from './router'

const app = createApp(App)
const i18n = createI18n({
    locale: localStorage.getItem('lang') ? localStorage.getItem('lang') : 'en', //if lang is null set default to en
    fallbackLocale: 'en',
    messages: {
        en: en,
        kh: kh
    }
})
app.use(createPinia())
app.use(router)
app.use(i18n)
app.mount('#app')
