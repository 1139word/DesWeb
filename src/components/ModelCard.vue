<!--
  KOMPONEN: ModelCard
  Fungsi : kartu satu model AI terjemahan (penyedia, biaya credit, nama, dan deskripsi).
  Dipakai: halaman Fitur, bagian Model terjemahan.
-->
<script setup>
defineProps({
  name: { type: String, required: true },
  provider: { type: String, required: true },
  cost: { type: String, required: true },
  desc: { type: String, required: true }
})
</script>

<template>
  <div class="flex flex-col gap-3 rounded-xl border border-border bg-white p-6">
    <!-- flex-wrap: kalau kartu sempit, teks biaya turun ke baris berikutnya secara utuh -->
    <div class="flex flex-wrap items-center justify-between gap-2">
      <span class="whitespace-nowrap rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary-dark">{{ provider }}</span>
      <b class="whitespace-nowrap text-sm font-semibold text-primary-dark">{{ cost }}</b>
    </div>
    <h3 class="font-heading text-lg font-bold leading-[26px] md:text-xl md:leading-7">{{ name }}</h3>
    <p class="text-muted">{{ desc }}</p>
  </div>
</template>
