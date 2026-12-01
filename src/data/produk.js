// Data produk yang bisa dipakai di beberapa halaman (Fitur, dan nanti Akun).

// Model AI yang bisa dipilih di popup extension
export const models = [
  {
    name: 'Gemini 3.1 Flash-Lite',
    provider: 'Google Gemini',
    cost: '1 credit/gambar',
    desc: 'Model bawaan. Paling cepat untuk komik sehari-hari.'
  },
  {
    name: 'DeepSeek V4.1 Flash',
    provider: 'DeepSeek',
    cost: '1 credit/gambar',
    desc: 'Alternatif cepat dengan gaya terjemahan berbeda.'
  },
  {
    name: 'Gemini 3.5 Flash',
    provider: 'Google Gemini',
    cost: '1 credit/gambar',
    desc: 'Lebih memahami konteks percakapan antarbalon.'
  },
  {
    name: 'Gemini 3.1 Pro',
    provider: 'Google Gemini',
    cost: '2 credit/gambar',
    desc: 'Paling teliti, untuk teks yang panjang atau sulit.'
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
