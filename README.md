# 🌦️ Cuaca Indonesia

Dashboard satu halaman untuk melihat prakiraan cuaca kota dan kabupaten di Indonesia, dengan grafik interaktif per jam hingga 7 hari.

🔗 **Live demo:** https://weather-dashboard-mocha-zeta.vercel.app/

![screenshot desktop](docs/screenshot_dasboard.jpeg)

## ✨ Fitur
- 🔎 Pencarian kota/kabupaten dengan autocomplete (lokal, tanpa request jaringan), bisa dicari berdasarkan nama provinsi
- 📈 Line chart interaktif: suhu, peluang hujan, dan kecepatan angin
- 🗓️ Rentang 24 jam (mulai jam sekarang) atau 7 hari
- ⌨️ Tab dan tooltip chart bisa dioperasikan dengan keyboard
- 🌡️ Kartu kondisi saat ini dan strip prakiraan harian (min/max)
- ⏳ Loading skeleton tanpa layout shift, error state dengan tombol coba lagi, dan empty state
- 📱 Responsif untuk mobile dan desktop
- 💾 Kota dan pengaturan chart tersimpan setelah refresh (localStorage)

## 🚀 Cara menjalankan
Butuh Node.js 20+ dan pnpm.
```bash
pnpm install
pnpm dev        # development di http://localhost:5173
pnpm build      # build production ke folder dist/
pnpm preview    # menjalankan hasil build di http://localhost:4173
```

## 🛠️ Tech stack & alasan
| Layer | Pilihan | Alasan |
|---|---|---|
| Build | Vite | Dev server cepat dan build static yang mudah di-deploy |
| UI | React + TypeScript | Tipe ketat untuk respons API, typo nama field langsung ketahuan saat coding |
| Styling | Tailwind CSS v4 + shadcn/ui | Komponen aksesibel (Command, Tabs) yang kodenya ada di project sehingga bisa diubah |
| Server state | TanStack Query | Cache per kota (`staleTime` 10 menit), retry, status loading/error, dan pembatalan request lama lewat `AbortSignal` |
| UI state | Zustand + `persist` | Kota terpilih dan pengaturan chart dipakai banyak komponen tanpa prop drilling. Data cuaca sengaja **tidak** disimpan di sini karena itu server state milik React Query |
| Chart | Recharts | API berbasis komponen, responsif, dan punya `accessibilityLayer` untuk navigasi keyboard |
| Deploy | Vercel | Hosting static gratis, deploy otomatis setiap push ke `main` |

## 📊 Sumber data
- **Cuaca:** [Open-Meteo](https://open-meteo.com/) (CC BY 4.0), tanpa API key. Memakai `timezone=auto` sehingga jam otomatis sesuai WIB / WITA / WIT kota. Respons berupa array paralel yang diubah menjadi array of objects di `src/api/forecast.ts`.
- **Daftar kota:** [wilayah.json](https://github.com/bagussatoto/BMKG-commit/blob/main/cuaca/wilayah.json), disimpan di `src/data/cities.json` (tidak di-fetch saat runtime) dan dibersihkan di `src/lib/cities.ts`:
  - Membuang baris placeholder dan pelabuhan (hanya nama berawalan "Kota" / "Kab.")
  - Dedupe kab/kota yang muncul berkali-kali per kecamatan, berdasarkan slug
  - Mengubah `lat`/`lon` dari string ke number
  - Merapikan nama provinsi (`JawaBarat` → `Jawa Barat`, `DKIJakarta` → `DKI Jakarta`)
  - Memperbaiki typo "Makasar" → "Makassar"

## ⚠️ Keterbatasan data
- Koordinat adalah **titik pusat** kab/kota, sehingga cuaca di wilayah yang luas (misalnya kabupaten pegunungan) bisa berbeda dari yang ditampilkan.
- Pengelompokan provinsi Papua masih memakai pembagian **sebelum pemekaran 2022** (misalnya Merauke tercatat di "Papua", bukan "Papua Selatan").
- Kode cuaca WMO disederhanakan menjadi beberapa kategori (cerah, berawan, gerimis, hujan, badai petir, dll.).
- Data prakiraan berasal dari model cuaca Open-Meteo, bukan dari BMKG.

## 📁 Struktur folder
```
src/
  api/forecast.ts          # fetch Open-Meteo + tipe + transformasi data
  components/              # CitySearch, CurrentCard, ForecastChart, MetricTabs, DailyStrip, state components
  components/ui/           # komponen shadcn/ui
  data/cities.json         # data wilayah mentah
  hooks/useForecast.ts     # React Query hook
  lib/cities.ts            # cleaning + pencarian kota
  lib/metrics.ts           # konfigurasi metrik chart
  lib/weatherCode.ts       # kode WMO → label + ikon
  lib/format.ts            # format jam & hari (tanpa konversi zona waktu)
  store/                   # Zustand store (kota, pengaturan chart)
```

## 📈 Lighthouse
![screenshot hasil Lighthouse](docs/lighthouse_weatherDashboard.png)