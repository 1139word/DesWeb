<!--
  HALAMAN: PasangView
  Fungsi : tombol ke Chrome Web Store, kebutuhan sistem, dan langkah pemasangan extension.
  Alamat : /pasang (tombol "Pasang extension" di header)
-->
<script setup>
import AppIcon from '@/components/AppIcon.vue'
import BaseButton from '@/components/BaseButton.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import StepItem from '@/components/StepItem.vue'
import CheckList from '@/components/CheckList.vue'
import { icons } from '@/data/icons'
import { FREE_CREDITS } from '@/data/produk'

// Link halaman extension di Chrome Web Store (belum publik, hanya bisa dibuka lewat link ini).
// (Kalau dikosongkan, tombol tampil nonaktif dengan tulisan "segera tersedia".)
const CHROME_STORE_URL = 'https://chromewebstore.google.com/detail/naljooifdkdagojnmhhgflingmkaoebi'

const requirements = [
  'Google Chrome versi komputer (desktop)',
  'Akun Google untuk masuk dari popup extension',
  'Koneksi internet, karena teks diproses di server'
]

const steps = [
  { title: 'Buka Chrome Web Store', desc: 'Tekan tombol Pasang di Chrome di halaman ini untuk membuka halaman extension.' },
  { title: 'Tambahkan ke Chrome', desc: 'Pilih Tambahkan ke Chrome, lalu setujui izin yang diminta pada jendela konfirmasi.' },
  { title: 'Sematkan ikonnya', desc: 'Klik ikon puzzle di toolbar Chrome, lalu sematkan Image Translator agar mudah dibuka.' },
  {
    title: 'Masuk dengan Google',
    desc: 'Buka popup extension, masuk dengan akun Google, lalu arahkan kursor ke gambar komik untuk mulai.'
  }
]
</script>

<template>
  <section class="pb-16 pt-16 md:pb-24">
    <div class="mx-auto grid max-w-6xl items-start gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
      <!-- ========== BAGIAN: Judul + tombol Pasang di Chrome ========== -->
      <div class="flex flex-col items-start gap-5">
        <p class="text-sm font-semibold text-primary-dark">Pasang extension</p>
        <h1 class="font-heading text-2xl font-bold leading-8 md:text-[40px] md:leading-[48px]">Pasang Image Translator di Google Chrome</h1>
        <p class="text-base text-muted md:text-lg md:leading-7">
          Extension dipasang dari Chrome Web Store dan bisa langsung dipakai setelah Anda masuk dengan akun Google. Akun baru
          mendapat {{ FREE_CREDITS }} credit gratis.
        </p>

        <!-- Link luar memakai <a href> biasa (bukan router-link), dibuka di tab baru -->
        <a
          v-if="CHROME_STORE_URL"
          :href="CHROME_STORE_URL"
          target="_blank"
          rel="noopener"
          class="inline-flex min-h-[52px] items-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-base font-semibold text-white hover:bg-primary-dark"
        >
          <AppIcon :paths="icons.download" :size="20" />Pasang di Chrome
        </a>
        <button
          v-else
          type="button"
          disabled
          class="inline-flex min-h-[52px] cursor-not-allowed items-center gap-2 rounded-lg border border-border bg-border px-6 py-3.5 text-base font-semibold text-muted"
        >
          <AppIcon :paths="icons.download" :size="20" />Pasang di Chrome
        </button>
        <p class="text-xs font-medium text-muted">
          Link Chrome Web Store: {{ CHROME_STORE_URL ? 'sudah tersedia' : 'segera tersedia (sedang ditinjau)' }}
        </p>
      </div>

      <!-- ========== BAGIAN: Yang dibutuhkan ========== -->
      <div class="flex flex-col gap-4 rounded-xl bg-surface p-8">
        <h2 class="font-heading text-lg font-bold leading-[26px] md:text-xl md:leading-7">Yang dibutuhkan</h2>
        <CheckList :items="requirements" />
        <p class="text-xs font-medium text-muted">
          Dengan memasang extension, Anda menyetujui
          <router-link to="/kebijakan-privasi" class="font-semibold text-primary hover:text-primary-dark hover:underline">Kebijakan Privasi</router-link>.
        </p>
      </div>
    </div>
  </section>

  <!-- ========== BAGIAN: Langkah pemasangan ========== -->
  <section class="bg-surface py-16 md:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading eyebrow="Langkah pemasangan" title="Empat langkah, sekitar satu menit" />
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StepItem v-for="(step, index) in steps" :key="step.title" boxed :number="index + 1" :title="step.title" :desc="step.desc" />
      </div>
      <div class="mt-10 flex justify-center">
        <BaseButton to="/demo" variant="ghost">Belum yakin? Coba demo dulu</BaseButton>
      </div>
    </div>
  </section>
</template>
