<!--
  KOMPONEN: AppHeader
  Fungsi : kepala website berisi logo, menu, link Masuk atau menu akun, tombol Pasang, dan menu mobile.
  Dipakai: App.vue, tampil di paling atas semua halaman.
-->
<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import logo from '@/assets/logo.png'
import AccountMenu from './AccountMenu.vue'
import { useAuth } from '@/composables/useAuth'

// Status login global: header otomatis berganti antara link "Masuk" dan menu akun.
const { isLoggedIn, logout } = useAuth()
const router = useRouter()

// Pindah ke Beranda dulu, baru logout (lihat penjelasan di AkunView.vue)
async function signOut() {
  await router.push('/')
  logout()
}

// Daftar menu disimpan sebagai array agar bisa ditampilkan dengan v-for.
const links = [
  { to: '/', label: 'Beranda' },
  { to: '/fitur', label: 'Fitur' },
  { to: '/demo', label: 'Demo' },
  { to: '/tentang', label: 'Tentang' },
  { to: '/kontak', label: 'Kontak' }
]

// Menu hamburger tertutup di awal.
const menuOpen = ref(false)

// useRoute() memberi info rute yang sedang aktif (misalnya route.path === '/demo').
const route = useRoute()

// Setelah pindah halaman, menu mobile otomatis ditutup.
watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  }
)

// Dipakai untuk menandai link halaman yang sedang dibuka
function isActive(path) {
  return route.path === path
}
</script>

<template>
  <header class="relative z-10 border-b border-border bg-white">
    <!-- ========== BAGIAN: Baris header (logo, menu desktop, tombol) ========== -->
    <!-- relative: jadi titik acuan posisi dropdown AccountMenu -->
    <div class="relative mx-auto flex h-16 max-w-6xl items-center gap-3 px-6 md:h-[72px] md:gap-7">
      <!-- Logo + nama produk. mr-auto mendorong elemen lain ke kanan. -->
      <router-link to="/" class="mr-auto flex items-center gap-2.5 font-heading text-[15px] font-extrabold md:text-[17px]">
        <img :src="logo" alt="" width="34" height="34" class="block shrink-0">
        Image Translator
      </router-link>

      <!-- Menu desktop: disembunyikan di mobile (hidden), tampil mulai md (≥768px) -->
      <nav class="hidden items-center gap-6 md:flex" aria-label="Menu utama">
        <router-link
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="border-b-2 py-1.5 text-sm"
          :class="isActive(link.to)
            ? 'border-primary font-semibold text-primary-dark'
            : 'border-transparent font-medium hover:text-primary-dark'"
        >
          {{ link.label }}
        </router-link>
      </nav>

      <div class="flex items-center gap-3">
        <AccountMenu v-if="isLoggedIn" />
        <router-link v-else to="/masuk" class="hidden rounded-lg px-3 py-2.5 text-sm font-semibold text-primary-dark hover:bg-primary-soft md:inline-block">
          Masuk
        </router-link>

        <router-link to="/pasang" class="hidden min-h-11 items-center gap-2 rounded-lg border border-primary bg-primary px-5 py-3 text-sm font-semibold text-white hover:border-primary-dark hover:bg-primary-dark md:inline-flex">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
          Pasang extension
        </router-link>

        <!-- Tombol hamburger: hanya tampil di mobile (md:hidden) -->
        <button
          type="button"
          class="grid h-11 w-11 cursor-pointer place-items-center rounded-lg border border-border bg-white md:hidden"
          :aria-label="menuOpen ? 'Tutup menu' : 'Buka menu'"
          :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen"
        >
          <svg v-if="!menuOpen" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
          <svg v-else width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
    </div>

    <!-- ========== BAGIAN: Menu mobile ========== -->
    <!-- Menu mobile: dirender hanya saat menuOpen bernilai true -->
    <nav
      v-if="menuOpen"
      class="flex flex-col gap-1 border-t border-border bg-white px-4 pb-5 pt-2 shadow-[0_16px_40px_rgba(26,26,31,0.22)] md:hidden"
      aria-label="Menu mobile"
    >
      <router-link
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="flex min-h-12 items-center rounded-lg px-3 text-base"
        :class="isActive(link.to) ? 'bg-primary-soft font-semibold text-primary-dark' : 'font-medium'"
      >
        {{ link.label }}
      </router-link>
      <template v-if="isLoggedIn">
        <router-link to="/akun" class="flex min-h-12 items-center rounded-lg px-3 text-base" :class="isActive('/akun') ? 'bg-primary-soft font-semibold text-primary-dark' : 'font-medium'">Akun saya</router-link>
        <button type="button" class="flex min-h-12 cursor-pointer items-center rounded-lg px-3 text-left text-base font-medium" @click="signOut">Keluar</button>
      </template>
      <router-link v-else to="/masuk" class="flex min-h-12 items-center rounded-lg px-3 text-base font-medium">Masuk</router-link>
      <router-link to="/pasang" class="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-dark">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
        Pasang extension
      </router-link>
    </nav>
  </header>
</template>
