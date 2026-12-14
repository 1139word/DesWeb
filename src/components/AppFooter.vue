<!--
  KOMPONEN: AppFooter
  Fungsi : kaki website berisi logo, deskripsi singkat, kolom link, dan hak cipta.
  Dipakai: App.vue, tampil di paling bawah semua halaman.
-->
<script setup>
import logo from '@/assets/logo.png'

// Kolom link footer sebagai data: tiap kolom punya judul dan daftar link.
const columns = [
  {
    title: 'Produk',
    links: [
      { to: '/fitur', label: 'Fitur' },
      { to: '/demo', label: 'Demo' },
      { to: '/pasang', label: 'Pasang extension' }
    ]
  },
  {
    title: 'Informasi',
    links: [
      { to: '/tentang', label: 'Tentang' },
      { to: '/kontak', label: 'Kontak' },
      { to: '/kebijakan-privasi', label: 'Kebijakan Privasi' }
    ]
  }
]

// Tahun dihitung otomatis agar tidak perlu diganti manual.
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-ink pb-8 pt-14 text-white">
    <div class="mx-auto max-w-6xl px-6">
      <div class="flex flex-wrap justify-between gap-10">
        <!-- ========== BAGIAN: Logo dan deskripsi produk ========== -->
        <div class="flex max-w-[360px] flex-col gap-3">
          <div class="flex items-center gap-2.5 font-heading text-[17px] font-extrabold">
            <img :src="logo" alt="" width="34" height="34" class="block shrink-0">
            Image Translator
          </div>
          <p class="text-sm leading-[22px] text-border">
            Browser extension untuk menerjemahkan teks pada gambar komik dan manga langsung di Google Chrome.
          </p>
        </div>

        <!-- ========== BAGIAN: Kolom link (Produk dan Informasi) ========== -->
        <div class="flex flex-wrap gap-14">
          <div v-for="col in columns" :key="col.title" class="flex min-w-[140px] flex-col gap-3">
            <p class="mb-1 font-heading text-sm font-bold">{{ col.title }}</p>
            <router-link
              v-for="link in col.links"
              :key="link.to"
              :to="link.to"
              class="text-sm text-border hover:text-white hover:underline"
            >
              {{ link.label }}
            </router-link>
          </div>
        </div>
      </div>

      <!-- ========== BAGIAN: Hak cipta ========== -->
      <div class="mt-10 flex flex-wrap justify-between gap-4 border-t border-[#3a3a42] pt-6 text-[13px] text-[#b8bcc6]">
        <span>© {{ year }} Image Translator</span>
        <span>Website proyek mata kuliah Desain Web</span>
      </div>
    </div>
  </footer>
</template>
