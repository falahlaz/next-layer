# Setup Next Layer

## Runtime dan Remotion

Siapkan Git, Codex, Node.js 22 atau lebih baru, serta `ffmpeg` dan `ffprobe`. Di Debian atau Ubuntu, paket `ffmpeg` menyediakan kedua perintah. Di macOS, pasang dengan `brew install ffmpeg`.

```sh
# Jika menggunakan nvm, jalankan dari root repo.
nvm install
nvm use

npm run preflight
npm run install:pilot
npm run browser:pilot
```

`.nvmrc` menentukan versi Node yang dipakai untuk setup ini. `install:pilot` memakai lockfile Remotion. `browser:pilot` menyiapkan Chrome Headless Shell untuk render. Jika library browser belum tersedia di Linux, lihat daftar paket distro di [panduan Remotion](https://www.remotion.dev/docs/docker).

## ElevenLabs dan Pexels

Buka repo tepercaya ini di Codex agar konfigurasi `.codex/config.toml` aktif. Untuk Codex CLI, jalankan `codex mcp list` dari root repo. Login ke workspace ElevenLabs melalui `codex mcp login elevencreative` jika server meminta autentikasi. Di Codex Desktop, plugin ElevenLabs yang sudah terhubung juga bisa dipakai untuk narasi dan musik. [Dokumentasi ElevenCreative MCP](https://elevenlabs.io/docs/eleven-creative/mcp)

Untuk pencarian footage, salin `.env.example` ke `.env` dan isi `PEXELS_API_KEY` secara lokal. `ELEVENLABS_API_KEY` opsional untuk API langsung. MCP ElevenCreative memakai OAuth. Estimasikan biaya sebelum menjalankan generasi berbayar.

## Materi episode lokal

Untuk membuka pilot di perangkat baru, ekstrak `Next_Layer_Codex_Starter_Kit.zip` di folder sementara. Salin isi folder `next-layer-studio` ke root checkout dengan opsi skip untuk file yang sudah ada, agar versi skill dan setup terbaru tetap dipakai. Untuk macOS atau Linux, jalankan dari root checkout dengan path ZIP yang sesuai:

```sh
kit_dir=$(mktemp -d)
unzip -q /path/to/Next_Layer_Codex_Starter_Kit.zip -d "$kit_dir"
cp -an "$kit_dir/next-layer-studio/." .
```

Setelah materi lokal tersedia:

```sh
npm run check:config
npm run studio:pilot
npm run preview:pilot
npm run qc:video -- episodes/001-ai-gold-rush/opening/out/opening-preview.mp4
```

`npm run check:pilot` memeriksa kesiapan aset produksi. Baca `docs/HANDOFF.md` dari kit untuk detail take narasi dan status aset. Preview dapat memakai ilustrasi dan musik draft saat aset masih kurang. Jalankan `npm run final:pilot` setelah aset produksi lengkap dan review dicatat di `QC-APPROVED.md`.
