<!--
  KOMPONEN: AccountMenu
  Fungsi : tombol akun di header yang membuka menu berisi email, saldo credit, Akun saya, dan Keluar.
  Dipakai: AppHeader, hanya saat pengguna sudah masuk.
-->
<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppIcon from './AppIcon.vue'
import { icons } from '@/data/icons'
import { useAuth } from '@/composables/useAuth'

const { user, logout } = useAuth()
const route = useRoute()
const router = useRouter()

const open = ref(false)
const root = ref(null) // elemen pembungkus, untuk mendeteksi klik di luar menu

const initial = computed(() => user.value.email.charAt(0).toUpperCase())

function toggle() {
  open.value = !open.value
}

// Pindah ke Beranda dulu, baru logout (lihat penjelasan di AkunView.vue)
async function signOut() {
  open.value = false
  await router.push('/')
  logout()
}

// Klik di mana saja di luar menu → tutup
function onDocumentClick(event) {
  if (root.value && !root.value.contains(event.target)) {
    open.value = false
  }
}

// Listener dipasang ke document saat komponen muncul, dan WAJIB dilepas saat komponen hilang.
onMounted(() => document.addEventListener('click', onDocumentClick))
onBeforeUnmount(() => document.removeEventListener('click', onDocumentClick))

// Pindah halaman → tutup
watch(
  () => route.fullPath,
  () => {
    open.value = false
  }
)
</script>

<template>
  <!-- Pembungkus sengaja TIDAK relative, supaya dropdown diposisikan terhadap wadah header
       (bisa melebar penuh di mobile). -->
  <div ref="root" @keydown.esc="open = false">
    <!-- ========== BAGIAN: Tombol akun (huruf awal + email) ========== -->
    <button
      type="button"
      class="flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border border-border bg-white py-1 pl-1 pr-2.5 text-sm font-medium hover:border-primary"
      aria-haspopup="menu"
      :aria-expanded="open"
      @click="toggle"
    >
      <span class="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-primary-soft font-heading text-sm font-bold text-primary-dark" aria-hidden="true">
        {{ initial }}
      </span>
      <span class="hidden md:inline">{{ user.email }}</span>
      <span class="sr-only md:hidden">Menu akun</span>
      <AppIcon :paths="icons.chevronDown" :size="16" />
    </button>

    <!-- ========== BAGIAN: Dropdown menu akun ========== -->
    <div
      v-if="open"
      role="menu"
      aria-label="Akun"
      class="absolute left-4 right-4 top-[60px] z-30 flex flex-col gap-3 rounded-xl border border-border bg-white p-4 shadow-[0_16px_40px_rgba(26,26,31,0.22)] md:left-auto md:right-6 md:top-[68px] md:w-[300px]"
    >
      <div class="flex items-center gap-3">
        <span class="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-primary-soft font-heading text-sm font-bold text-primary-dark" aria-hidden="true">
          {{ initial }}
        </span>
        <div class="min-w-0">
          <b class="block truncate text-sm">{{ user.email }}</b>
          <span class="text-xs font-medium text-muted">Masuk dengan Google</span>
        </div>
      </div>

      <div class="flex items-center justify-between rounded-lg bg-surface px-3 py-2.5">
        <span class="text-[13px] font-medium text-muted">Saldo credit</span>
        <b class="font-heading text-base font-bold">{{ user.credits }} credit</b>
      </div>

      <div class="flex flex-col gap-0.5 border-t border-[#ececef] pt-2">
        <router-link to="/akun" role="menuitem" class="flex min-h-10 items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium hover:bg-surface">
          <AppIcon :paths="icons.user" :size="18" />Akun saya
        </router-link>
        <button type="button" role="menuitem" class="flex min-h-10 cursor-pointer items-center gap-2.5 rounded-lg px-2.5 text-left text-sm font-medium hover:bg-surface" @click="signOut">
          <AppIcon :paths="icons.logout" :size="18" />Keluar
        </button>
      </div>
    </div>
  </div>
</template>
