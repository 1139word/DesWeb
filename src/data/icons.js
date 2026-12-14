/*
  FILE   : data/icons.js
  Fungsi : kumpulan ikon garis yang digambar oleh komponen AppIcon.
  Dipakai: hampir semua komponen dan halaman yang menampilkan ikon.
*/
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
  layers: ['M12 3l9 5-9 5-9-5z', 'M3 13l9 5 9-5'],
  cursor: ['M5 3l14 7-6 2-2 6z'],
  upload: ['M12 16V4M7 9l5-5 5 5M5 20h14'],
  globe: ['M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18'],
  moon: ['M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z'],
  user: ['M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c1.5-4 4.5-6 8-6s6.5 2 8 6'],
  clock: ['M12 7v5l3 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z'],
  check: ['M5 12l5 5 9-10'],
  mail: ['M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z', 'M3 7l9 6 9-6'],
  send: ['M4 12l16-8-6 16-2-6z'],
  logout: ['M15 4h3a2 2 0 012 2v12a2 2 0 01-2 2h-3M10 17l-5-5 5-5M5 12h11'],
  chevronDown: ['M6 9l6 6 6-6'],
  alert: ['M12 21a9 9 0 100-18 9 9 0 000 18z', 'M12 7v6M12 16.5v.5'],
  browser: ['M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M3 9h18M7 6.5h.01M10 6.5h.01'],
  code: ['M8 6l-5 6 5 6M16 6l5 6-5 6'],
  warning: ['M12 3l10 18H2z', 'M12 10v5M12 18v.5']
}
