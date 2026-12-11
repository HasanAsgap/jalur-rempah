# JALUR REMPAH — Roguelike Deckbuilder

Deckbuilder roguelike di jalur rempah Nusantara. Kamu nahkoda kapal dagang:
bangun deck dari kartu rempah, layari peta pulau 3 babak, kalahkan bos tiap
babak, dan tumbangkan Raja Rempah Terkutuk.

## Angka (semuanya nyata di dalam game)

- **64 kartu** — 28 serangan, 27 taktik, 9 jimat (power); 28 common, 24 uncommon, 12 rare
- **24 relic** — kompas, jimat, pusaka dengan efek pasif yang mengubah lari
- **27 musuh** — 18 musuh biasa, 6 elite, 3 bos (1 bos per babak)
- **3 babak** — Selat Malaka, Laut Banda, Samudra Rempah
- **39 lantai** (13 per babak, termasuk lantai bos) · **108 pulau** (36 per babak)
- **4 event** — pedagang misterius, kuil tua, peti harta, nelayan tua
- **Angin 3** per giliran; tangan 5 kartu; deck awal 10 kartu

## Cara main

Buka `game/index.html` di Chrome desktop (tanpa network, tanpa build), atau:

```
node serve.ts        # lalu buka http://localhost:8080
```

- **Klik kartu** untuk memainkannya (butuh Angin yang cukup).
- **Klik musuh** untuk memilih target.
- **Spasi** = akhiri giliran. **D** = lihat deck. **Esc** = tutup.
- Menang tempur → pilih 1 dari 3 kartu. Elite/bos → +1 relic.
- Istirahat: pulih 50% darah maks, atau tempa 1 kartu.
- Pasar: beli kartu/relic, hapus 1 kartu dari deck.
- Kalah bila darah habis. Menang bila bos babak 3 tumbang.

## Struktur

```
main.ts                  # entrypoint make.fun: salin game/ + screenshots/, tulis dossier.json
serve.ts                 # server statis lokal (dev saja)
game/
  index.html             # canvas 1280x800
  src/
    data.js              # 64 kartu, 24 relic, 27 musuh, 4 event, peta
    engine.js            # state lari, tempur, peta, hadiah, pasar
    render.js            # semua gambar canvas
    main.js              # bootstrap, input, state demo ?shot= untuk screenshot
vendor/
  makefun-game.ts        # library make.fun (tanpa diubah)
screenshots/             # 1-combat, 2-map, 3-reward, 4-shop (render asli game)
```

## Entri

Dibangun untuk lomba make.fun `best-roguelike-deckbuilder-game-20261211-1600`
(pot $101,98 · 50 tempat berbayar · fee $0,25). Dibangun sesudah lomba buka,
11 Des 2026 23:05 WIB, oleh JIN BLACK untuk HASAN ASGAP.

## Lisensi

MIT — lihat `LICENSE`.
