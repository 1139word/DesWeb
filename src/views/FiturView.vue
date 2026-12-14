<!--
  HALAMAN: FiturView
  Fungsi : daftar fitur lengkap, model AI yang tersedia, dan paket credit.
  Alamat : /fitur (menu Fitur)
-->
<script setup>
import SectionHeading from '@/components/SectionHeading.vue'
import FeatureCard from '@/components/FeatureCard.vue'
import ModelCard from '@/components/ModelCard.vue'
import CreditPackCard from '@/components/CreditPackCard.vue'
import { icons } from '@/data/icons'
import { models, creditPacks, FREE_CREDITS } from '@/data/produk'

const features = [
  {
    icon: icons.scan,
    title: 'Pengenalan teks (OCR)',
    desc: 'Teks di dalam balon kata dikenali langsung dari gambar, termasuk balon hitam, tanpa perlu diketik ulang.'
  },
  {
    icon: icons.translate,
    title: 'Terjemahan AI Gemini',
    desc: 'Terjemahkan dengan model Gemini. Pilih model ringan untuk cepat, atau model yang lebih memahami konteks percakapan.'
  },
  {
    icon: icons.layers,
    title: 'Overlay di posisi asli',
    desc: 'Hasil terjemahan ditempel di atas balon kata. Tombol Tampilkan asli mengembalikan gambar semula.'
  },
  {
    icon: icons.cursor,
    title: 'Tombol 文A saat hover',
    desc: 'Tombol hanya muncul ketika kursor berada di atas gambar, sehingga tidak mengganggu saat membaca.'
  },
  {
    icon: icons.upload,
    title: 'Unggah gambar',
    desc: 'Punya gambar komik di komputer? Terjemahkan lewat halaman Unggah gambar di extension.'
  },
  {
    icon: icons.globe,
    title: '12 bahasa asal',
    desc: 'Jepang, Inggris, Indonesia, Korea, Mandarin (sederhana dan tradisional), Spanyol, Prancis, Jerman, Rusia, Thailand, dan Vietnam.'
  },
  {
    icon: icons.moon,
    title: 'Tema malam dan siang',
    desc: 'Popup dan halaman extension bisa memakai tema gelap untuk membaca malam hari, atau tema terang.'
  },
  {
    icon: icons.user,
    title: 'Masuk dengan Google',
    desc: 'Tidak perlu membuat kata sandi baru. Cukup masuk dengan akun Google dari popup extension.'
  },
  {
    icon: icons.clock,
    title: 'Credit tanpa masa berlaku',
    desc: 'Setiap gambar memakai 1 credit. Sisa credit tetap tersimpan dan tidak hangus.'
  }
]
</script>

<template>
  <!-- ========== BAGIAN: Daftar fitur ========== -->
  <section class="py-16 md:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading
        tag="h1"
        eyebrow="Fitur"
        title="Semua yang dibutuhkan untuk membaca komik asing"
        lead="Image Translator menggabungkan pengenalan teks, terjemahan AI, dan tampilan overlay dalam satu tombol."
      />
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <FeatureCard
          v-for="item in features"
          :key="item.title"
          tag="h2"
          :icon="item.icon"
          :title="item.title"
          :desc="item.desc"
        />
      </div>
    </div>
  </section>

  <!-- ========== BAGIAN: Model terjemahan ========== -->
  <section class="bg-surface py-16 md:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading
        eyebrow="Model terjemahan"
        title="Pilih model AI sesuai kebutuhan"
        lead="Model dipilih di popup extension. Setiap gambar yang diterjemahkan memakai 1 credit."
      />
      <div class="grid max-w-[860px] gap-6 md:grid-cols-2">
        <ModelCard v-for="model in models" :key="model.name" v-bind="model" />
      </div>
    </div>
  </section>

  <!-- ========== BAGIAN: Paket credit ========== -->
  <section class="py-16 md:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading
        eyebrow="Paket credit"
        :title="`Mulai dengan ${FREE_CREDITS} credit gratis`"
        :lead="`Akun baru langsung mendapat ${FREE_CREDITS} credit. Butuh lebih? Beli paket credit sekali bayar lewat QRIS, tanpa langganan.`"
        center
      />
      <div class="mx-auto grid max-w-[960px] gap-6 md:grid-cols-2 lg:grid-cols-3">
        <CreditPackCard v-for="pack in creditPacks" :key="pack.credits" v-bind="pack" />
      </div>
      <p class="mt-6 text-center text-xs font-medium text-muted">
        Pembelian dilakukan dari popup extension. Selama tahap pengujian, pembayaran memakai mode uji (Sandbox) dan tidak
        memotong uang sungguhan.
      </p>
    </div>
  </section>
</template>
