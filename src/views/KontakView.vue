<!--
  HALAMAN: KontakView
  Fungsi : informasi kontak dan form untuk mengirim pertanyaan atau saran.
  Alamat : /kontak (menu Kontak)
-->
<script setup>
import AppIcon from '@/components/AppIcon.vue'
import ContactForm from '@/components/ContactForm.vue'
import CheckList from '@/components/CheckList.vue'
import { icons } from '@/data/icons'

// Isi kotak "Topik yang bisa ditanyakan"
const topics = ['Cara memasang dan memakai extension', 'Kendala hasil terjemahan', 'Saran fitur baru']

// Email kontak yang ditampilkan di halaman ini
const CONTACT_EMAIL = '11241039@student.itk.ac.id'
</script>

<template>
  <section class="py-16 md:py-24">
    <div class="mx-auto grid max-w-6xl items-start gap-10 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
      <!-- ========== BAGIAN: Info kontak (judul, topik, email) ========== -->
      <div class="flex flex-col gap-5">
        <p class="text-sm font-semibold text-primary-dark">Kontak</p>
        <h1 class="font-heading text-2xl font-bold leading-8 md:text-[40px] md:leading-[48px]">Ada pertanyaan atau saran?</h1>
        <p class="text-base text-muted md:text-lg md:leading-7">
          Kirim pesan lewat form ini. Kami membalas melalui email yang Anda tuliskan.
        </p>

        <div class="flex flex-col gap-3.5 rounded-xl bg-surface p-6">
          <b class="text-sm font-medium">Topik yang bisa ditanyakan</b>
          <CheckList :items="topics" />
        </div>

        <div class="flex items-center gap-3">
          <div class="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
            <AppIcon :paths="icons.mail" />
          </div>
          <div>
            <b class="block text-sm font-medium">Email</b>
            <span class="text-muted">{{ CONTACT_EMAIL }}</span>
          </div>
        </div>
      </div>

      <!-- ========== BAGIAN: Form kontak ========== -->
      <ContactForm />
    </div>
  </section>
</template>
