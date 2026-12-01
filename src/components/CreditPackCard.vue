<script setup>
import AppIcon from './AppIcon.vue'
import { icons } from '@/data/icons'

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
    <ul class="flex flex-col gap-4">
      <li v-for="item in benefits" :key="item" class="flex items-start gap-2.5">
        <span class="mt-0.5 text-primary"><AppIcon :paths="icons.check" :size="18" /></span>
        {{ item }}
      </li>
    </ul>
  </div>
</template>
