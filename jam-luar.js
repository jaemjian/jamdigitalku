function updateJam() {
    const sekarang = new Date();

    // Format Jam, Menit, dan Detik
    const jam = String(sekarang.getHours()).padStart(2, '0');
    const menit = String(sekarang.getMinutes()).padStart(2, '0');
    const detik = String(sekarang.getSeconds()).padStart(2, '0');

    const daftarHari = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];

    const daftarBulan = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
    ];

    const daftarPasaran = ['KLIWON', 'LEGI', 'PAHING', 'WAGE', 'PON'];

    const hari = daftarHari[sekarang.getDay()];
    const tanggal = sekarang.getDate();
    const bulan = daftarBulan[sekarang.getMonth()];
    const tahun = sekarang.getFullYear();

    // Perhitungan pasaran Jawa
    const hariReferensi = new Date(2000, 0, 1);
    const selisihHari = Math.floor((sekarang - hariReferensi) / (1000 * 60 * 60 * 24));

    const indexPasaran = (selisihHari + 1) % 5;
    const pasaran = daftarPasaran[indexPasaran];

    // Tampilkan ke HTML
    document.getElementById("jam").innerText = `${jam}:${menit}:${detik}`;
    document.getElementById("tanggal").innerText = `${hari} ${pasaran}, ${tanggal} ${bulan} ${tahun}`;
}

// Jalankan tiap detik
setInterval(updateJam, 1000);
updateJam();