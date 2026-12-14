/*
  FILE   : router/index.js
  Fungsi : daftar alamat halaman (rute) dan penjaga halaman Akun.
  Dipakai: main.js (app.use(router)), lalu <router-view> di App.vue menampilkan halamannya.
*/
import { createRouter, createWebHistory } from 'vue-router'
import BerandaView from '../views/BerandaView.vue'
import FiturView from '../views/FiturView.vue'
import DemoView from '../views/DemoView.vue'
import TentangView from '../views/TentangView.vue'
import KontakView from '../views/KontakView.vue'
import PasangView from '../views/PasangView.vue'
import MasukView from '../views/MasukView.vue'
import AkunView from '../views/AkunView.vue'
import KebijakanPrivasiView from '../views/KebijakanPrivasiView.vue'
import NotFoundView from '../views/NotFoundView.vue'
import { useAuth } from '../composables/useAuth'

const routes = [
  { path: '/', name: 'beranda', component: BerandaView },
  { path: '/fitur', name: 'fitur', component: FiturView },
  { path: '/demo', name: 'demo', component: DemoView },
  { path: '/tentang', name: 'tentang', component: TentangView },
  { path: '/kontak', name: 'kontak', component: KontakView },
  { path: '/pasang', name: 'pasang', component: PasangView },
  { path: '/masuk', name: 'masuk', component: MasukView },
  // meta.requiresAuth: tanda bahwa halaman ini hanya untuk pengguna yang sudah masuk
  { path: '/akun', name: 'akun', component: AkunView, meta: { requiresAuth: true } },
  { path: '/kebijakan-privasi', name: 'kebijakan-privasi', component: KebijakanPrivasiView },
  // Rute "tangkap semua": harus paling akhir. Alamat apa pun yang tidak cocok di atas masuk ke sini.
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL), // alamat rapi tanpa tanda # (misalnya /fitur)
  routes,
  // Saat pindah halaman, gulir kembali ke atas.
  scrollBehavior() {
    return { top: 0 }
  }
})

// Navigation guard: dijalankan SEBELUM setiap perpindahan halaman.
router.beforeEach((to) => {
  const { isLoggedIn } = useAuth()
  // Belum masuk tetapi membuka /akun → arahkan ke /masuk
  if (to.meta.requiresAuth && !isLoggedIn.value) {
    return { name: 'masuk' }
  }
  // Sudah masuk tetapi membuka /masuk → langsung ke /akun
  if (to.name === 'masuk' && isLoggedIn.value) {
    return { name: 'akun' }
  }
})

export default router
