<!--
  KOMPONEN: BaseModal
  Fungsi : jendela pop-up di tengah layar dengan latar gelap; isinya diisi lewat slot.
  Dipakai: ContactForm (modal "Pesan terkirim") dan halaman Masuk.
-->
<script setup>
import { ref, watch, nextTick, onBeforeUnmount } from 'vue'

const props = defineProps({
  open: { type: Boolean, default: false }, // modal tampil atau tidak, dikendalikan induk
  labelledby: { type: String, default: '' } // id judul modal, untuk pembaca layar
})
const emit = defineEmits(['close'])

// Elemen dialog, dipakai untuk memindahkan fokus ke dalam modal.
const dialog = ref(null)

watch(
  () => props.open,
  async (isOpen) => {
    // Kunci scroll halaman di belakang modal
    document.body.style.overflow = isOpen ? 'hidden' : ''
    if (isOpen) {
      // nextTick: tunggu Vue selesai merender modal, baru pindahkan fokus ke dalamnya
      await nextTick()
      dialog.value?.focus()
    }
  }
)

// Jaga-jaga: kalau halaman ditinggalkan saat modal terbuka, scroll dibuka lagi.
onBeforeUnmount(() => {
  document.body.style.overflow = ''
})
</script>

<template>
  <!-- Teleport memindahkan modal ke <body>, supaya tidak terpotong oleh elemen induk -->
  <Teleport to="body">
    <Transition
      enter-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      leave-active-class="transition-opacity duration-150"
      leave-to-class="opacity-0"
    >
      <!-- @click.self: hanya menutup jika yang diklik latar gelapnya, bukan isi modal -->
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(26,26,31,0.55)] p-6"
        @click.self="emit('close')"
      >
        <div
          ref="dialog"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="labelledby || undefined"
          tabindex="-1"
          class="flex w-full max-w-[420px] flex-col gap-3 rounded-xl bg-white p-6 shadow-[0_16px_40px_rgba(26,26,31,0.22)] outline-none md:p-8"
          @keydown.esc="emit('close')"
        >
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
