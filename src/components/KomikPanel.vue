<script setup>
import { computed } from 'vue'

const props = defineProps({
  translated: { type: Boolean, default: false } // false = versi Inggris, true = versi Indonesia
})

// Gambar ada di public/komik/ (tidak ikut di-push ke GitHub karena berhak cipta).
// File di folder public tidak diproses webpack, jadi dirujuk lewat BASE_URL.
const base = process.env.BASE_URL + 'komik/'

const src = computed(() =>
  props.translated ? base + 'komik-terjemahan-crop.png' : base + 'komik-asli-crop.png'
)
const alt = computed(() =>
  props.translated
    ? 'Halaman manga Enigmatica episode 2 setelah diterjemahkan ke bahasa Indonesia'
    : 'Halaman manga Enigmatica episode 2 dengan teks bahasa Inggris asli'
)
</script>

<template>
  <!-- aspect-[570/852] menjaga rasio gambar sejak awal, jadi tata letak tidak "melompat" saat gambar dimuat -->
  <div class="flex aspect-[570/852] w-full items-center justify-center overflow-hidden bg-white">
    <img :src="src" :alt="alt" width="570" height="852" class="block h-full w-full object-contain">
  </div>
</template>
