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

const routes = [
  { path: '/', name: 'beranda', component: BerandaView },
  { path: '/fitur', name: 'fitur', component: FiturView },
  { path: '/demo', name: 'demo', component: DemoView },
  { path: '/tentang', name: 'tentang', component: TentangView },
  { path: '/kontak', name: 'kontak', component: KontakView },
  { path: '/pasang', name: 'pasang', component: PasangView },
  { path: '/masuk', name: 'masuk', component: MasukView },
  { path: '/akun', name: 'akun', component: AkunView },
  { path: '/kebijakan-privasi', name: 'kebijakan-privasi', component: KebijakanPrivasiView },
  // Rute "tangkap semua": harus paling akhir. Alamat apa pun yang tidak cocok di atas masuk ke sini.
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
  // Saat pindah halaman, gulir kembali ke atas.
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
