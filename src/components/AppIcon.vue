<!--
  KOMPONEN: AppIcon
  Fungsi : menggambar satu ikon garis (SVG) dari daftar path di src/data/icons.js.
  Dipakai: banyak komponen dan halaman (kartu fitur, daftar centang, menu akun, form, dll.).
-->
<script setup>
defineProps({
  paths: { type: Array, required: true }, // isi dari src/data/icons.js
  size: { type: Number, default: 22 }
})
</script>

<template>
  <!-- stroke="currentColor": warna ikon mengikuti warna teks induknya (text-primary, text-white, dll.) -->
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path v-for="d in paths" :key="d" :d="d" />
  </svg>
</template>
