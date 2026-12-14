<!--
  KOMPONEN: BaseButton
  Fungsi : tombol bergaya seragam; menjadi link ke halaman lain kalau prop "to" diisi.
  Dipakai: Beranda, Demo, Pasang, Masuk, Akun, dan ContactForm.
-->
<script setup>
import { computed } from 'vue'

const props = defineProps({
  // Jika "to" diisi, tombol menjadi link router. Jika tidak, menjadi <button> biasa.
  to: { type: String, default: '' },
  variant: { type: String, default: 'primary' }, // primary | ghost | inverse | outline
  type: { type: String, default: 'button' }
})

const variants = {
  primary: 'border-primary bg-primary text-white hover:border-primary-dark hover:bg-primary-dark',
  ghost: 'border-primary bg-white text-primary hover:bg-primary-soft',
  inverse: 'border-white bg-white text-primary-dark hover:bg-primary-soft', // di atas latar biru
  outline: 'border-white bg-transparent text-white hover:bg-white/10' // garis putih di atas latar biru
}

const classes = computed(() => [
  'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border px-5 py-3 text-sm font-semibold',
  variants[props.variant]
])
</script>

<template>
  <router-link v-if="to" :to="to" :class="classes"><slot /></router-link>
  <button v-else :type="type" :class="classes"><slot /></button>
</template>
