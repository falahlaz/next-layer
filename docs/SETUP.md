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

## Workflow motion dengan beberapa tool

Cut 5:30 diuji di Linux dengan Node.js sesuai `.nvmrc`, Chrome atau Chrome Headless Shell, dan FFmpeg dengan encoder H.264 (`libx264`) serta AAC. Gunakan versi berikut untuk mereproduksi setup yang diuji.

| Kebutuhan | Versi yang diuji |
| --- | --- |
| Footage dengan overlay | HyperFrames 0.10.9 dan GSAP 3.15.1 |
| Diagram dan grafik angka | Motion Canvas 3.17.2, Vite 5.4.21, dan Playwright Core 1.65.2 untuk render lewat browser |
| Karakter dan ilustrasi | Mografy 0.1.4 |
| Style frame dan layer karakter | Blender 4.5.17 LTS dengan Grease Pencil dan Krita 5.3.5 |

Kalau proyek motion sudah dipindahkan bersama `package.json` dan `package-lock.json`, jalankan `npm ci --ignore-scripts` dari folder proyek. Untuk menyiapkan paket yang sama dari checkout baru, jalankan dari root repo.

```sh
motion_dir="$PWD/.cache/motion-tools"
mkdir -p "$motion_dir"
npm --prefix "$motion_dir" install --save-exact --ignore-scripts \
  hyperframes@0.10.9 gsap@3.15.1 mografy@0.1.4 \
  @motion-canvas/2d@3.17.2 @motion-canvas/core@3.17.2 \
  @motion-canvas/ui@3.17.2 @motion-canvas/vite-plugin@3.17.2 \
  vite@5.4.21 playwright-core@1.65.2
npm --prefix "$motion_dir" ls --depth=0
```

- Pasang Chrome untuk render lokal. Jika perlu menunjuk ke executable tertentu, pakai `HYPERFRAMES_BROWSER_PATH` untuk HyperFrames dan `MOGRAFY_BROWSER` untuk Mografy. Untuk render Motion Canvas dengan Playwright Core, arahkan `executablePath` ke Chrome lokal. `MOGRAFY_FFMPEG` bisa menunjuk ke FFmpeg yang sudah terpasang. [HyperFrames](https://hyperframes.heygen.com/quickstart) · [Motion Canvas](https://motioncanvas.io/docs/quickstart/) · [Konfigurasi Mografy](https://github.com/mografy/mografy/blob/main/docs/configuration.md)
- Untuk membuat atau merevisi karakter, unduh Blender dan Krita untuk sistem operasi dan arsitektur perangkat. Simpan sumber Grease Pencil sebagai `.blend` dan hasil finishing berlayer sebagai `.kra`. [Arsip Blender 4.5 LTS](https://download.blender.org/release/Blender4.5/) · [Unduhan Krita](https://krita.org/en/download/)
- Simpan proyek motion, sumber ilustrasi, footage, dan audio episode di salinan lokal saat pindah perangkat. Repo publik menyediakan skill dan setup. Render satu shot uji untuk mengecek browser, font, warna, dan encoding di perangkat baru sebelum merender cut panjang.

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
