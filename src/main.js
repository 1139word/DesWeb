/*
  FILE   : main.js
  Fungsi : titik awal website; membuat aplikasi Vue, memasang router dan CSS, lalu menampilkannya.
  Dipakai: dijalankan pertama kali oleh Vue CLI, ditempel ke <div id="app"> di public/index.html.
*/
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './main.css' // Tailwind + warna dan font dari rancangan

createApp(App).use(router).mount('#app')