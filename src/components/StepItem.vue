<!--
  KOMPONEN: StepItem
  Fungsi : satu langkah bernomor (lingkaran angka, judul, dan deskripsi).
  Dipakai: Beranda (Cara kerja) dan Pasang (Langkah pemasangan).
-->
<script setup>
defineProps({
  number: { type: Number, required: true },
  title: { type: String, required: true },
  desc: { type: String, required: true },
  boxed: { type: Boolean, default: false } // true = tampil di dalam kartu bergaris (halaman Pasang)
})
</script>

<template>
  <div class="flex flex-col gap-3" :class="{ 'rounded-xl border border-border bg-white p-6': boxed }">
    <span class="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary font-heading text-[15px] font-bold text-white">
      {{ number }}
    </span>
    <h3 class="font-heading text-lg font-bold leading-[26px] md:text-xl md:leading-7">{{ title }}</h3>
    <p class="text-muted">{{ desc }}</p>
  </div>
</template>
