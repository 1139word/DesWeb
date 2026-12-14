/*
  FILE   : composables/useAuth.js
  Fungsi : menyimpan status login simulasi (akun, saldo) yang dipakai bersama seluruh website.
  Dipakai: AppHeader, AccountMenu, MasukView, AkunView, dan penjaga di router.
*/
import { ref, computed, watch, readonly } from 'vue'

// KUNCINYA: `user` dibuat DI LUAR fungsi useAuth(). Artinya hanya ada SATU `user` untuk seluruh
// aplikasi. Header, halaman Masuk, dan halaman Akun yang memanggil useAuth() semuanya melihat
// data yang sama. Begitu satu tempat login/logout, tempat lain ikut berubah. (Pengganti sederhana Pinia.)

const STORAGE_KEY = 'image-translator-user'

// Baca data login yang tersimpan dari kunjungan sebelumnya.
// try/catch: localStorage bisa gagal (misalnya mode privat), jadi jangan sampai website error.
function loadUser() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : null
  } catch (error) {
    return null
  }
}

const user = ref(loadUser())

// Setiap user berubah, simpan ke localStorage supaya tetap masuk walau halaman di-refresh.
watch(
  user,
  (value) => {
    try {
      if (value) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      } else {
        localStorage.removeItem(STORAGE_KEY)
      }
    } catch (error) {
      // Abaikan: status login tetap berlaku sampai tab ditutup
    }
  },
  { deep: true }
)

export function useAuth() {
  const isLoggedIn = computed(() => user.value !== null)

  function login(account) {
    user.value = { ...account }
  }

  function logout() {
    user.value = null
  }

  return {
    // readonly: komponen boleh membaca user, tetapi mengubahnya harus lewat login()/logout()
    user: readonly(user),
    isLoggedIn,
    login,
    logout
  }
}
