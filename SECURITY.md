# Dasar Keselamatan

## Skop

Repositori ini ialah prototaip front-end dan belum sesuai memproses data peribadi, credentials produksi atau transaksi kewangan sebenar.

## Melaporkan kerentanan

Jangan dedahkan token, data peribadi atau langkah eksploitasi melalui issue awam. Gunakan fungsi **Report a vulnerability** pada tab Security repositori. Jika fungsi itu tidak tersedia, hubungi pemilik melalui profil GitHub dan minta saluran peribadi sebelum menghantar butiran.

Sertakan komponen terjejas, langkah pembiakan minimum, kesan yang dijangka dan cadangan pembaikan jika ada.

## Pengendalian rahsia

- Simpan nilai setempat dalam fail `.env` yang diabaikan Git.
- Commit hanya nama pemboleh ubah dan nilai placeholder dalam `.env.example` jika konfigurasi persekitaran diperkenalkan.
- Putar atau batalkan sebarang credential yang pernah masuk commit, walaupun commit tersebut telah dipadam.
- Jalankan `npm run check:repo` sebelum push.

## Keperluan sebelum produksi

Pelaksanaan produksi memerlukan autentikasi dan authorization pada pelayan, pengurusan sesi selamat, validasi input, perlindungan CSRF, rate limiting, audit log, encryption yang sesuai, dasar retensi data dan semakan keselamatan integrasi pembayaran.
