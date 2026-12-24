# Panduan Kontribusi SyncThesis

Terima kasih telah berkontribusi pada **SyncThesis**. Agar riwayat repositori tetap rapi dan kualitas keluaran terjaga, ikuti standar di bawah ini.

## Standar Commit (Conventional Commits)

Gunakan format `type(scope): deskripsi singkat` dengan huruf kecil pada awal deskripsi:

- `feat(exporters): ...` untuk fitur baru pada exporter, UI, tema, atau gate.
- `fix(theme): ...` untuk perbaikan bug atau penyesuaian rasio kontras.
- `docs(prd): ...` untuk pembaruan dokumentasi di `/docs` atau `README.md`.
- `test(core): ...` untuk penambahan atau pembaruan uji Vitest.
- `ci(pages): ...` untuk perubahan GitHub Actions atau konfigurasi deploy.
- `chore(init): ...` untuk pemeliharaan dependensi atau tooling.

## Daftar Periksa Sebelum Pull Request

1. Pastikan `npm run typecheck` lolos tanpa error TypeScript.
2. Pastikan seluruh uji `npm run test` hijau (termasuk verifikasi XML Morph dan WCAG AA).
3. Pastikan `npm run build` selesai tanpa error bundler.
4. Pastikan teks antarmuka dan dokumentasi lolos aturan **Anti-Slop** (tanpa em dash, double hyphen, dan klise generik).
