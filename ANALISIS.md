
# Analisis Kasus: Tim dengan 15 Developer

## 1. Identifikasi Masalah

Berdasarkan skenario, terdapat 15 developer yang melakukan commit langsung ke branch `main`. Tim belum menerapkan CI/CD, memiliki test coverage sebesar 25%, dan mengalami bug production setiap minggu.

### Masalah Utama

| No. | Masalah | Dampak |
|---|---|---|
| 1 | Tidak ada branch strategy | Konflik merge dan branch main sering rusak. |
| 2 | Tidak ada code review | Kode berkualitas rendah dapat masuk ke project. |
| 3 | Tidak ada CI/CD | Bug tidak terdeteksi sebelum masuk production. |
| 4 | Test coverage hanya 25% | Banyak kesalahan dan regresi tidak terdeteksi. |
| 5 | Tidak ada quality gate | Tidak terdapat standar minimum kualitas kode. |

### Akar Masalah

Akar masalah utama adalah kurangnya standarisasi proses integrasi kode. Semua developer bekerja tanpa aturan yang jelas mengenai proses pengembangan, pemeriksaan, pengujian, dan penggabungan kode.

## 2. Standar yang Harus Diterapkan Pertama

### Prioritas 1 (Minggu 1–2): Branch Protection dan Code Review

Alasan: Mengurangi risiko kerusakan branch main akibat perubahan kode yang tidak diperiksa.

Aksi:
- Mengaktifkan branch protection pada branch main.
- Mewajibkan minimal satu reviewer sebelum pull request digabungkan.
- Melarang commit langsung ke branch main.

### Prioritas 2 (Minggu 3–4): Continuous Integration (CI)

Alasan: Mendeteksi kesalahan build dan kegagalan pengujian lebih awal.

Aksi:
- Membuat pipeline CI menggunakan GitHub Actions.
- Menjalankan pemeriksaan lint.
- Menjalankan unit test secara otomatis.

### Prioritas 3 (Minggu 5–8): Meningkatkan Test Coverage

Alasan: Coverage tidak dapat langsung meningkat dari 25% menjadi 80% dalam waktu singkat.

Aksi:
- Meningkatkan coverage sebesar 10% setiap dua minggu.
- Menambahkan unit test pada fitur baru.
- Memprioritaskan pengujian pada modul yang paling kritis.

### Prioritas 4 (Minggu 9–12): Quality Gate dan Continuous Delivery

Alasan: Memastikan kualitas kode tetap terjaga dan proses deployment lebih konsisten.

Aksi:
- Menetapkan batas minimum test coverage pada CI.
- Membuat CI gagal jika coverage berada di bawah batas yang ditentukan.
- Mengatur deployment otomatis ke lingkungan staging.
- Melengkapi dokumentasi standar pengembangan.

## 3. Roadmap Implementasi 3 Bulan

### Bulan 1 — Fondasi
- Mengaktifkan branch protection pada main.
- Menerapkan conventional commits.
- Mewajibkan pull request dan satu reviewer.
- Membuat CI dasar untuk lint dan test.
- Melakukan sosialisasi standar kepada tim.

### Bulan 2 — Peningkatan
- Meningkatkan test coverage menjadi 50%.
- Mewajibkan unit test untuk fitur baru.
- Mengatur coverage reporting menggunakan Codecov.
- Memulai penerapan code review checklist.
- Melakukan refactoring pada lima modul paling kritis dengan bantuan test.

### Bulan 3 — Otomasi Penuh
- Meningkatkan coverage menjadi minimal 70%.
- Mengaktifkan quality gate pada CI.
- Mengatur continuous delivery ke staging secara otomatis.
- Melengkapi dokumentasi standar.
- Melakukan retrospective dan mengukur jumlah bug production.

## 4. Metrik Keberhasilan

| Metrik | Kondisi Awal | Target 3 Bulan |
|---|---:|---:|
| Test coverage | 25% | ≥70% |
| Bug production per minggu | Sekitar 5 | ≤1 |
| Waktu merge pull request | Belum diketahui | <1 hari |
| Branch main rusak per bulan | Belum diketahui | 0 |
| Waktu code review | Belum diketahui | <4 jam |

## 5. Kesimpulan

Penerapan standarisasi penggunaan Git, code review, CI/CD, dan unit testing sangat penting bagi tim yang terdiri dari 15 developer. Perbaikan harus dilakukan secara bertahap dengan memprioritaskan perlindungan branch main dan pemeriksaan kode sebelum meningkatkan otomatisasi pengujian.

Dengan roadmap selama tiga bulan, diharapkan kualitas kode meningkat, jumlah bug production menurun, proses integrasi menjadi lebih teratur, serta setiap developer dapat bekerja menggunakan standar pengembangan yang sama.
