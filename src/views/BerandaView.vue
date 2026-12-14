<!--
  HALAMAN: BerandaView
  Fungsi : halaman utama yang memperkenalkan extension, dari masalah sampai ajakan memasang.
  Alamat : / (menu Beranda)
-->
<script setup>
import AppIcon from '@/components/AppIcon.vue'
import BaseButton from '@/components/BaseButton.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import FeatureCard from '@/components/FeatureCard.vue'
import StepItem from '@/components/StepItem.vue'
import KomikPanel from '@/components/KomikPanel.vue'
import KomikCredit from '@/components/KomikCredit.vue'
import { icons } from '@/data/icons'

// Semua isi yang berulang disimpan sebagai array, lalu ditampilkan dengan v-for di template.
const problems = [
  {
    icon: icons.copy,
    title: 'Teksnya tidak bisa disalin',
    desc: 'Balon kata menyatu dengan gambar, jadi kalimatnya tidak bisa diblok lalu ditempel ke penerjemah.'
  },
  {
    icon: icons.swap,
    title: 'Bolak-balik ke aplikasi lain',
    desc: 'Memotret layar, membuka Google Images atau aplikasi penerjemah, lalu kembali ke komik memutus keasyikan membaca.'
  },
  {
    icon: icons.unlink,
    title: 'Hasilnya terpisah dari gambar',
    desc: 'Terjemahan muncul di tempat lain, sehingga pembaca harus mencocokkan sendiri kalimat dengan balonnya.'
  }
]

// Empat langkah di bagian Cara kerja
const steps = [
  { title: 'Arahkan kursor', desc: 'Tombol Translate muncul di pojok gambar komik yang sedang Anda baca.' },
  {
    title: 'Tekan Translate',
    desc: 'Penerjemahan baru dimulai setelah Anda memilih tombolnya, jadi tidak ada gambar yang diproses tanpa izin.'
  },
  {
    title: 'Teks dibaca dan diterjemahkan',
    desc: 'OCR mengenali teks di balon kata, lalu model AI Gemini pilihan Anda menerjemahkannya sesuai konteks.'
  },
  {
    title: 'Hasil menempel di balon',
    desc: 'Terjemahan tampil di atas balon kata aslinya, jadi Anda tetap membaca alur komik seperti biasa.'
  }
]

const features = [
  {
    icon: icons.scan,
    title: 'Pengenalan teks (OCR)',
    desc: 'Teks di dalam balon kata dikenali otomatis dari gambar, tanpa perlu diketik ulang.'
  },
  {
    icon: icons.translate,
    title: 'Terjemahan AI Gemini',
    desc: 'Model Gemini menerjemahkan kalimat sesuai konteks percakapan, bukan kata per kata.'
  },
  {
    icon: icons.layers,
    title: 'Overlay di posisi asli',
    desc: 'Hasil terjemahan ditempel tepat di atas balon kata, bisa dibandingkan dengan teks aslinya.'
  }
]

// Tiga langkah singkat di kotak biru bagian Ajakan memasang
const installSteps = [
  { title: 'Tambahkan ke Chrome', desc: 'Buka halaman extension di Chrome Web Store, lalu pilih Tambahkan ke Chrome.' },
  { title: 'Sematkan dan masuk', desc: 'Sematkan ikon extension di toolbar, lalu masuk dengan akun Google dari popup.' },
  { title: 'Buka komik dan tekan Translate', desc: 'Arahkan kursor ke gambar komik, tombol Translate akan muncul.' }
]
</script>

