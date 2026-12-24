# Kebijakan Keamanan SyncThesis

## Arsitektur Tanpa Backend (Zero-Server Privacy)

SyncThesis dijalankan 100% di sisi klien (browser):

- Seluruh penyusunan laporan `.docx`, `.md`, `.tex`, `.pdf`, dan `.pptx` Morph dieksekusi lokal di memori browser pengguna.
- Tidak ada berkas tugas, transkrip wawancara, atau kode praktikum yang diunggah ke server pihak ketiga milik SyncThesis.
- Pada mode **AI BYOK**, Gemini API Key pengguna hanya disimpan di `localStorage` browser lokal dan dikirim langsung ke endpoint resmi Google Generative Language API (`generativelanguage.googleapis.com`).

## Pelaporan Kerentanan

Jika Anda menemukan celah keamanan (misalnya XSS pada ekspor HTML cetak atau kebocoran token), silakan buka GitHub Security Advisory atau kirim laporan melalui halaman Issues repositori tanpa menyertakan kunci API asli.
