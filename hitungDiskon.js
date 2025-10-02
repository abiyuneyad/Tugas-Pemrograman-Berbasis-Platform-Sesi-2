/**
 * 
 * 
 * @param {number} totalBelanja 
 * @returns {number} 
 */
function hitungHargaAkhir(totalBelanja) {
 
  let diskon;

  if (totalBelanja > 1000000) {
    diskon = 0.15; 
  } else if (totalBelanja > 500000) {
    diskon = 0.10; 
  } else {
    diskon = 0; 
  }

  const potonganHarga = totalBelanja * diskon;

  const hargaAkhir = totalBelanja - potonganHarga;

  return hargaAkhir;
}
console.log("===== Menjalankan Simulasi Sistem Diskon Toko Online =====");

const belanjaPelanggan1 = 1250000;
const bayarPelanggan1 = hitungHargaAkhir(belanjaPelanggan1);
console.log(`Total Belanja: Rp${belanjaPelanggan1} | Diskon: 15% | Harga Akhir: Rp${bayarPelanggan1}`);

const belanjaPelanggan2 = 700000;
const bayarPelanggan2 = hitungHargaAkhir(belanjaPelanggan2);
console.log(`Total Belanja: Rp${belanjaPelanggan2} | Diskon: 10% | Harga Akhir: Rp${bayarPelanggan2}`);

const belanjaPelanggan3 = 500000;
const bayarPelanggan3 = hitungHargaAkhir(belanjaPelanggan3);
console.log(`Total Belanja: Rp${belanjaPelanggan3} | Diskon: 0%  | Harga Akhir: Rp${bayarPelanggan3}`);

const belanjaPelanggan4 = 300000;
const bayarPelanggan4 = hitungHargaAkhir(belanjaPelanggan4);
console.log(`Total Belanja: Rp${belanjaPelanggan4} | Diskon: 0%  | Harga Akhir: Rp${bayarPelanggan4}`);

console.log("==================== Simulasi Selesai ====================");