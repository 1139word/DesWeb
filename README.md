# Image Translator — Website Promosi
Website informasi dan promosi untuk **Image Translator**, browser extension Google Chrome yang menerjemahkan teks pada gambar komik dan manga. Pengguna cukup mengarahkan kursor ke gambar, menekan tombol 文A, lalu terjemahan bahasa Indonesia langsung muncul di atas balon kata aslinya.
Website ini dibuat sebagai Tugas Besar mata kuliah **Desain Web** di Institut Teknologi Kalimantan. Extension-nya sendiri dikembangkan dalam proyek mata kuliah IPPL.
## Teknologi
- 
Vue 3 (Composition API, `<script setup>`) dengan Vue CLI
- 
Vue Router 4 (9 halaman + halaman 404)
- 
Tailwind CSS v4
## Halaman
Beranda, Fitur, Demo, Tentang, Kontak, Pasang, Masuk, Akun, dan Kebijakan Privasi.
## Fitur interaktif
- 
**Demo terjemahan**: arahkan kursor ke gambar komik, tekan 文A, lalu lihat hasil terjemahannya (simulasi, tanpa OCR atau AI sungguhan).
- 
**Form kontak** dengan validasi dan modal konfirmasi.
- 
**Masuk dengan Google (simulasi)**: status login disimpan di `localStorage` dan berlaku di semua halaman.
- 
**Menu akun** di header berisi saldo credit, Akun saya, dan Keluar.
## Menjalankan project
```
npm install
npm run serve
```
Lalu buka http://localhost:8080.
Perintah lain:
```
npm run build   # membuat versi siap unggah di folder dist/
npm run lint    # memeriksa gaya kode
```
## Catatan tentang gambar komik
Gambar contoh di halaman Beranda dan Demo diambil dari manga *Enigmatica* episode 002 (MANGA Plus by Shueisha) dan dipakai hanya sebagai contoh untuk tugas kuliah.
Karena berhak cipta, gambar tersebut **tidak diunggah ke repository ini**. Folder `public/komik/` sengaja dimasukkan ke `.gitignore`. Jika project ini di-clone, website tetap berjalan, tetapi panel komik akan kosong. Untuk menampilkannya, letakkan dua gambar berikut di `public/komik/`:
- 
`komik-asli-crop.png`
- 
`komik-terjemahan-crop.png`