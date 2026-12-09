// Halaman "Petunjuk Peserta" (#/petunjuk).
import type { QuizMeta } from "./types.ts";

// ---- Data pengawasan Zoom ----
const ZOOM = {
  url: "https://itb-ac-id.zoom.us/j/96051828500?pwd=k3mc3g54rl7jO66ylxqDTgxzz8mpS5.1",
  id: "960 5182 8500",
  passcode: "584754",
};

// Kode bidang untuk nama file jawaban Tes Bidang
const BIDANG = [
  ["PD", "Persamaan Diferensial"],
  ["AG", "Analisis dan Geometri"],
  ["MDK", "Matematika Diskrit dan Kombinatorika"],
  ["ALJ", "Aljabar"],
  ["STAT", "Statistika"],
];

// ---- Ilustrasi posisi duduk (dari sudut pandang kamera Zoom) ----
const SKIN = "#e8c3a0", SHIRT = "#4a6c9b", HAIR = "#3b2f2a", DESK = "#c9a77c", LAPTOP = "#9aa3ad";

const panel = (body: string) =>
  `<svg viewBox="0 0 220 150" role="img" xmlns="http://www.w3.org/2000/svg"><rect width="220" height="150" rx="8" fill="#eef1f5"/>${body}</svg>`;

// Benar: kamera di samping-depan → wajah, tangan, dan kertas terlihat
const sideOk = panel(`
  <rect x="10" y="112" width="200" height="9" rx="2" fill="${DESK}"/>
  <line x1="52" y1="124" x2="52" y2="148" stroke="#6b5440" stroke-width="5"/>
  <path d="M40 70 Q36 100 44 122 L74 122 Q78 98 72 70 Z" fill="${SHIRT}"/>
  <circle cx="60" cy="50" r="16" fill="${SKIN}"/>
  <path d="M44 48 Q46 30 62 32 Q76 34 76 46 Q70 38 58 40 Q50 42 44 48 Z" fill="${HAIR}"/>
  <path d="M66 80 Q86 96 108 106" stroke="${SHIRT}" stroke-width="9" fill="none" stroke-linecap="round"/>
  <circle cx="112" cy="107" r="5" fill="${SKIN}"/>
  <rect x="96" y="107" width="46" height="5" fill="#fff" stroke="#bbb" stroke-width="1"/>
  <line x1="108" y1="100" x2="118" y2="110" stroke="#1d3f8f" stroke-width="2.5" stroke-linecap="round"/>
  <rect x="150" y="107" width="50" height="5" rx="1" fill="${LAPTOP}"/>
  <polygon points="196,107 206,66 211,67 201,108" fill="#5f6873"/>`);

// Salah: kamera tepat di depan, terhalang laptop → tangan & kertas tidak terlihat
const frontBad = panel(`
  <rect x="10" y="118" width="200" height="9" rx="2" fill="${DESK}"/>
  <path d="M66 112 Q70 74 110 72 Q150 74 154 112 Z" fill="${SHIRT}"/>
  <circle cx="110" cy="52" r="18" fill="${SKIN}"/>
  <path d="M92 50 Q94 30 110 30 Q126 30 128 50 Q122 40 110 40 Q98 40 92 50 Z" fill="${HAIR}"/>
  <rect x="50" y="74" width="120" height="46" rx="4" fill="${LAPTOP}"/>
  <circle cx="110" cy="97" r="5" fill="#c3c9d0"/>`);

// Salah: kamera di belakang → wajah tidak terlihat
const backBad = panel(`
  <rect x="10" y="112" width="200" height="9" rx="2" fill="${DESK}"/>
  <rect x="140" y="80" width="56" height="34" rx="3" fill="#5f6873"/>
  <rect x="144" y="84" width="48" height="26" rx="2" fill="#dfe6f0"/>
  <path d="M58 150 Q60 92 100 86 Q140 92 142 150 Z" fill="${SHIRT}"/>
  <circle cx="100" cy="64" r="22" fill="${HAIR}"/>`);

const fig = (svg: string, ok: boolean, text: string) =>
  `<figure class="pose ${ok ? "ok" : "bad"}">${svg}<figcaption><span class="mark">${ok ? "✓" : "✗"}</span>${text}</figcaption></figure>`;

