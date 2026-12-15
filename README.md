# `zhayyn.github.io` — Developer Portfolio

Website portofolio teknis statis yang cepat dan ringan untuk **M. Agus Hayyudin (`juru-maker.`)**, dibangun dengan **Vite + React + TypeScript + Tailwind CSS** dan dikonfigurasi untuk deployment otomatis ke **GitHub Pages** melalui GitHub Actions.

---

## Fitur Utama

- **Data-Driven Project Catalog:** Seluruh daftar proyek dibaca dari satu berkas JSON terstruktur (`src/data/projects.json`) lengkap dengan filter kategori (`Semua`, `Web`, `Infrastruktur`, `AI/Automation`), tag *tech stack*, dan metrik sorotan teknis.
- **Data Profil Terpusat:** Identitas, pengelompokan kapabilitas, riwayat linimasa teknis, dan tautan kontak dikelola terpusat di `src/data/profile.json`.
- **Dark Mode Minimalis & Responsif:** Desain bertema engineering berfokus kontras tinggi (`#090D16` / `#0F1624`) dan tipografi `Inter` + `JetBrains Mono`.
- **Auto-Deploy GitHub Pages:** Workflow `.github/workflows/deploy.yml` otomatis menjalankan `npm ci` + `npm run build` dan menayangkan hasil `dist/` setiap ada `push` ke branch `main`.

---

## Memperbarui Data Proyek & Profil

1. Edit [`src/data/projects.json`](src/data/projects.json) untuk menambah, mengubah urutan, atau menandai proyek `flagship`.
2. Edit [`src/data/profile.json`](src/data/profile.json) untuk memperbarui ringkasan profil, kapabilitas, linimasa, serta tautan kontak (`github`, `linkedin`, `email`).

---

## Prasyarat & Menjalankan Lokal

```bash
npm install
npm run dev      # Mode pengembangan lokal (http://localhost:5173)
npm run build    # Type-check TypeScript & build produksi ke dist/
npm run preview  # Pratinjau hasil build produksi
```

---

## Lisensi

Proyek ini dirilis di bawah lisensi [MIT](LICENSE).
