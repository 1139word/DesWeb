<!--
  KOMPONEN: ContactForm
  Fungsi : form kontak dengan validasi; kalau benar, muncul modal "Pesan terkirim" (tanpa backend).
  Dipakai: halaman Kontak.
-->
<script setup>
import { ref, reactive, computed, nextTick } from 'vue'
import AppIcon from './AppIcon.vue'
import BaseButton from './BaseButton.vue'
import BaseModal from './BaseModal.vue'
import { icons } from '@/data/icons'

const form = reactive({ name: '', email: '', message: '' })

// tried   = pengguna sudah pernah menekan "Kirim pesan"
// touched = kolom yang sedang diperbaiki sejak percobaan terakhir (errornya disembunyikan dulu)
const tried = ref(false)
const touched = reactive({ name: false, email: false, message: false })
const sent = ref(false) // true = modal "Pesan terkirim" sedang tampil

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Aturan validasi: menghasilkan pesan error, atau '' jika kolom sudah benar.
const errors = computed(() => ({
  name: form.name.trim() === '' ? 'Nama wajib diisi.' : '',
  email:
    form.email.trim() === ''
      ? 'Email wajib diisi.'
      : !EMAIL_PATTERN.test(form.email.trim())
        ? 'Format email belum benar, contoh: nama@email.com.'
        : '',
  message: form.message.trim().length < 10 ? 'Pesan minimal 10 karakter.' : ''
}))

const isValid = computed(() => !errors.value.name && !errors.value.email && !errors.value.message)

// Error kolom ditampilkan hanya jika: sudah pernah submit, kolom belum disentuh lagi, dan memang salah.
function showError(field) {
  return tried.value && !touched[field] && errors.value[field] !== ''
}

function onInput(field) {
  touched[field] = true
}

async function submit() {
  if (!isValid.value) {
    tried.value = true
    Object.keys(touched).forEach((key) => (touched[key] = false))
    // Pindahkan kursor ke kolom pertama yang salah, agar pengguna langsung tahu harus memperbaiki apa
    await nextTick()
    const firstInvalid = ['name', 'email', 'message'].find((field) => errors.value[field])
    document.getElementById('kontak-' + firstInvalid)?.focus()
    return
  }
  // Tidak ada backend: pesan tidak benar-benar dikirim, cukup tampilkan modal sukses.
  // Nama dan email disalin dulu, karena form akan dikosongkan saat modal ditutup
  // (kalau tidak disalin, teks modal ikut kosong selama animasi menutup).
  sentTo.firstName = form.name.trim().split(' ')[0]
  sentTo.email = form.email.trim()
  sent.value = true
}

// Data untuk isi modal
const sentTo = reactive({ firstName: '', email: '' })

function closeModal() {
  sent.value = false
  // Kosongkan form setelah modal ditutup
  form.name = ''
  form.email = ''
  form.message = ''
  tried.value = false
}

// Kelas input: garis merah kalau sedang error
function inputClass(field) {
  return [
    'w-full rounded-lg border bg-white p-3 text-base text-ink placeholder:text-muted',
    showError(field) ? 'border-danger' : 'border-border'
  ]
}
</script>

<template>
  <!-- ========== BAGIAN: Form kontak ========== -->
  <!-- novalidate: matikan validasi bawaan browser, karena kita memakai validasi sendiri.
       @submit.prevent: cegah halaman reload saat form dikirim. -->
  <form class="flex flex-col gap-5 rounded-xl border border-border bg-white p-6 md:p-8" novalidate @submit.prevent="submit">
    <h2 class="font-heading text-lg font-bold leading-[26px] md:text-xl md:leading-7">Kirim pesan</h2>

    <div>
      <label class="mb-2 block text-sm font-medium" for="kontak-name">Nama lengkap</label>
      <input
        id="kontak-name"
        v-model="form.name"
        type="text"
        autocomplete="name"
        placeholder="Contoh: Rina Putri"
        :class="inputClass('name')"
        :aria-invalid="showError('name')"
        aria-describedby="kontak-name-err"
        @input="onInput('name')"
      >
      <p v-if="showError('name')" id="kontak-name-err" class="mt-1.5 text-xs font-medium text-danger">{{ errors.name }}</p>
    </div>

    <div>
      <label class="mb-2 block text-sm font-medium" for="kontak-email">Email</label>
      <input
        id="kontak-email"
        v-model="form.email"
        type="email"
        autocomplete="email"
        placeholder="nama@email.com"
        :class="inputClass('email')"
        :aria-invalid="showError('email')"
        aria-describedby="kontak-email-err"
        @input="onInput('email')"
      >
      <p v-if="showError('email')" id="kontak-email-err" class="mt-1.5 text-xs font-medium text-danger">{{ errors.email }}</p>
    </div>

    <div>
      <label class="mb-2 block text-sm font-medium" for="kontak-message">Pesan</label>
      <textarea
        id="kontak-message"
        v-model="form.message"
        rows="5"
        placeholder="Tulis pertanyaan atau saran Anda"
        :class="inputClass('message')"
        :aria-invalid="showError('message')"
        aria-describedby="kontak-message-err"
        @input="onInput('message')"
      ></textarea>
      <p v-if="showError('message')" id="kontak-message-err" class="mt-1.5 text-xs font-medium text-danger">{{ errors.message }}</p>
    </div>

    <BaseButton type="submit" class="self-start">
      Kirim pesan <AppIcon :paths="icons.send" :size="18" />
    </BaseButton>
  </form>

  <!-- ========== BAGIAN: Modal "Pesan terkirim" ========== -->
  <BaseModal :open="sent" labelledby="kontak-ok-title" @close="closeModal">
    <div class="flex flex-col items-center gap-3 text-center">
      <div class="grid h-14 w-14 place-items-center rounded-full bg-success text-white">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M5 12l5 5 9-10" /></svg>
      </div>
      <h2 id="kontak-ok-title" class="font-heading text-lg font-bold leading-[26px] md:text-xl md:leading-7">Pesan terkirim</h2>
      <p class="text-muted">Terima kasih, {{ sentTo.firstName }}. Kami akan membalas ke {{ sentTo.email }}.</p>
      <BaseButton class="mt-2 min-w-[140px]" @click="closeModal">Tutup</BaseButton>
    </div>
  </BaseModal>
</template>
