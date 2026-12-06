# Bengkel UIM Online — PWA

Frontend statis vanilla HTML/CSS/JavaScript untuk katalog, booking pelanggan, portal status, dan operasional staf. Tidak ada framework atau dependensi build.

## Konfigurasi

Atur `window.GAS_URL` di `config.js` ke URL Web App GAS yang berakhiran `/exec`. Nilai kosong mengaktifkan **mode pratinjau** dengan data contoh lokal; perubahan demo hanya mengubah tampilan saat itu dan tidak disimpan. Saat URL terisi, UI hanya menggunakan respons API—tidak ada fallback data contoh. Service worker memuat ulang `config.js` dari jaringan agar perubahan URL API tidak tertahan cache.

Jalankan lewat web server statis (bukan `file://`) agar service worker aktif. Service worker menyimpan shell frontend saja; respons API GAS tidak pernah masuk cache. Perbarui `CACHE_NAME` di `sw.js` saat merilis perubahan shell.

## Pemetaan API

Semua nama aksi dikelompokkan di objek `API_ACTIONS` dalam `app.js`, agar mudah diselaraskan dengan backend. `publicInit` diminta melalui GET `?action=publicInit`. Aksi lain menggunakan POST `text/plain;charset=utf-8` dengan `{action,data,token}`.

Booking mengirim `data.booking` berisi pelanggan, kendaraan (termasuk odometer opsional), layanan, keluhan, dan jadwal, beserta `requestId`, `accessToken`, dan honeypot `website`. Portal mengirim `bookingRef` dan `accessToken`. Token staf dan token akses pelanggan disimpan di `sessionStorage` saja dan tidak dimasukkan ke URL.

Item jasa pada detail perintah kerja menggunakan `staff.workOrders/items/add`. Layar Pengaturan memuat serta menyimpan layanan (`staff.services/list`, `staff.services/save`) dan akun staf (`staff.users/list`, `staff.users/save`). Layar Suku Cadang juga mendukung `staff.inventory/part/save`, sementara Pelanggan & Kendaraan menggunakan `staff.vehicles/save`. Kontak CRM berada di layar Pelanggan & Kendaraan; `staff.crm/optout` hanya dipanggil setelah konfirmasi pengguna. Tidak ada fitur blast/pengiriman massal di frontend.

Login staf memerlukan `googleClientId` dari `publicInit` dan Google Identity Services. Otorisasi setiap operasi wajib tetap divalidasi oleh backend.

## Alur operasional

- Antrean reservasi dapat difilter berdasarkan hari/status; konfirmasi, check-in, penjadwalan ulang, dan pembatalan memakai `staff.reservations/update`. Reservasi check-in dapat diteruskan ke formulir perintah kerja.
- Detail perintah kerja menampilkan progres, diagnosis, item, dan saldo. Perubahan status mengikuti transisi yang diizinkan backend; diagnosis, catatan, dan penugasan mekanik memakai `staff.workOrders/update`.
- Profil pelanggan menggabungkan motor terdaftar dan tiga riwayat servis terbaru. Tautan **Buat WO** meneruskan ID pelanggan serta motor yang dipilih.
- Portal **Garasi Saya** tetap memerlukan kode referensi dan bearer token pribadi. Token yang sah untuk satu reservasi juga membuka kendaraan milik pelanggan tersebut, reservasi mendatang, riwayat servis, serta pembayaran terkait; pelanggan harus menjaga token tetap rahasia.
- Invoice memperlihatkan total, pembayaran yang tercatat, dan saldo. MVP hanya mendukung pencatatan pembayaran; frontend tidak menawarkan pembatalan atau koreksi transaksi.
