<script setup>
import AppIcon from './AppIcon.vue'

defineProps({
  icon: { type: Array, required: true },
  title: { type: String, required: true },
  desc: { type: String, required: true },
  hover: { type: Boolean, default: false } // bayangan saat kursor di atas kartu
})
</script>

<template>
  <div
    class="flex flex-col gap-3 rounded-xl border border-border bg-white p-6"
    :class="{ 'transition-shadow hover:shadow-[0_8px_24px_rgba(26,26,31,0.10)]': hover }"
  >
    <div class="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
      <AppIcon :paths="icon" />
    </div>
    <h3 class="font-heading text-lg font-bold leading-[26px] md:text-xl md:leading-7">{{ title }}</h3>
    <p class="text-muted">{{ desc }}</p>
  </div>
</template>
