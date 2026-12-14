<!--
  HALAMAN: DemoView
  Fungsi : halaman demo interaktif; pengunjung mencoba alur Translate tanpa memasang extension.
  Alamat : /demo (menu Demo)
-->
<script setup>
import SectionHeading from '@/components/SectionHeading.vue'
import DemoTranslate from '@/components/DemoTranslate.vue'
import KomikCredit from '@/components/KomikCredit.vue'
import BaseButton from '@/components/BaseButton.vue'

// Langkah di kolom "Cara mencoba"
const steps = [
  { title: 'Arahkan kursor ke gambar', desc: 'Tombol 文A muncul di pojok kiri atas gambar.' },
  { title: 'Tekan tombol 文A', desc: 'Penerjemahan dimulai hanya setelah tombol dipilih.' },
  {
    title: 'Tunggu sebentar',
    desc: 'Di extension asli, teks dibaca dengan OCR lalu diterjemahkan AI. Di demo ini prosesnya disimulasikan.'
  },
  { title: 'Lihat hasilnya', desc: 'Terjemahan tampil di balon kata. Tekan "Tampilkan asli" untuk membandingkan.' }
]
</script>

<template>
  <section class="pb-16 pt-14 md:pb-24">
    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading
        tag="h1"
        eyebrow="Demo interaktif"
        title="Coba alurnya seperti di extension"
        lead="Arahkan kursor ke gambar, lalu tekan tombol Translate yang muncul. Demo ini adalah simulasi: hasil terjemahan sudah disiapkan, jadi tidak ada OCR atau AI yang dijalankan di website."
      />

      <div class="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <!-- ========== BAGIAN: Demo interaktif (gambar komik) ========== -->
        <div class="flex flex-col items-center gap-4">
          <DemoTranslate />
          <div class="max-w-[440px]"><KomikCredit /></div>
        </div>

        <!-- ========== BAGIAN: Cara mencoba + tombol ========== -->
        <div class="flex flex-col gap-6">
          <div class="flex flex-col gap-1.5">
            <h2 class="mb-1.5 font-heading text-lg font-bold leading-[26px] md:text-xl md:leading-7">Cara mencoba</h2>
            <ol class="flex flex-col gap-1.5">
              <li
                v-for="(step, index) in steps"
                :key="step.title"
                class="flex items-start gap-3.5 p-3.5"
              >
                <span class="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-full bg-primary font-heading text-sm font-bold text-white">
                  {{ index + 1 }}
                </span>
                <div>
                  <b class="font-semibold">{{ step.title }}</b>
                  <p class="text-sm text-muted">{{ step.desc }}</p>
                </div>
              </li>
            </ol>
          </div>
          <div class="flex flex-wrap gap-3">
            <BaseButton to="/pasang">Pasang extension</BaseButton>
            <BaseButton to="/fitur" variant="ghost">Lihat fitur lengkap</BaseButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