const time = (iso?: string) =>
  iso ? new Date(iso).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" }) : "";
const day = (iso?: string) =>
  iso ? new Date(iso).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }) : "";

export function petunjukHtml(list: QuizMeta[]): string {
  const tkd = list.find((q) => q.id === "tes-kemampuan-dasar");
  const tb = list.find((q) => q.id === "tes-bidang");
  const link = (q: QuizMeta | undefined, text: string) => (q ? `<a href="#/kuis/${q.id}">${text}</a>` : text);
  const form = (q: QuizMeta | undefined, text: string) =>
    q?.formUrl ? `<a href="${q.formUrl}" target="_blank" rel="noopener">${text}</a>` : text;
  const site = location.href.split("#")[0];

  return `
<h1>Petunjuk Pengerjaan Ujian</h1>
<p class="lead">Seleksi Masuk Program Doktor (S3) Matematika ITB — Desember 2026</p>
<p>Ujian dilaksanakan secara <b>daring</b> dengan pengawasan melalui <b>Zoom</b>. Bacalah petunjuk ini sampai selesai sebelum hari ujian.</p>

<h2>Jadwal — ${day(tkd?.opensAt) || "Kamis, 10 Desember 2026"}</h2>
<table class="jadwal">
  <tr><th>Waktu (WIB)</th><th>Ujian</th><th>Cara mengerjakan</th></tr>
  <tr><td>${time(tkd?.opensAt)}–${time(tkd?.closesAt)}</td><td>${link(tkd, "Tes Kemampuan Dasar")}<br><small>Kalkulus · Logika Matematika dan Teori Himpunan · Statistika</small></td>
      <td>Langsung di halaman soal (pilihan ganda, isian, pencocokan). Hasilnya diunduh sebagai PDF lalu diunggah ke Google Form.</td></tr>
  <tr><td>${time(tb?.opensAt)}–${time(tb?.closesAt)}</td><td>${link(tb, "Tes Bidang")}<br><small>esai, pilih 2 bidang</small></td>
      <td>Ditulis tangan di kertas, dipindai (scan) menjadi satu PDF, lalu diunggah ke Google Form.</td></tr>
</table>

<h2>Pengawasan melalui Zoom</h2>
<div class="zoom">
  <div><b>Tautan:</b> <a href="${ZOOM.url}" target="_blank" rel="noopener">${ZOOM.url}</a></div>
  <div><b>Meeting ID:</b> ${ZOOM.id}</div>
  <div><b>Passcode:</b> ${ZOOM.passcode}</div>
</div>
<ul>
  <li>Masuk ke Zoom paling lambat <b>15 menit sebelum ujian dimulai</b>.</li>
  <li>Ganti nama tampilan Zoom menjadi <b>Nomor peserta – Nama lengkap</b>.</li>
  <li>Kamera harus <b>menyala selama ujian berlangsung</b>, termasuk saat memindai dan mengunggah jawaban. Matikan mikrofon kecuali diminta pengawas.</li>
  <li><b>Sandi soal</b> untuk setiap ujian diumumkan pengawas di Zoom saat ujian dimulai.</li>
</ul>

<h2>Hal-hal yang harus dipersiapkan</h2>
<ol>
  <li><b>Laptop</b> untuk membuka halaman soal, dan <b>HP/laptop kedua</b> untuk mengikuti Zoom.</li>
  <li><b>Atur posisi duduk dan kamera Zoom</b> sehingga wajah, kedua tangan, dan kertas jawaban terlihat oleh pengawas. Letakkan kamera (HP kedua) di samping depan, bukan tepat di depan atau di belakang Anda.
    <div class="poses">
      ${fig(sideOk, true, "Benar: wajah, tangan, dan kertas terlihat")}
      ${fig(frontBad, false, "Salah: tangan dan kertas tertutup laptop")}
      ${fig(backBad, false, "Salah: wajah tidak terlihat")}
    </div>
  </li>
  <li><b>Kertas kosong ukuran A4 sebanyak 5–8 lembar</b> untuk Tes Bidang. Tulis <b>nama dan nomor peserta di pojok kanan atas setiap lembar</b>.</li>
  <li><b>Alat tulis:</b> pulpen bertinta hitam atau biru.</li>
  <li><b>Akun Google</b> yang sudah login di laptop. Google Form untuk mengunggah file mewajibkan login.</li>
  <li><b>Aplikasi pemindai</b> di HP (misalnya fitur <i>Pindai</i> di Google Drive, atau Adobe Scan) yang sudah dicoba sebelumnya, untuk mengubah lembar jawaban menjadi PDF.</li>
  <li>Koneksi internet yang stabil, serta daya baterai/charger untuk kedua perangkat.</li>
</ol>

<h2>Sebelum hari ujian</h2>
<ul>
  <li>Buka halaman soal di laptop yang akan dipakai: <a href="${site}">${site}</a>. Gunakan Google Chrome, Microsoft Edge, atau Firefox versi terbaru.</li>
  <li>Sebelum jam ujian, halaman hanya menampilkan hitung mundur. Soal tidak dapat dibuka sebelum waktunya.</li>
  <li>Pastikan Anda dapat membuka kedua Google Form dengan akun Google Anda.</li>
</ul>

<h2>Tes Kemampuan Dasar (${time(tkd?.opensAt)}–${time(tkd?.closesAt)} WIB)</h2>
<ol>
  <li>Buka ${link(tkd, "Tes Kemampuan Dasar")} di halaman soal. Saat waktu ujian tiba, masukkan <b>sandi</b> yang diumumkan pengawas.</li>
  <li>Isi <b>nama lengkap</b> dan <b>nomor peserta</b>.</li>
  <li>Kerjakan semua soal di halaman. Jawaban <b>tersimpan otomatis</b> di browser. Jangan menghapus data browser atau berpindah perangkat selama ujian.</li>
  <li>Sebelum waktu habis, tekan <b>Unduh lembar jawaban (PDF)</b>. Setelah waktu habis jawaban terkunci, tetapi PDF masih bisa diunduh.</li>
  <li>Unggah file PDF tersebut ke ${form(tkd, "Google Form Tes Kemampuan Dasar")}. Jangan mengubah nama file.</li>
</ol>

<h2>Tes Bidang (${time(tb?.opensAt)}–${time(tb?.closesAt)} WIB)</h2>
<ol>
  <li>Buka ${link(tb, "Tes Bidang")} dan masukkan <b>sandi</b> yang diumumkan pengawas (berbeda dengan sandi Tes Kemampuan Dasar).</li>
  <li>Kerjakan soal dari <b>2 bidang</b>. <b>Salah satunya harus bidang yang menaungi topik penelitian S3 Anda.</b></li>
  <li>Tulis jawaban tangan di kertas A4. Pada <b>setiap lembar</b> tuliskan di pojok kanan atas: nama, nomor peserta, kedua bidang yang dipilih, dan nomor halaman. Tulis <b>nomor soal</b> (sesuai nomor di halaman soal) pada setiap jawaban.</li>
  <li>Saat waktu habis, berhenti menulis. Pindai <b>semua lembar</b> secara berurutan menjadi <b>satu file PDF</b>, pastikan tulisan terbaca jelas.</li>
  <li>Beri nama file dengan format <b><code>TB-KODE1-KODE2-Nama.pdf</code></b>, menggunakan kode bidang berikut:
    <table class="kode"><tr><th>Kode</th><th>Bidang</th></tr>
      ${BIDANG.map(([k, n]) => `<tr><td><code>${k}</code></td><td>${n}</td></tr>`).join("")}
    </table>
    Contoh: peserta bernama Budi Santoso yang mengerjakan Persamaan Diferensial dan Statistika → <code>TB-PD-STAT-Budi Santoso.pdf</code>
  </li>
  <li>Unggah file PDF ke ${form(tb, "Google Form Tes Bidang")} sesuai batas waktu yang diumumkan pengawas.</li>
</ol>

<h2>Jika terjadi kendala</h2>
<ul>
  <li>Jika koneksi terputus, segera masuk kembali ke Zoom dan halaman soal. Jawaban Tes Kemampuan Dasar yang sudah diisi tetap tersimpan di browser laptop yang sama.</li>
  <li>Sampaikan kendala kepada pengawas melalui fitur <i>Chat</i> di Zoom.</li>
</ul>

<p class="print-hide"><button onclick="window.print()">Cetak / simpan sebagai PDF</button></p>
`;
}
