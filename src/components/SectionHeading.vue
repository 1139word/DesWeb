<!--
  KOMPONEN: SectionHeading
  Fungsi : judul bagian yang seragam (teks kecil biru, judul besar, dan paragraf penjelas).
  Dipakai: Beranda, Fitur, Demo, Pasang, dan Tentang.
-->
<script setup>
defineProps({
  eyebrow: { type: String, default: '' }, // teks kecil biru di atas judul
  title: { type: String, required: true },
  lead: { type: String, default: '' }, // paragraf penjelas (opsional)
  center: { type: Boolean, default: false },
  tag: { type: String, default: 'h2' } // pakai 'h1' kalau ini judul utama halaman
})
</script>

<template>
  <div class="mb-10 flex flex-wrap items-end gap-6" :class="center ? 'justify-center' : 'justify-between'">
    <div class="flex max-w-[680px] flex-col gap-3" :class="{ 'items-center text-center': center }">
      <p v-if="eyebrow" class="mb-2 text-sm font-semibold text-primary-dark">{{ eyebrow }}</p>
      <component :is="tag" class="font-heading text-2xl font-bold leading-8 md:text-[32px] md:leading-10">{{ title }}</component>
      <p v-if="lead" class="text-base text-muted md:text-lg md:leading-7">{{ lead }}</p>
    </div>
    <!-- slot: tempat komponen induk menaruh link tambahan di sisi kanan, misalnya "Lihat semua fitur" -->
    <slot />
  </div>
</template>
