
# e-Prihatin

Prototaip antara muka web untuk pengurusan sumbangan kebajikan UTHM. Projek ini menyatukan aliran penderma, katalog tabung kebajikan, potongan gaji dan papan pemuka berasaskan peranan dalam satu aplikasi React.

> **Status projek:** prototaip front-end. Semua rekod ialah data sintetik. Autentikasi, pembayaran, penghantaran borang, muat turun dokumen dan kawalan akses pelayan belum disambungkan kepada backend produksi.

## Fungsi utama

- Katalog tabung kebajikan mengikut PTj.
- Aliran sumbangan, simulasi pembayaran, resit dan sejarah sumbangan.
- Permohonan serta kelulusan potongan gaji.
- Papan pemuka khusus untuk PHEP, Pusat Islam, Wakaf & Endowmen, Yayasan, Pusat Kesihatan, Fakulti, Bendahari dan TNC HEPA.
- Laporan, statistik, cetakan dan pengurusan pengguna dalam bentuk demonstrasi UI.
- Reka bentuk responsif dengan animasi yang menghormati tetapan `prefers-reduced-motion`.

## Teknologi

| Bahagian | Teknologi |
| --- | --- |
| UI | React 18, TypeScript |
| Routing | React Router 7 |
| Styling | Tailwind CSS 4, CSS tersuai |
| Carta | Recharts |
| Build | Vite 6 |

## Menjalankan projek

Keperluan: Node.js 20 atau lebih baharu dan npm.

```bash
git clone https://github.com/farisjamal/Eprihatin-main.git
cd Eprihatin-main
npm ci
npm run dev
```

Buka alamat yang dipaparkan oleh Vite, lazimnya `http://localhost:5173`.

Untuk menghasilkan build produksi:

```bash
npm run build
```

## Akses demo

Halaman `/login` menyediakan pemilih akaun demo untuk setiap peranan. Pilih akaun yang dikehendaki atau gunakan e-mel demo yang dipaparkan pada halaman tersebut. Kata laluan demo ialah `demo`.

| Peranan | Skop demonstrasi |
| --- | --- |
| PHEP | Modul standard, pengurusan pengguna dan tetapan |
| PTj | Produk, sumbangan, laporan dan cetakan mengikut PTj |
| Wakaf | Modul standard serta pengurusan pembayaran |
| Bendahari | Permohonan dan kelulusan potongan gaji |
| TNC HEPA | Papan pemuka, laporan dan statistik tontonan sahaja |

Akses ini hanya simulasi pada sisi pelayar menggunakan `sessionStorage`. Ia bukan mekanisme keselamatan dan tidak boleh digunakan untuk data sebenar.

## Struktur repositori

```text
.
├── docs/                 # Indeks, spesifikasi dan keputusan reka bentuk
├── guidelines/           # Garis panduan asal projek
├── public/               # Aset statik
├── scripts/              # Pemeriksaan keselamatan repositori
├── src/
│   ├── app/
│   │   ├── components/   # Layout dan komponen dikongsi
│   │   ├── context/      # Keadaan autentikasi demo
│   │   ├── data/         # Data sintetik
│   │   └── pages/        # Halaman awam dan pentadbir
│   └── styles/           # Gaya global dan tema
├── SECURITY.md           # Dasar pelaporan keselamatan
└── package.json
```

Dokumentasi terperinci boleh dicapai melalui [indeks dokumentasi](docs/README.md).

## Keselamatan dan privasi

- Jangan commit fail `.env`, kunci peribadi, sijil, credentials atau token.
- `npm run check:repo` menyemak fail yang dilarang dan corak rahsia berkeyakinan tinggi.
- Semua identiti, nombor pekerja, nombor pengenalan, telefon dan e-mel dalam data demo menggunakan nilai sintetik.
- Sebelum digunakan dalam produksi, bina autentikasi serta authorization pada pelayan, validasi input, penyimpanan terenkripsi, audit log dan integrasi payment gateway yang sah.

Lihat [SECURITY.md](SECURITY.md) untuk melaporkan isu keselamatan.

## Pemeriksaan kualiti

```bash
npm run check
```

Arahan ini menjalankan pemeriksaan repositori dan build produksi. GitHub Actions menjalankan pemeriksaan yang sama untuk setiap push dan pull request.

## Atribusi

Komponen dan aset pihak ketiga diterangkan dalam [ATTRIBUTIONS.md](ATTRIBUTIONS.md). Repositori ini tidak menyediakan lesen sumber terbuka; kebenaran diperlukan sebelum menyalin atau mengedar semula kod di luar tujuan projek.
