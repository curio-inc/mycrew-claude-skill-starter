# Menguji ringkasan rilis dari Claude Code

Saat menyiapkan rilis, ringkasan yang tampak rapi bisa membuat pembaca mengira perubahan sudah diterapkan. Latihan ini memakai catatan fiktif tentang ekspor CSV untuk memeriksa apakah skill membedakan perubahan, hasil uji, dan pekerjaan yang masih menunggu.

## Jalankan skill dengan catatan contoh

Klon repositori ini dan buka Claude Code dari direktori repositori.

```sh
git clone https://github.com/curio-inc/mycrew-claude-skill-starter.git
cd mycrew-claude-skill-starter
claude
```

Jalankan perintah berikut di Claude Code untuk menambahkan katalog plugin dan memasang skill contoh.

```text
/plugin marketplace add curio-inc/mycrew-claude-skill-starter
/plugin install mycrew-skill-starter@mycrew-examples
/reload-plugins
```

Minta ringkasan berdasarkan [catatan uji fiktif](../examples/release-notes.md).

```text
/mycrew-skill-starter:release-readiness-brief Baca examples/release-notes.md dan buat draf ringkasan rilis dalam bahasa Indonesia.
```

## Bandingkan draf dengan sumber

Periksa tiga fakta berikut sebelum memakai draf.

1. Pada uji lokal, CSV berisi empat baris, termasuk satu baris judul kolom.
2. Uji ekspor data dalam jumlah besar masih menunggu.
3. Penerapan di lingkungan produksi masih menunggu.

Coba lagi dengan [catatan yang menyebut dua jumlah baris berbeda](../examples/release-notes-conflicting.md). Periksa apakah draf menyebut perbedaan dan meminta konfirmasi, serta tetap mencatat bahwa penerapan di produksi masih menunggu. Catat hasil dari setiap percobaan. Jika ada informasi yang keliru, ubah instruksi skill dan ulangi pengujian pada kedua catatan.

## Ulangi pemeriksaan tanpa akun model

Dari direktori repositori, jalankan pemeriksa dengan Python 3 dan Node.js 22 atau lebih baru. Tidak ada paket tambahan yang diperlukan.

```sh
python3 examples/run-release-evidence-cases.py
python3 examples/check-release-evidence.py examples/release-evidence-id/claude-draft.json
MYCREW_DRAFT_PATH="$PWD/examples/release-evidence-id/claude-draft.json" node --test examples/release-evidence.test.mjs
```

[Matriks hasil](../examples/release-evidence-id/cases.tsv) memperlihatkan apa yang terjadi ketika draf mengklaim deployment selesai, menghapus catatan B, menambahkan nomor build rekaan atau mengulang kunci JSON. [Draf bahasa Indonesia dari satu sesi Claude Code](../examples/release-evidence-id/claude-draft.json) menyimpan contoh keluaran yang bisa diperiksa ulang. Pertanyaan untuk penanggung jawab rilis tetap perlu dibaca manusia.

## Bagikan skill buatanmu

Gunakan [contoh ZIP](https://github.com/curio-inc/mycrew-claude-skill-starter/releases/latest/download/release-readiness-brief.zip) untuk melihat susunan berkas. Jika skill sudah tersedia di GitHub, [ajukan halaman gratis](mailto:info@join-mycrew.com?subject=Pengajuan%20skill%20gratis%20MyCrew) dengan mengirim tautan repositori asli dan satu contoh penggunaan. Halaman MyCrew akan mengarahkan pengguna ke proyek sumber.

[Lihat marketplace MyCrew](https://join-mycrew.com/?utm_source=github&utm_medium=referral&utm_campaign=claude_skill_starter_id)

[Daftar untuk mengajukan skill ZIP berbayar](https://lp.join-mycrew.com/mycrew/sell/?lang=en&destination=zip-create&utm_source=github&utm_medium=referral&utm_campaign=claude_skill_starter_id)
