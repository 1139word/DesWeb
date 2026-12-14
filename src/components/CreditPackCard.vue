<!--
  KOMPONEN: CreditPackCard
  Fungsi : kartu satu paket credit (jumlah credit, harga, harga per gambar, dan keuntungan).
  Dipakai: halaman Fitur, bagian Paket credit.
-->
<script setup>
import CheckList from './CheckList.vue'

defineProps({
  credits: { type: Number, required: true },
  price: { type: String, required: true },
  per: { type: String, required: true },
  best: { type: Boolean, default: false } // paket "Paling hemat" diberi garis biru tebal
})

// Keuntungan yang sama untuk semua paket
const benefits = ['Credit tidak kedaluwarsa', 'Berlaku untuk semua model']
</script>

<template>
  <div
    class="flex flex-col gap-4 rounded-xl bg-white p-8"
    :class="best ? 'border-2 border-primary' : 'border border-border'"
  >
    <div class="flex items-center justify-between gap-2">
      <h3 class="font-heading text-lg font-bold leading-[26px] md:text-xl md:leading-7">{{ credits }} credit</h3>
      <span v-if="best" class="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary-dark">Paling hemat</span>
    </div>
    <span class="font-heading text-4xl font-extrabold leading-[44px]">{{ price }}</span>
    <p class="text-sm text-muted">{{ per }}</p>
    <CheckList :items="benefits" class="gap-4" />
  </div>
</template>
