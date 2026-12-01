<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import KomikPanel from './KomikPanel.vue'
import { komik } from '@/data/komik'

// defineEmits: komponen ini bisa "mengabari" induknya. Di sini dipakai untuk
// memberi tahu langkah ke berapa yang sedang berlangsung (1 sampai 4).
const emit = defineEmits(['step'])

// ---- State (ref) ----
const hovering = ref(false) // kursor sedang di atas gambar?
const phase = ref('idle') // 'idle' | 'loading' | 'done'
const showOriginal = ref(false) // saat done: sedang menampilkan versi asli?
let timer = null // id setTimeout, disimpan agar bisa dibatalkan

// ---- Nilai turunan (computed) ----
// Tombol 文A hanya muncul saat kursor di atas gambar DAN belum diterjemahkan.
const showButton = computed(() => hovering.value && phase.value === 'idle')
const showTranslated = computed(() => phase.value === 'done' && !showOriginal.value)
const toggleLabel = computed(() => (showOriginal.value ? 'Tampilkan terjemahan' : 'Tampilkan asli'))
const currentStep = computed(() => {
  if (phase.value === 'done') return 4
  if (phase.value === 'loading') return 3
  return hovering.value ? 2 : 1
})

// Setiap currentStep berubah, kirim ke induk. immediate: kirim juga saat pertama dimuat.
watch(currentStep, (step) => emit('step', step), { immediate: true })

// ---- Event handler ----
function onEnter() {
  hovering.value = true
}
function onLeave() {
  hovering.value = false
}
// Untuk pengguna keyboard: fokus keluar dari area gambar = sama seperti mouseleave.
// Kecuali fokus pindah ke elemen di dalamnya, atau kursor masih di atas gambar.
function onFocusOut(event) {
  const area = event.currentTarget
  if (!area.contains(event.relatedTarget) && !area.matches(':hover')) {
    hovering.value = false
  }
}

function translate() {
  phase.value = 'loading'
  // Simulasi proses OCR + AI selama 1,5 detik
  timer = setTimeout(() => {
    phase.value = 'done'
    showOriginal.value = false
  }, 1500)
}
function toggleOriginal() {
  showOriginal.value = !showOriginal.value
}
function reset() {
  clearTimeout(timer)
  phase.value = 'idle'
  showOriginal.value = false
}

// ---- Lifecycle ----
// Muat gambar terjemahan lebih awal agar tidak berkedip saat ditukar.
onMounted(() => {
  const img = new Image()
  img.src = komik.terjemahan
})
// Kalau pengguna pindah halaman saat loading, batalkan timer agar tidak bocor.
onBeforeUnmount(() => clearTimeout(timer))
</script>

<template>
  <div
    tabindex="0"
    aria-label="Gambar komik demo. Arahkan kursor atau fokus untuk memunculkan tombol Translate."
    class="relative w-full max-w-[440px] overflow-hidden rounded-xl border border-border bg-surface"
    @mouseenter="onEnter"
    @mouseleave="onLeave"
    @focusin="onEnter"
    @focusout="onFocusOut"
  >
    <KomikPanel :translated="showTranslated" />

    <!-- <Transition> memberi efek muncul/hilang perlahan saat v-if berubah -->
    <Transition
      enter-active-class="transition-opacity duration-150"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-150"
      leave-to-class="opacity-0"
    >
      <button
        v-if="showButton"
        type="button"
        aria-label="Translate"
        class="absolute left-2.5 top-2.5 z-[3] grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-fab font-jp text-[13px] font-bold text-white shadow-[0_4px_12px_rgba(10,60,110,0.35)] hover:bg-[#0f74cc]"
        @click="translate"
      >
        文A
      </button>
    </Transition>

    <!-- Lapisan loading -->
    <div v-if="phase === 'loading'" class="absolute inset-0 flex items-center justify-center bg-[rgba(20,22,28,0.55)]" role="status">
      <div class="w-[260px] rounded-xl bg-white px-[22px] py-[18px] text-center">
        <div class="mx-auto mb-2.5 h-8 w-8 animate-spin rounded-full border-4 border-border border-t-primary"></div>
        <b class="text-[15px]">Menerjemahkan…</b>
        <p class="mt-1 text-xs font-medium text-muted">Membaca teks, menerjemahkan, lalu menempel hasil</p>
      </div>
    </div>

    <!-- Toolbar setelah selesai -->
    <div v-if="phase === 'done'" class="absolute bottom-3.5 left-1/2 flex -translate-x-1/2 gap-1 whitespace-nowrap rounded-full bg-ink px-2 py-1.5 text-white">
      <button type="button" class="cursor-pointer rounded-full px-3 py-1.5 text-[13px] font-medium" @click="toggleOriginal">
        {{ toggleLabel }}
      </button>
      <button type="button" class="cursor-pointer rounded-full bg-[#3a3a42] px-3 py-1.5 text-[13px] font-medium" @click="reset">
        Ulangi demo
      </button>
    </div>
  </div>
</template>
