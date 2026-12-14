<!--
  HALAMAN: AkunView
  Fungsi : menampilkan saldo credit, riwayat pembelian, dan profil akun yang sedang masuk.
  Alamat : /akun (hanya bisa dibuka setelah masuk)
-->
<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import AppIcon from '@/components/AppIcon.vue'
import BaseButton from '@/components/BaseButton.vue'
import { icons } from '@/data/icons'
import { creditPacks, FREE_CREDITS } from '@/data/produk'
import { useAuth } from '@/composables/useAuth'

// Halaman ini dijaga router (meta.requiresAuth), jadi user pasti sudah login saat sampai di sini.
const { user, logout } = useAuth()
const router = useRouter()

const initial = computed(() => user.value.name.charAt(0).toUpperCase())
const cheapestPack = creditPacks[0] // paket termurah, untuk kalimat "Beli paket mulai ..."

const profile = computed(() => [
  { label: 'Email', value: user.value.email },
  { label: 'Cara masuk', value: 'Akun Google' },
  { label: 'Bergabung sejak', value: user.value.joinedAt }
])

// Pindah halaman DULU, baru logout. Kalau dibalik, halaman ini sempat dirender ulang
// dengan user = null sebelum perpindahan selesai, dan muncul error.
async function signOut() {
  await router.push('/')
  logout()
}
</script>

<template>
  <section class="bg-surface pb-16 pt-14 md:pb-24">
    <div class="mx-auto flex max-w-6xl flex-col gap-8 px-6">
      <!-- ========== BAGIAN: Judul akun (huruf awal, email, tombol Keluar) ========== -->
      <div class="flex flex-wrap items-center gap-4">
        <span class="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-primary-soft font-heading text-[22px] font-bold text-primary-dark" aria-hidden="true">
          {{ initial }}
        </span>
        <div class="grow">
          <h1 class="font-heading text-[28px] font-bold leading-9">Akun saya</h1>
          <p class="text-muted">{{ user.email }} · masuk dengan Google</p>
        </div>
        <BaseButton variant="ghost" @click="signOut"><AppIcon :paths="icons.logout" :size="18" />Keluar</BaseButton>
      </div>

      <div class="grid gap-6 md:grid-cols-2">
        <!-- ========== BAGIAN: Saldo credit ========== -->
        <div class="flex flex-col gap-4 rounded-xl border border-border bg-white p-7">
          <h2 class="font-heading text-lg font-bold leading-[26px] md:text-xl md:leading-7">Saldo credit</h2>
          <div class="flex items-baseline gap-2">
            <span class="font-heading text-[40px] font-extrabold leading-[48px]">{{ user.credits }}</span>
            <span class="text-muted">credit</span>
          </div>
          <p class="text-sm text-muted">
            Cukup untuk sekitar {{ user.credits }} gambar, karena setiap gambar memakai 1 credit.
            Credit tidak kedaluwarsa.
          </p>
          <div class="flex flex-col gap-1.5 rounded-lg bg-primary-soft px-4 py-3.5 text-sm">
            <b class="font-medium text-primary-dark">Butuh credit tambahan?</b>
            <span>Beli paket mulai {{ cheapestPack.price }} untuk {{ cheapestPack.credits }} credit, bayar lewat QRIS dari popup extension.</span>
          </div>
          <router-link to="/fitur" class="text-sm font-semibold text-primary hover:text-primary-dark hover:underline">Lihat paket credit</router-link>
        </div>

        <!-- ========== BAGIAN: Riwayat pembelian ========== -->
        <div class="flex flex-col gap-3 rounded-xl border border-border bg-white p-7">
          <h2 class="font-heading text-lg font-bold leading-[26px] md:text-xl md:leading-7">Riwayat pembelian</h2>
          <ul>
            <li v-for="order in user.orders" :key="order.id" class="flex items-center justify-between gap-3 border-b border-[#ececef] py-2.5">
              <div>
                <b class="block text-sm font-medium">{{ order.paket }}</b>
                <span class="text-xs font-medium text-muted">{{ order.tanggal }}</span>
              </div>
              <div class="text-right">
                <b class="block text-sm font-medium">{{ order.harga }}</b>
                <span class="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-medium text-primary-dark">{{ order.status }}</span>
              </div>
            </li>
          </ul>
          <p class="text-xs font-medium text-muted">Credit awal {{ FREE_CREDITS }} diberikan saat akun dibuat pada {{ user.joinedAt }}.</p>
        </div>

        <!-- ========== BAGIAN: Profil ========== -->
        <div class="flex flex-col gap-3 rounded-xl border border-border bg-white p-7">
          <h2 class="font-heading text-lg font-bold leading-[26px] md:text-xl md:leading-7">Profil</h2>
          <dl>
            <div v-for="(row, index) in profile" :key="row.label" class="flex justify-between gap-3 py-2.5" :class="{ 'border-b border-[#ececef]': index < profile.length - 1 }">
              <dt class="text-muted">{{ row.label }}</dt>
              <dd class="text-sm font-medium">{{ row.value }}</dd>
            </div>
          </dl>
        </div>

        <!-- ========== BAGIAN: Ajakan memasang ========== -->
        <div class="flex flex-col gap-3 rounded-xl border border-border bg-white p-7">
          <h2 class="font-heading text-lg font-bold leading-[26px] md:text-xl md:leading-7">Belum memasang extension?</h2>
          <p class="text-muted">
            Pasang extension, lalu masuk di popup dengan akun Google yang sama supaya saldo credit Anda langsung terbaca.
          </p>
          <BaseButton to="/pasang" class="self-start">Pasang extension</BaseButton>
        </div>
      </div>
    </div>
  </section>
</template>
