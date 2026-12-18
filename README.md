# Standarisasi Coding — Tugas Pengujian & Integrasi

## Deskripsi
Project ini merupakan implementasi standarisasi coding melalui pengujian perangkat lunak menggunakan Jest, penerapan ESLint, Prettier, dan integrasi otomatis menggunakan GitHub Actions CI.

Project mencakup modul ShoppingCart dan User.

## Teknologi
- Node.js
- JavaScript
- Jest
- ESLint
- Prettier
- Git dan GitHub
- GitHub Actions

## Struktur Project

```text
Pertemuan-11/
├── src/
│   ├── ShoppingCart.js
│   └── User.js
├── tests/
│   ├── ShoppingCart.test.js
│   └── User.test.js
├── .github/
│   └── workflows/
│       └── ci.yml
├── eslint.config.js
├── package.json
├── package-lock.json
├── ANALISIS.md
└── README.md
```

## Cara Menjalankan

Install dependencies:

```bash
npm install
```

Menjalankan pengujian:

```bash
npm test
```

Menjalankan coverage:

```bash
npm run test:coverage
```

Menjalankan ESLint:

```bash
npm run lint
```

Memeriksa format Prettier:

```bash
npm run format:check
```

Memformat kode:

```bash
npm run format
```

## Hasil Pengujian

- Total pengujian: 25 test berhasil.
- ShoppingCart.js: 100% coverage.
- User.js: 100% coverage.
- ESLint: berhasil.
- Prettier: berhasil.

## Integrasi CI

GitHub Actions digunakan untuk menjalankan pemeriksaan kode dan pengujian secara otomatis melalui workflow CI.

## Kesimpulan

Project ini menerapkan standar pengembangan perangkat lunak melalui pengujian otomatis, pengukuran code coverage, pemeriksaan kualitas kode, konsistensi format, serta integrasi berkelanjutan menggunakan GitHub Actions.