/*
  FILE   : data/akun.js
  Fungsi : akun Google tiruan (nama, saldo, riwayat pesanan) untuk simulasi login.
  Dipakai: MasukView (lalu disimpan lewat useAuth dan tampil di AkunView).
*/
// Akun Google TIRUAN untuk simulasi login. Website ini tidak terhubung ke Google atau backend apa pun.
export const demoAccount = {
  name: 'Rina Amelia',
  email: 'rina@gmail.com',
  credits: 42,
  joinedAt: '3 Oktober 2026',
  orders: [
    { id: 2, paket: 'Paket 30 credit', tanggal: '18 November 2026', harga: 'Rp10.000', status: 'Lunas' },
    { id: 1, paket: 'Paket 30 credit', tanggal: '2 November 2026', harga: 'Rp10.000', status: 'Lunas' }
  ]
}
