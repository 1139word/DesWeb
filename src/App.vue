<script setup>
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <!-- flex-col + min-h-screen + flex-1 pada <main> membuat footer selalu
       berada di bawah layar walaupun isi halaman pendek. -->
  <div class="flex min-h-screen flex-col">
    <AppHeader />
    <main class="flex-1">
      <router-view />
    </main>
    <AppFooter />
  </div>
</template>
