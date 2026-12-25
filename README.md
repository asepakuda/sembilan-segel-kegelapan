# Sembilan Segel Kegelapan

RPG aksi 3D untuk HP. Agares memulai petualangan dari level 1. Dia lemah, sendirian, dan memegang Angkara, pedang iblis berskala absolut yang masih dikurung sembilan segel. Segelnya pecah satu per satu saat dia mengalahkan musuh yang levelnya lebih tinggi, dan takdir tidak pernah mengizinkannya mati.

`index.html` adalah halaman pembukanya dan `game.js` adalah isi gamenya. Dua file itu wajib ada. File lainnya dipakai supaya game bisa dipasang sebagai aplikasi.

Alamat game: `https://asepakuda.github.io/sembilan-segel-kegelapan/`

## Memasang di GitHub lewat HP

1. Ekstrak `Game-untuk-GitHub.zip` di File Manager. Hasilnya satu folder berisi 12 file.
2. Di github.com tekan **+ > New repository**, isi namanya `sembilan-segel-kegelapan`, pilih **Public**, lalu tekan **Create repository**.
3. Tekan **uploading an existing file**, buka folder hasil ekstrak, pilih 12 file ini sekaligus, lalu tekan **Commit changes**:
   `index.html`, `game.js`, `manifest.json`, `sw.js`, `ikon-192.png`, `ikon-512.png`, `ikon-maskable-192.png`, `ikon-maskable-512.png`, `layar-1.jpg`, `layar-2.jpg`, `layar-3.jpg`, `README.md`
4. Buka **Settings > Pages**, pilih **Deploy from a branch**, branch **main**, folder **/ (root)**, lalu tekan **Save**.
5. Tunggu 2 sampai 5 menit, lalu buka alamat game di atas.

Nama file jangan diubah, dan semuanya harus sejajar, tidak di dalam folder. File lama dengan nama yang sama akan tertimpa sendiri. Kalau HP menambahkan angka pada nama file, misalnya `index (1).html`, hapus dulu angkanya.

### Kalau gamenya tidak muncul

| Yang terlihat | Yang perlu dilakukan |
| --- | --- |
| Tulisan 404 | Ulangi langkah 4, lalu tunggu beberapa menit |
| Tulisan dari README ini | `index.html` belum terunggah, atau berada di dalam folder |
| Game muncul, tapi `https://asepakuda.github.io/sembilan-segel-kegelapan/manifest.json` menampilkan 404 | Unggah lagi 12 file di langkah 3 |
| Tulisan "File game.js tidak ditemukan" | Unggah `game.js`, sejajar dengan `index.html` |

## Membuat APK di pwabuilder.com

1. Buka alamat game di Chrome dulu. Kalau logo Sembilan Segel Kegelapan muncul, lanjutkan.
2. Buka [pwabuilder.com](https://www.pwabuilder.com), tempel `https://asepakuda.github.io/sembilan-segel-kegelapan/`, lalu tekan **Start**.
3. Pastikan yang muncul nama Sembilan Segel Kegelapan dengan ikon pedang menyala. Kalau tertulis **Missing Name**, `manifest.json` belum terbaca, jadi lihat tabel di atas. Kalau yang muncul logo kucing, alamat yang ditempel salah: alamat berawalan `github.com` adalah tempat menyimpan file, bukan gamenya.
4. Tekan **Package For Stores**, lalu pilih **Android**.
5. Pilih paket Android yang menghasilkan APK bertanda tangan (**Signing key: Create new**), lalu unduh filenya.
6. Hapus dulu aplikasi Langkah Senja yang lama dari HP. Setelah itu buka file zip hasil unduhan dan pasang file `.apk` di dalamnya.

Simpan file kunci (`signing.keystore`) dan kata sandinya dari zip itu di tempat pribadi. Jangan diunggah ke GitHub. Kunci itu dibutuhkan kalau suatu saat APK yang sama ingin diperbarui.

Setelah APK terpasang, perubahan game cukup diunggah ke GitHub. APK tidak perlu dibuat ulang selama alamat gamenya tetap sama.

### Menghilangkan bar alamat di atas APK

Bar alamat hilang setelah Android bisa memastikan bahwa APK dan alamat game dimiliki orang yang sama.

1. Buat repository baru bernama persis `asepakuda.github.io`, pilih **Public**.
2. Tekan **Add file > Create new file**, isi namanya `.nojekyll`, biarkan isinya kosong, lalu **Commit changes**.
3. Buat file lagi dengan nama `.well-known/assetlinks.json`. Isinya salin dari file `assetlinks.json` di dalam zip pwabuilder.
4. Aktifkan **Settings > Pages** di repository itu, tunggu beberapa menit, lalu pasang ulang APK.

## Cara bermain

| Tombol | Kegunaan |
| --- | --- |
| Sisi kiri layar | Berjalan dan berlari |
| Sisi kanan layar | Memutar kamera |
| Tombol merah besar | Menyerang. Tahan untuk menyerang terus, Agares mendekat sendiri |
| Panah ganda | Melesat untuk menghindar. Tepat waktu berarti serangan balasan menguat |
| Lima tombol jurus | Terbuka satu per satu saat segel pecah |
| Lingkaran bidik | Mengganti sasaran |
| Botol | Meminum ramuan |
| Auto | Agares bertarung sendiri |

Empat belas peti tua tersembunyi di lembah. Kotak emas di peta menunjukkan letaknya, dan peti terbuka sendiri saat Agares mendekat. Isinya ramuan, jiwa kuno, dan kekuatan yang menetap.

Tombol tiga garis berisi daftar 26 raja, pedang Angkara, peta, cara bermain, dan pengaturan. Kesulitan, kualitas gambar, cuaca, waktu, suara, serta letak tombol bisa diatur di sana. Kemajuan tersimpan otomatis di HP.

Di komputer: WASD berjalan, tetikus memutar kamera, J menyerang, K melesat, spasi melompat, 1 sampai 5 jurus.

## Kalau game terasa berat

Gambar menyesuaikan diri dengan kekuatan HP. Kalau masih patah-patah, buka **Pengaturan > Kualitas gambar** lalu pilih **Rendah** atau **Ringan**.
