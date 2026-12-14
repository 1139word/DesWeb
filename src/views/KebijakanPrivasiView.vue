<!--
  HALAMAN: KebijakanPrivasiView
  Fungsi : menjelaskan data apa yang disimpan extension dan bagaimana data itu dipakai.
  Alamat : /kebijakan-privasi (link di footer, halaman Pasang, dan halaman Masuk)
-->
<script setup>
import AppIcon from '@/components/AppIcon.vue'
import CheckList from '@/components/CheckList.vue'
import { icons } from '@/data/icons'

// Isi kotak "Ringkasnya" dan kotak "Peringatan"
const summary = [
  'Kami hanya menyimpan data akun Google dasar dan saldo credit.',
  'Gambar yang diterjemahkan tidak disimpan.',
  'Data tidak dijual dan tidak dipakai untuk iklan.'
]

const warnings = [
  'Hasil terjemahan dibuat oleh AI dan bisa kurang tepat, terutama untuk istilah khusus atau tulisan tangan.',
  'Hormati hak cipta. Gunakan untuk membaca pribadi dan jangan menyebarkan ulang hasil terjemahan komik berhak cipta.',
  'Image Translator adalah proyek mata kuliah yang masih dalam tahap pengembangan. Selama pengujian, pembayaran memakai mode uji (Sandbox) dan tidak memotong uang sungguhan.'
]

// Kelas yang sama untuk semua judul dan paragraf pasal, disimpan sekali agar template rapi.
const h2Class = 'mb-2 mt-8 font-heading text-xl font-bold leading-7'
const pClass = 'leading-[26px]'
</script>

<template>
  <section class="pb-16 pt-16 md:pb-24">
    <!-- Lebar dibatasi 820px agar baris teks panjang tetap nyaman dibaca -->
    <div class="mx-auto max-w-[820px] px-6">
      <!-- ========== BAGIAN: Judul halaman ========== -->
      <div class="mb-6 flex flex-col gap-3">
        <p class="mb-2 text-sm font-semibold text-primary-dark">Informasi</p>
        <h1 class="font-heading text-2xl font-bold leading-8 md:text-[40px] md:leading-[48px]">Kebijakan Privasi</h1>
        <p class="text-muted">Berlaku sejak 24 November 2026.</p>
      </div>

      <!-- ========== BAGIAN: Ringkasnya ========== -->
      <div class="flex flex-col gap-2.5 rounded-xl bg-surface p-6">
        <b class="text-sm font-medium">Ringkasnya</b>
        <CheckList :items="summary" class="gap-2.5" />
      </div>

      <!-- ========== BAGIAN: Pasal 1–7 ========== -->
      <article>
        <h2 :class="h2Class">1. Data dari akun Google</h2>
        <p :class="pClass">
          Saat Anda masuk dengan Google, aplikasi hanya meminta izin email dan profil dasar. Yang disimpan: ID akun Google
          (untuk mengenali akun), alamat email (identitas akun di popup), dan alamat foto profil. Kami tidak meminta akses ke
          Gmail, Google Drive, kontak, atau data Google lainnya.
        </p>

        <h2 :class="h2Class">2. Data penggunaan dan pembelian</h2>
        <ul class="mt-2 flex list-disc flex-col gap-1.5 pl-[22px] leading-[26px]">
          <li>Saldo credit akun Anda.</li>
          <li>Sesi masuk: token sesi disimpan dalam bentuk hash beserta waktu kedaluwarsanya.</li>
          <li>
            Riwayat pesanan credit: paket, harga, jumlah credit, status pembayaran, dan waktu pembayaran. Pembayaran QRIS
            diproses oleh Midtrans; kami tidak menerima atau menyimpan data rekening, kartu, maupun dompet digital Anda.
          </li>
        </ul>

        <h2 :class="h2Class">3. Gambar yang diterjemahkan</h2>
        <p :class="pClass">
          Gambar dikirim ke server kami untuk dibaca dengan OCR, hanya diproses di memori, lalu dibuang setelah hasil dikirim
          ke extension. Teks hasil OCR dikirim ke penyedia model (Google Gemini) dan tunduk pada
          kebijakan privasi penyedia tersebut. Hasil terjemahan hanya tampil di browser Anda.
        </p>

        <h2 :class="h2Class">4. Data di browser Anda</h2>
        <p :class="pClass">
          Pengaturan (bahasa asal, bahasa tujuan, model, tema, sakelar aktif) dan token sesi disimpan di penyimpanan lokal
          browser. Data ini tidak meninggalkan perangkat, kecuali token sesi yang dikirim ke server untuk membuktikan Anda
          sudah masuk.
        </p>

        <h2 :class="h2Class">5. Berbagi data</h2>
        <p :class="pClass">
          Data hanya dibagikan sejauh diperlukan agar fitur berjalan: Google (masuk akun), Midtrans (pembayaran), serta Google
          Gemini (terjemahan teks).
        </p>

        <h2 :class="h2Class">6. Menghapus data</h2>
        <p :class="pClass">
          Tombol Keluar di popup menghapus sesi Anda. Untuk menghapus akun beserta seluruh datanya, hubungi kami lewat halaman
          <router-link to="/kontak" class="font-semibold text-primary hover:text-primary-dark hover:underline">Kontak</router-link>.
          Data dihapus paling lambat 14 hari setelah permintaan diterima.
        </p>

        <h2 :class="h2Class">7. Perubahan kebijakan</h2>
        <p :class="pClass">
          Kebijakan ini dapat diperbarui seiring pengembangan aplikasi. Tanggal berlaku di atas akan diubah setiap kali ada
          perubahan.
        </p>
      </article>

      <!-- ========== BAGIAN: Peringatan (kotak kuning) ========== -->
      <div class="mt-10 flex flex-col gap-3 rounded-xl border border-[#f5b301] bg-[#fff9e6] p-6">
        <h2 class="flex items-center gap-2.5 font-heading text-lg font-bold leading-[26px] md:text-xl md:leading-7">
          <span class="text-[#8a6300]"><AppIcon :paths="icons.warning" /></span>Peringatan
        </h2>
        <ul class="flex list-disc flex-col gap-1.5 pl-[22px] text-[#3a2a00]">
          <li v-for="item in warnings" :key="item">{{ item }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>
