# Jurnal Vibecoding & Rekayasa Perangkat Lunak

**Nama:** [Muhammad jihad rafiqi ]

**Kelas:** [11]

**Nama Proyek:** Daily Mood Tracker

**Link GitHub:** []

---

## 🏗️ 1. Definisi Stack & Arsitektur

Sebelum mulai membuat aplikasi, saya menentukan teknologi dan struktur yang akan digunakan agar pengembangan lebih terarah dan mudah dipahami.

* **Lingkungan Pengembangan:** ReactJS dengan Vite
* **Routing:** Tidak menggunakan Routing (Single Page Application sederhana)
* **Styling:** CSS Murni / Inline CSS
* **Manajemen State:** useState
* **Penyimpanan Data:** State React (tanpa Database dan Local Storage)
* **AI Code Editor / LLM Assistant:** ChatGPT

### Alasan Pemisahan Komponen

Pada proyek ini saya sengaja membuat seluruh kode di dalam file `App.jsx` karena tujuan utama proyek adalah mempelajari dasar ReactJS. Dengan menempatkan semua kode dalam satu file, saya lebih mudah memahami hubungan antara state, event, dan tampilan yang berubah secara dinamis.

Struktur proyek yang saya gunakan:

```text
src
 ├── App.jsx
 ├── main.jsx
 └── index.css
```

Karena proyek masih sederhana, saya belum memisahkan komponen menjadi folder terpisah.

---

## 🗣️ 2. Strategi Prompting

Dalam metode Vibecoding, saya menggunakan AI untuk membantu membuat struktur aplikasi dan logika React yang sesuai dengan kebutuhan proyek.

### Prompt 1 (Fokus pada Logika / State)

> "Buatkan aplikasi ReactJS sederhana bernama Daily Mood Tracker khusus untuk pemula. Gunakan hanya useState(), tampilkan pilihan mood Senang, Biasa, dan Sedih. Simpan data mood dan catatan harian ke dalam array state, lalu tampilkan menggunakan map()."

### Prompt 2 (Fokus pada UI)

> "Buat tampilan Daily Mood Tracker yang modern dan responsif dengan card di tengah halaman, warna berubah sesuai mood, tombol hover effect, dan desain yang mudah dipahami oleh pemula."

### Hasil Evaluasi Prompt

AI berhasil menghasilkan struktur dasar aplikasi dengan cukup baik. Namun saya tetap melakukan beberapa penyesuaian pada tampilan dan penamaan variabel agar lebih mudah dipahami. Saya juga menambahkan fitur download riwayat mood yang sebelumnya belum tersedia pada hasil awal AI.

---

## 🐛 3. Log Problem Solving

### Deskripsi Error / Bug

Saat pertama kali membuat fitur penyimpanan mood, data berhasil masuk ke array tetapi tidak langsung muncul pada daftar riwayat.

### Langkah Investigasi

Saya memeriksa kembali penggunaan state dan memastikan bahwa fungsi penyimpanan benar-benar menambahkan data baru ke array. Saya juga menggunakan `console.log()` untuk melihat isi array setelah tombol simpan ditekan.

### Kolaborasi dengan AI

Saya meminta bantuan AI dengan instruksi:

> "Periksa mengapa data mood yang disimpan tidak muncul pada daftar riwayat. Jelaskan kesalahan logikanya dan berikan solusi yang mudah dipahami pemula."

### Solusi Akhir

Ternyata saya perlu memperbarui state menggunakan spread operator (`...`) agar data lama tidak hilang ketika data baru ditambahkan. Setelah state diperbarui dengan benar, daftar riwayat langsung tampil menggunakan `map()`.

---

## 🎯 4. Refleksi Pribadi

Setelah mengerjakan proyek Daily Mood Tracker menggunakan metode Vibecoding, saya memahami bahwa AI bukan pengganti programmer, melainkan alat bantu yang mempercepat proses pembuatan kode. Saya tetap harus menentukan kebutuhan aplikasi, menyusun fitur, menguji hasil, dan memperbaiki kesalahan yang muncul.

Dari proyek ini saya belajar penggunaan `useState()`, event handling, conditional rendering, dynamic styling, serta menampilkan data menggunakan `map()`. Saya juga belajar bahwa kualitas hasil AI sangat dipengaruhi oleh kejelasan prompt yang diberikan. Semakin jelas instruksi yang saya berikan, semakin sesuai pula hasil yang dihasilkan oleh AI.
