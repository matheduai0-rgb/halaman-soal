# Halaman Soal — ujian terjadwal di GitHub Pages + Google Form

Situs statis (TypeScript + Vite + KaTeX) yang menampilkan soal dari **ekspor XML Moodle**
dengan rumus matematika, terbuka pada jadwal tertentu, dan menghasilkan
**lembar jawaban PDF** untuk diunggah peserta ke Google Form.

## Alur ujian

| Jenis soal | Peserta mengerjakan di | Yang diunggah ke Google Form |
|---|---|---|
| Pilihan ganda, isian angka, pencocokan | halaman soal | PDF lembar jawaban (tombol **Unduh lembar jawaban (PDF)**) |
| Esai | kertas A4 | PDF hasil scan |

1. Sebelum `opensAt`: halaman hanya menampilkan hitung mundur.
2. Saat `opensAt`: muncul kolom **sandi**. Pengawas mengumumkan sandi (Zoom/WA/papan tulis);
   soal baru bisa dibaca setelah sandi dimasukkan.
3. Selama ujian: bilah **sisa waktu**; jawaban tersimpan otomatis di perangkat peserta.
4. Setelah `closesAt`: jawaban dikunci, tetapi PDF masih bisa diunduh. Batas unggah yang
   sebenarnya diatur dengan **menutup Google Form**. Waktu unduh tercatat di PDF.

Jam yang dipakai adalah jam server GitHub, bukan jam perangkat peserta.

## Konfigurasi: `soal/kuis.json`

```json
{
  "id": "tes-kemampuan-dasar",
  "title": "Tes Kemampuan Dasar — Desember 2026",
  "files": ["tkd-kalkulus.xml", "tkd-logika.xml", "tkd-statistika.xml"],
  "mode": "ujian",
  "opensAt": "2026-12-14T08:00:00+07:00",
  "closesAt": "2026-12-14T09:30:00+07:00",
  "formUrl": "https://forms.gle/…",
  "sandi": true
}
```

- `mode`: `"ujian"` (kunci jawaban tidak dikirim ke browser) atau `"latihan"` (ada tombol *Periksa*).
- `essayMode`: `"kertas"` (bawaan) atau `"ketik"` (peserta mengetik esai di halaman).
- `petunjuk`: daftar kalimat petunjuk tambahan yang ditampilkan di kotak Petunjuk.
- `sandi: true`: soal dienkripsi (AES-256). Sandi **tidak** ditulis di file mana pun,
  melainkan diberikan lewat variabel lingkungan saat membuat data.

## Mencoba di komputer sendiri (pratinjau)

```bash
npm install
npm run pratinjau    # buka http://localhost:5173
```

Semua ujian dibuka 30 detik setelah perintah dijalankan (durasinya sama dengan jadwal asli),
sandinya `pratinjau`. Data pratinjau disimpan di folder `pratinjau/` yang tidak di-commit, dan juga ditolak workflow GitHub, jadi tidak bisa terbit
tidak sengaja: jalankan `npm run soal` dengan sandi asli sebelum commit.

## Menyiapkan & menerbitkan soal

```bash
npm install
SANDI_TES_KEMAMPUAN_DASAR='sandi-rahasia-1' SANDI_TES_BIDANG='sandi-rahasia-2' npm run soal
npm run dev          # coba di http://localhost:5173
git add public/data && git commit -m "Soal ujian" && git push
```

Nama variabel: `SANDI_` + id kuis dalam huruf besar (`-` menjadi `_`).
Pakai sandi yang panjang dan tidak mudah ditebak; siapa pun bisa mengunduh file terenkripsinya.

**Yang di-commit ke GitHub hanya `public/data/` (terenkripsi).** File `soal/*.xml` di-*ignore*
agar soal asli tidak ikut terbit. Simpan cadangannya di tempat lain.

Penerbitan pertama: buat repo, push, lalu **Settings → Pages → Source: GitHub Actions**.
Situs: `https://<username>.github.io/<nama-repo>/`.

## Memeriksa situs setelah terbit

```bash
SANDI_TES_KEMAMPUAN_DASAR='…' SANDI_TES_BIDANG='…' npm run cek -- https://<username>.github.io/<nama-repo>/
```

Skrip ini membandingkan situs yang terbit dengan soal di komputer Anda: jadwal, tautan form,
enkripsi, kecocokan sandi, isi soal (harus sama persis dengan `soal/*.xml`), kunci jawaban
tidak ikut terbit, dan gambar. Semua harus ✓ sebelum tautan dibagikan ke peserta.

## Gladi (uji coba di situs asli)

Ujian `gladi` (4 soal contoh, `soal/gladi.xml`) terbuka 9 Des 2026 16.00–23.59 WIB dengan sandi
`SANDI_GLADI`. Alurnya: buka situs → sandi → kerjakan → unduh PDF → unggah ke form →
`npm run nilai -- gladi <folder>`. Setelah selesai: hapus entri `gladi` dari `soal/kuis.json`,
jalankan `npm run soal` lagi, commit, dan hapus respons uji di Google Form.

## Menyiapkan Google Form

- Satu form per ujian, dengan pertanyaan: Nama, Nomor peserta, dan **Unggah file**
  (batasi ke PDF, 1 file; untuk ujian esai, ukuran maksimum 10 MB atau lebih).
- Unggah file mewajibkan peserta **login akun Google**. Beri tahu peserta sebelum ujian.
- Tutup form (*Menerima respons: nonaktif*) beberapa menit setelah `closesAt`.

## Menilai lembar jawaban PDF secara otomatis

PDF lembar jawaban menyimpan data jawaban di dalamnya. Setelah ujian:

1. Di Google Drive, unduh folder unggahan form (zip), lalu ekstrak.
2. Jalankan:

```bash
npm run nilai -- tes-kemampuan-dasar ~/Unduhan/folder-unggahan hasil-tkd.csv
```

Hasilnya CSV (bisa dibuka di Excel/Sheets): nilai per soal, total, jawaban peserta,
tanda `terlambat` (diunduh setelah `closesAt`) dan `ganda` (unggah lebih dari sekali).
Kunci jawaban dibaca dari `soal/*.xml` di komputer Anda. Esai dinilai manual dari PDF scan.

## Keterbatasan

- Ini situs statis tanpa login: tidak bisa mencegah peserta bekerja sama atau membuka
  sumber lain. Pengawasan (mis. Zoom dengan kamera) tetap diperlukan.
- Jadwal buka hanya pengatur tampilan. Yang benar-benar melindungi soal adalah **sandi**.
- Peserta yang menghapus data browser atau berganti perangkat akan kehilangan jawaban
  yang belum diunduh sebagai PDF.
