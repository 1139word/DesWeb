<!--
  HALAMAN: TentangView
  Fungsi : latar belakang pembuatan produk, tujuan website, dan teknologi yang dipakai.
  Alamat : /tentang (menu Tentang)
-->
<script setup>
import SectionHeading from '@/components/SectionHeading.vue'
import FeatureCard from '@/components/FeatureCard.vue'
import CheckList from '@/components/CheckList.vue'
import { icons } from '@/data/icons'

// Isi kotak "Tujuan website"
const goals = [
  'Memperkenalkan produk dan masalah yang diselesaikannya',
  'Menjelaskan fitur, manfaat, dan alur kerjanya',
  'Menunjukkan contoh hasil terjemahan',
  'Memberi pengalaman langsung lewat demo interaktif',
  'Menyediakan jalur kontak untuk pertanyaan dan saran'
]

const technologies = [
  {
    icon: icons.browser,
    title: 'Chrome Extension',
    desc: 'Tempat produk berjalan: tombol Translate dan overlay muncul langsung di halaman komik.'
  },
  {
    icon: icons.scan,
    title: 'OCR',
    desc: 'Mendeteksi dan mengenali teks di dalam gambar, untuk 12 bahasa asal.'
  },
  {
    icon: icons.translate,
    title: 'Google Gemini',
    desc: 'Model AI yang menerjemahkan teks hasil OCR ke bahasa tujuan. Pengguna memilih modelnya.'
  },
  {
    icon: icons.code,
    title: 'Vue 3 dan Tailwind CSS',
    desc: 'Dipakai untuk membangun website ini sebagai Single-Page Application.'
  }
]
</script>

<template>
  <!-- ========== BAGIAN: Latar belakang + Tujuan website ========== -->
  <section class="py-16 md:py-24">
    <div class="mx-auto grid max-w-6xl items-start gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
      <div class="flex flex-col gap-5">
        <p class="text-sm font-semibold text-primary-dark">Tentang</p>
        <h1 class="font-heading text-2xl font-bold leading-8 md:text-[40px] md:leading-[48px]">Kenapa Image Translator dibuat</h1>
        <p>
          Perkembangan kecerdasan buatan membuat penerjemahan tidak lagi terbatas pada teks yang diketik atau disalin. Bagi
          pembaca komik dan manga berbahasa asing, ini penting: teks yang ingin dipahami ada di dalam gambar dan tidak bisa
          disalin begitu saja.
        </p>
        <p>
          Image Translator adalah browser extension berbasis AI yang mengenali teks pada gambar komik dengan OCR,
          menerjemahkannya, lalu menampilkan hasilnya sebagai overlay di posisi yang sesuai. Website ini dibuat untuk
          memperkenalkan produk tersebut secara bertahap: apa itu, masalah yang diselesaikan, cara kerja, fitur, contoh, dan
          demo.
        </p>
      </div>

      <div class="flex flex-col gap-4 rounded-xl bg-surface p-8">
        <h2 class="font-heading text-lg font-bold leading-[26px] md:text-xl md:leading-7">Tujuan website</h2>
        <CheckList :items="goals" />
      </div>
    </div>
  </section>

  <!-- ========== BAGIAN: Teknologi ========== -->
  <section class="bg-surface py-16 md:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading eyebrow="Teknologi" title="Apa saja yang bekerja di baliknya" />
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <FeatureCard v-for="tech in technologies" :key="tech.title" :icon="tech.icon" :title="tech.title" :desc="tech.desc" />
      </div>
    </div>
  </section>
</template>
