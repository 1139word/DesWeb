// Kumpulan ikon SVG dari rancangan, disimpan sebagai daftar atribut "d" milik <path>.
// Dengan begini ikon bisa dimasukkan ke array data (v-for) dan digambar oleh komponen AppIcon.
export const icons = {
  download: ['M12 4v11M7 10l5 5 5-5M5 20h14'],
  arrowRight: ['M5 12h14M13 6l6 6-6 6'],
  copy: [
    'M10 8h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z',
    'M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2'
  ],
  swap: ['M7 7h11l-3-3M17 17H6l3 3'],
  unlink: ['M9 15l6-6', 'M11 6l1-1a4 4 0 016 6l-1 1M13 18l-1 1a4 4 0 01-6-6l1-1'],
  scan: ['M4 7V4h3M17 4h3v3M20 17v3h-3M7 20H4v-3', 'M8 12h8'],
  translate: ['M3 5h12M9 3v2M5 9c1.5 4 4.5 6 8 7M13 5c-1 5-4 9-8 11', 'M14 21l4-9 4 9M15.5 18h5'],
  layers: ['M12 3l9 5-9 5-9-5z', 'M3 13l9 5 9-5']
}
