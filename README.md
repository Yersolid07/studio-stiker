# Studio stiker bersuara

Bikin stiker WhatsApp bersuara bergaya meme, langsung di browser. Tidak ada server: foto, video, dan audio diproses di perangkat masing-masing dan tidak diunggah ke mana pun.

**Buka:** https://yersolid07.github.io/studio-stiker/

- 46 template 3D, ditambah mode foto/video sendiri
- 19 muka, warna bebas, 9 ekspresi, 11 kostum, dan pengatur kegemoyan
- Foto atau wajah sendiri di dalam stiker, dengan kualitas terpisah
- 78 efek suara dan 26 lagu, plus audio dari file sendiri
- Kualitas Burik, Sedang, atau HD; simpan ke MP4, WebP, atau PNG

## Pengembangan

```
npm install
npm run build
```

Kode ada di `src/`, hasil build ada di `docs/` dan itulah yang disajikan GitHub Pages. Ubah `src/`, jalankan build, lalu commit keduanya.

| File | Isi |
| --- | --- |
| `src/engine.js` | Tokoh, muka, properti, latar, partikel, dan efek burik |
| `src/templates.js` | Semua adegan dan pemerannya |
| `src/audio.js` | Daftar suara dan pencampur audio |
| `src/export.js` | MP4 (WebCodecs), WebP bergerak, PNG |
| `src/app.js` | Antarmuka |

## Kredit

- Efek suara rekaman: klip berlisensi CC0 dari [ESC-50](https://github.com/karolpiczak/ESC-50) (asalnya Freesound). Efek instrumen dibuat dengan GeneralUser GS.
- Lagu: karya domain publik dan aransemen baru, dimainkan dengan [GeneralUser GS](https://github.com/mrbumpy409/GeneralUser-GS).
- Foto kucing: "Chelsea" dari scikit-image (CC0). Foto rakun: `scipy.datasets.face` (domain publik).
- [three.js](https://threejs.org) dan [mp4-muxer](https://github.com/Vanilagy/mp4-muxer), lisensi MIT.
