# DESIGN.md — SyncThesis Design System Contract

Dokumen ini mengunci keputusan visual, tipografi, interaksi, dan aksesibilitas antarmuka SyncThesis agar tetap tenang, konsisten, dan bebas pola generik.

## 1. Filosofi Visual: Kertas di Atas Meja

Antarmuka harus diam dan netral; karya pengguna (slide dan laporan) yang menjadi pusat perhatian.

| Token | Nilai | Penggunaan |
| --- | --- | --- |
| `--desk-bg` | `#F4F4F5` | Latar meja ruang kerja |
| `--paper-bg` | `#FFFFFF` | Panel, kartu, kertas laporan A4, dialog |
| `--border` | `#E4E4E7` | Garis pemisah 1px antar panel dan input |
| `--text-primary` | `#18181B` | Teks utama, judul, isi dokumen |
| `--text-muted` | `#5F5F68` | Label sekunder, metadata, petunjuk |
| `--accent` | `#2447D8` | Tombol aksi utama, tab aktif, ring fokus keyboard |
| `--accent-hover` | `#1D3AB8` | Status hover tombol utama |

## 2. Tipografi & Skala

- **UI Sans:** `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif` (zero external font blocking).
- **Code Monospace:** `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` (hanya dipakai di dalam blok kode program).
- **Skala ukuran:** `12px` (metadata/label kecil), `13px` (kontrol & navigasi), `14px` (isi teks & input), `17-18px` (subjudul), `22-26px` (judul laporan).
- **Radius:** `6px` untuk kontrol (tombol, input), `8px` untuk kartu pilihan, `10px` untuk panel/kertas/dialog.
- **Spasi:** kelipatan `4px`.

## 3. Aturan Motion (Ringan & Bermakna)

1. **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (`ease-out`), bukan `linear`.
2. **Durasi:** `160ms` untuk dialog, `180ms` untuk crossfade tampilan, `280ms` untuk transisi Morph slide via View Transitions API.
3. **Press feedback:** tombol mengecil ke `scale(0.96)` saat ditekan lalu kembali cepat.
4. **Stagger:** jeda `40ms` per kartu hanya saat dialog muncul, tidak pernah saat pengguna mengetik.
5. **Reduced motion:** seluruh animasi otomatis dimatikan saat `prefers-reduced-motion: reduce` aktif.

## 4. Kontrak Aksesibilitas & Break UI

- Tautan **Lewati ke isi utama** tersedia sebagai elemen fokus pertama untuk pengguna keyboard.
- Setiap elemen interaktif menampilkan `:focus-visible` ring `#2447D8` yang jelas.
- Tombol `Escape` menutup dialog aktif; tombol panah kiri/kanan berpindah slide saat fokus di luar kolom input.
- Semua input wajib memiliki `<label>` eksplisit (bukan sekadar placeholder).
- Kanvas slide dirender pada koordinat tetap `960x540` dan diskalakan proporsional via `ResizeObserver` + `transform: scale()` agar tidak pernah terpotong pada lebar layar mana pun.
