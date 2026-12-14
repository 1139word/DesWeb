/*
  FILE   : data/komik.js
  Fungsi : alamat gambar komik (asli dan terjemahan) beserta teks alternatifnya.
  Dipakai: KomikPanel dan DemoTranslate.
*/
// Alamat dan teks alternatif gambar komik, dipakai bersama oleh KomikPanel dan DemoTranslate.
// Gambar ada di public/komik/ (tidak ikut di-push ke GitHub karena berhak cipta).
// File di folder public tidak diproses webpack, jadi dirujuk lewat BASE_URL.
const base = process.env.BASE_URL + 'komik/'

export const komik = {
  asli: base + 'komik-asli-crop.png',
  terjemahan: base + 'komik-terjemahan-crop.png',
  altAsli: 'Halaman manga Enigmatica episode 2 dengan teks bahasa Inggris asli',
  altTerjemahan: 'Halaman manga Enigmatica episode 2 setelah diterjemahkan ke bahasa Indonesia'
}
