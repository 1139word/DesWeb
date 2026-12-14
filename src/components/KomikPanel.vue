<!--
  KOMPONEN: KomikPanel
  Fungsi : menampilkan gambar komik versi asli atau versi terjemahan.
  Dipakai: Beranda (Hero dan Sebelum dan sesudah) dan DemoTranslate.
-->
<script setup>
import { computed } from 'vue'
import { komik } from '@/data/komik'

const props = defineProps({
  translated: { type: Boolean, default: false } // false = versi Inggris, true = versi Indonesia
})

const src = computed(() => (props.translated ? komik.terjemahan : komik.asli))
const alt = computed(() => (props.translated ? komik.altTerjemahan : komik.altAsli))
</script>

<template>
  <!-- aspect-[570/852] menjaga rasio gambar sejak awal, jadi tata letak tidak "melompat" saat gambar dimuat -->
  <div class="flex aspect-[570/852] w-full items-center justify-center overflow-hidden bg-white">
    <img :src="src" :alt="alt" width="570" height="852" class="block h-full w-full object-contain">
  </div>
</template>
