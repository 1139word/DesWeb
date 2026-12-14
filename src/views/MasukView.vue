<!--
  HALAMAN: MasukView
  Fungsi : simulasi masuk dengan akun Google (tanpa Google sungguhan) memakai akun demo.
  Alamat : /masuk (link Masuk di header)
-->
<script setup>
import { ref, onBeforeUnmount } from 'vue'
import logo from '@/assets/logo.png'
import AppIcon from '@/components/AppIcon.vue'
import BaseButton from '@/components/BaseButton.vue'
import BaseModal from '@/components/BaseModal.vue'
import { icons } from '@/data/icons'
import { demoAccount } from '@/data/akun'
import { FREE_CREDITS } from '@/data/produk'
import { useAuth } from '@/composables/useAuth'

const { user, login } = useAuth()

// Alur halaman: 'idle' (tombol Google) → 'choose' (modal pilih akun) → 'loading' → 'done'
const phase = ref('idle')
const failed = ref(false) // true setelah pengguna menekan Batal
let timer = null // id setTimeout, disimpan agar bisa dibatalkan

function openChooser() {
  phase.value = 'choose'
}

function cancel() {
  phase.value = 'idle'
  failed.value = true
}

function pickAccount() {
  failed.value = false
  phase.value = 'loading'
  // Simulasi menunggu jawaban Google selama 1,2 detik
  timer = setTimeout(() => {
    login(demoAccount) // status login global berubah → header ikut berubah
    phase.value = 'done'
  }, 1200)
}

// Kalau pengguna pindah halaman saat loading, batalkan timer.
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <section class="flex min-h-[640px] items-center justify-center bg-surface px-4 py-16">
    <div class="flex w-full max-w-[420px] flex-col items-center gap-[18px] rounded-xl border border-border bg-white p-8 text-center">
      <!-- ========== BAGIAN: Tampilan awal (tombol Masuk dengan Google) ========== -->
      <!-- Tetap tampil di belakang modal saat memilih akun -->
      <template v-if="phase === 'idle' || phase === 'choose'">
        <img :src="logo" alt="" width="56" height="56" class="block">
        <div class="flex flex-col gap-1.5">
          <h1 class="font-heading text-[28px] font-bold leading-9">Masuk</h1>
          <p class="text-muted">
            Masuk dengan akun Google yang sama dengan di extension untuk melihat saldo credit dan riwayat pembelian.
          </p>
        </div>

        <div v-if="failed" role="alert" class="flex w-full items-start gap-2.5 rounded-lg bg-[#fdecec] px-3.5 py-3 text-left text-sm font-medium text-[#8e1c1c]">
          <span class="mt-px shrink-0"><AppIcon :paths="icons.alert" :size="18" /></span>
          Masuk dibatalkan. Pilih akun Google untuk melanjutkan.
        </div>

        <button
          type="button"
          class="flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-lg border border-border bg-white px-5 py-3 text-[15px] font-semibold hover:border-primary hover:bg-surface"
          @click="openChooser"
        >
          <!-- Logo Google berwarna (SVG inline) -->
          <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z" /><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.7 6c4.5-4.2 6.9-10.3 6.9-17.7z" /><path fill="#FBBC05" d="M10.6 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.9-6.1z" /><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.7-6c-2.2 1.5-5 2.3-8.2 2.3-6.2 0-11.5-4.1-13.4-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z" /></svg>
          Masuk dengan Google
        </button>

        <p class="text-xs font-medium text-muted">
          Belum punya akun? Akun dibuat otomatis saat pertama kali masuk dan langsung mendapat {{ FREE_CREDITS }} credit.
          Dengan masuk, Anda menyetujui
          <router-link to="/kebijakan-privasi" class="font-semibold text-primary hover:text-primary-dark hover:underline">Kebijakan Privasi</router-link>.
        </p>
      </template>

      <!-- ========== BAGIAN: Loading ========== -->
      <div v-else-if="phase === 'loading'" class="flex flex-col items-center gap-[18px]" role="status">
        <div class="h-7 w-7 animate-spin rounded-full border-4 border-border border-t-primary"></div>
        <b>Menghubungkan ke akun Google…</b>
      </div>

      <!-- ========== BAGIAN: Berhasil masuk ========== -->
      <div v-else class="flex w-full flex-col items-center gap-[18px]" role="status">
        <div class="grid h-14 w-14 place-items-center rounded-full bg-success text-white">
          <AppIcon :paths="icons.check" :size="28" />
        </div>
        <h1 class="font-heading text-lg font-bold leading-[26px] md:text-xl md:leading-7">Berhasil masuk</h1>
        <p class="text-muted">Anda masuk sebagai {{ user?.email }}.</p>
        <BaseButton to="/" class="w-full">Lanjut ke Beranda</BaseButton>
        <router-link to="/akun" class="text-sm font-semibold text-primary hover:text-primary-dark hover:underline">Lihat akun saya</router-link>
      </div>
    </div>
  </section>

  <!-- ========== BAGIAN: Modal pilih akun ========== -->
  <!-- Menutup modal (Esc / klik latar) dianggap sama dengan Batal -->
  <BaseModal :open="phase === 'choose'" labelledby="pilih-akun-title" @close="cancel">
    <div class="flex flex-col gap-4">
      <div class="flex flex-col gap-1">
        <span class="text-xs font-medium text-muted">Simulasi jendela Google</span>
        <h2 id="pilih-akun-title" class="font-heading text-lg font-bold leading-[26px] md:text-xl md:leading-7">Pilih akun</h2>
        <p class="text-sm text-muted">untuk melanjutkan ke Image Translator</p>
      </div>
      <button
        type="button"
        class="flex w-full cursor-pointer items-center gap-3 rounded-lg border border-[#ececef] bg-white p-3 text-left hover:border-primary hover:bg-surface"
        @click="pickAccount"
      >
        <span class="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-primary-soft font-heading text-sm font-bold text-primary-dark" aria-hidden="true">
          {{ demoAccount.name.charAt(0) }}
        </span>
        <span class="flex flex-col">
          <b class="text-sm">{{ demoAccount.name }}</b>
          <span class="text-xs font-medium text-muted">{{ demoAccount.email }}</span>
        </span>
      </button>
      <BaseButton variant="ghost" class="self-end" @click="cancel">Batal</BaseButton>
    </div>
  </BaseModal>
</template>
