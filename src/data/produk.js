/*
  FILE   : data/produk.js
  Fungsi : data produk bersama: model AI, paket credit, dan jumlah credit gratis.
  Dipakai: FiturView, AkunView, PasangView, dan MasukView.
*/

// Model AI yang bisa dipilih di popup extension
export const models = [
  {
    name: 'Gemini 3.1 Flash-Lite',
    provider: 'Google Gemini',
    cost: '1 credit/gambar',
    desc: 'Model bawaan. Paling cepat untuk komik sehari-hari.'
  },
  {
    name: 'Gemini 3.5 Flash',
    provider: 'Google Gemini',
    cost: '1 credit/gambar',
    desc: 'Lebih memahami konteks percakapan antarbalon.'
  }
]

// Paket credit sekali bayar
export const creditPacks = [
  { credits: 30, price: 'Rp10.000', per: 'Sekitar Rp333 per credit', best: false },
  { credits: 100, price: 'Rp30.000', per: 'Rp300 per credit', best: false },
  { credits: 250, price: 'Rp65.000', per: 'Rp260 per credit', best: true }
]

// Credit gratis untuk akun baru
export const FREE_CREDITS = 10
