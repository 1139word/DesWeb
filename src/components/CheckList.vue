<!--
  KOMPONEN: CheckList
  Fungsi : daftar poin dengan ikon centang di depan setiap baris.
  Dipakai: CreditPackCard, Pasang, Tentang, Kontak, dan Kebijakan Privasi.
-->
<script setup>
import AppIcon from './AppIcon.vue'
import { icons } from '@/data/icons'

defineProps({
  items: { type: Array, required: true } // daftar teks
})
</script>

<template>
  <!-- Jarak antarbaris bisa diatur dari luar, misalnya <CheckList class="gap-2.5" />,
       karena atribut class otomatis diteruskan ke elemen root (<ul>). -->
  <ul class="flex flex-col gap-3.5">
    <li v-for="item in items" :key="item" class="flex items-start gap-2.5">
      <span class="mt-0.5 shrink-0 text-primary"><AppIcon :paths="icons.check" :size="18" /></span>
      <span>{{ item }}</span>
    </li>
  </ul>
</template>
