<!--
  HALAMAN: NotFoundView
  Fungsi : halaman 404 untuk alamat yang tidak dikenal.
  Alamat : semua alamat yang tidak cocok dengan rute lain
-->
<template>
  <section class="mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center">
    <p class="font-heading text-6xl font-extrabold text-primary">404</p>
    <h1 class="mt-4 font-heading text-2xl font-bold">Halaman tidak ditemukan</h1>
    <p class="mt-2 text-muted">Alamat yang kamu buka tidak ada atau sudah dipindahkan.</p>
    <router-link to="/" class="mt-8 inline-flex min-h-11 items-center rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-dark">
      Kembali ke Beranda
    </router-link>
  </section>
</template>