<template>
  <!-- ========== BAGIAN: Hero (judul utama + gambar komik) ========== -->
  <!-- Dua kolom di desktop (lg), bertumpuk di tablet/mobile -->
  <section class="pb-16 pt-12 md:pb-24 md:pt-[72px]">
    <div class="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
      <div class="flex flex-col items-start gap-6">
        <span class="inline-flex rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary-dark">
          Browser extension untuk Google Chrome
        </span>
        <h1 class="font-heading text-[32px] font-extrabold leading-10 tracking-[-0.5px] md:text-5xl md:leading-[56px]">
          Baca komik berbahasa asing langsung di browser
        </h1>
        <p class="text-base text-muted md:text-lg md:leading-7">
          Arahkan kursor ke gambar komik, tekan Translate, dan terjemahan bahasa Indonesia langsung muncul di atas balon
          kata aslinya. Tanpa memotret layar, tanpa pindah aplikasi.
        </p>
        <div class="flex w-full flex-col gap-3 md:w-auto md:flex-row md:flex-wrap">
          <BaseButton to="/pasang"><AppIcon :paths="icons.download" :size="18" />Pasang di Chrome</BaseButton>
          <BaseButton to="/demo" variant="ghost">Coba demo dulu</BaseButton>
        </div>
        <p class="text-xs font-medium text-muted">10 credit gratis untuk akun baru · Untuk Google Chrome di komputer</p>
      </div>

      <div class="relative w-full max-w-[420px] justify-self-center">
        <div class="relative overflow-hidden rounded-xl border border-border bg-white shadow-[0_16px_40px_rgba(26,26,31,0.12)]">
          <KomikPanel />
          <!-- Tiruan tombol 文A (hanya hiasan; versi yang bisa diklik ada di halaman Demo) -->
          <span
            class="absolute left-2.5 top-2.5 z-[3] grid h-10 w-10 place-items-center rounded-full bg-fab font-jp text-[13px] font-bold text-white shadow-[0_4px_12px_rgba(10,60,110,0.35)]"
            aria-hidden="true"
          >文A</span>
        </div>
        <!-- Ikon kursor yang "menunjuk" tombol 文A -->
        <svg class="absolute left-[38px] top-10 z-[4]" width="30" height="30" viewBox="0 0 24 24" fill="#ffffff" stroke="#1a1a1f" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><path d="M5 3l14 7-6 2-2 6z" /></svg>
        <p class="mt-3 text-center text-xs font-medium text-muted">Tombol Translate muncul saat kursor berada di atas gambar.</p>
        <div class="mt-2"><KomikCredit /></div>
      </div>
    </div>
  </section>

  <!-- ========== BAGIAN: Masalah yang diselesaikan ========== -->
  <section class="bg-surface py-16 md:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading
        eyebrow="Masalah yang diselesaikan"
        title="Menerjemahkan komik di gambar itu merepotkan"
        lead="Teks di komik dan manga adalah bagian dari gambar, bukan teks biasa. Inilah yang biasanya dialami pembaca."
      />
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <FeatureCard v-for="item in problems" :key="item.title" :icon="item.icon" :title="item.title" :desc="item.desc" />
      </div>
    </div>
  </section>

  <!-- ========== BAGIAN: Cara kerja ========== -->
  <section class="py-16 md:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading eyebrow="Cara kerja" title="Empat langkah, semuanya di halaman yang sama" center />
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <!-- index dimulai dari 0, jadi nomor langkah = index + 1 -->
        <StepItem v-for="(step, index) in steps" :key="step.title" :number="index + 1" :title="step.title" :desc="step.desc" />
      </div>
    </div>
  </section>

  <!-- ========== BAGIAN: Fitur unggulan ========== -->
  <section class="bg-surface py-16 md:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading eyebrow="Fitur unggulan" title="Dibuat khusus untuk membaca komik">
        <router-link to="/fitur" class="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark hover:underline">
          Lihat semua fitur <AppIcon :paths="icons.arrowRight" :size="16" />
        </router-link>
      </SectionHeading>
      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <FeatureCard v-for="item in features" :key="item.title" :icon="item.icon" :title="item.title" :desc="item.desc" hover />
      </div>
    </div>
  </section>

  <!-- ========== BAGIAN: Sebelum dan sesudah ========== -->
  <section class="py-16 md:py-24">
    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading eyebrow="Contoh hasil" title="Sebelum dan sesudah diterjemahkan">
        <router-link to="/demo" class="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark hover:underline">
          Coba sendiri di demo <AppIcon :paths="icons.arrowRight" :size="16" />
        </router-link>
      </SectionHeading>
      <div class="mx-auto grid max-w-[760px] gap-6 md:grid-cols-2">
        <div class="flex flex-col gap-3">
          <div class="overflow-hidden rounded-xl border border-border"><KomikPanel /></div>
          <div class="flex items-center justify-between">
            <b class="text-sm font-medium">Asli</b>
            <span class="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary-dark">Bahasa Inggris</span>
          </div>
        </div>
        <div class="flex flex-col gap-3">
          <div class="overflow-hidden rounded-xl border border-primary"><KomikPanel translated /></div>
          <div class="flex items-center justify-between">
            <b class="text-sm font-medium">Terjemahan</b>
            <span class="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary-dark">Bahasa Indonesia</span>
          </div>
        </div>
      </div>
      <div class="mt-4"><KomikCredit /></div>
    </div>
  </section>

  <!-- ========== BAGIAN: Ajakan memasang (CTA) ========== -->
  <section class="pb-16 md:pb-24">
    <div class="mx-auto max-w-6xl px-6">
      <div class="flex flex-wrap items-stretch gap-10 rounded-xl bg-primary px-6 py-8 text-white md:p-14">
        <div class="flex flex-[1_1_420px] flex-col items-start gap-4">
          <span class="inline-flex rounded-full bg-white px-2.5 py-1 text-xs font-medium text-primary-dark">
            Tersedia di Chrome Web Store
          </span>
          <h2 class="font-heading text-2xl font-bold leading-8 md:text-[32px] md:leading-10">Pasang dan mulai menerjemahkan</h2>
          <p class="text-primary-soft">
            Tambahkan extension ke Google Chrome, masuk dengan akun Google di popup, lalu buka komik favorit Anda.
          </p>
          <div class="mt-2 flex w-full flex-col gap-3 md:w-auto md:flex-row md:flex-wrap">
            <BaseButton to="/pasang" variant="inverse"><AppIcon :paths="icons.download" :size="18" />Pasang di Chrome</BaseButton>
            <BaseButton to="/pasang" variant="outline">Panduan pemasangan</BaseButton>
          </div>
        </div>
        <ol class="flex flex-[1_1_360px] flex-col gap-3.5 rounded-xl bg-primary-dark p-7">
          <li v-for="(step, index) in installSteps" :key="step.title" class="flex items-start gap-3.5">
            <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white font-heading text-[15px] font-bold text-primary-dark">
              {{ index + 1 }}
            </span>
            <div>
              <b>{{ step.title }}</b>
              <p class="text-sm text-primary-soft">{{ step.desc }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
