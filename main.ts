// Apakah semua air sama? — entri satu baris untuk make.fun.
// Program ini menulis satu baris jawaban Bahasa Indonesia ke /output/entry.txt.
// Gate: teks UTF-8, 1-140 karakter, bukan hanya spasi.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Tidak — air hujan gratis, air mineral Rp5 ribu, air mata tak ternilai: sama-sama H2O, cuma nasibnya yang beda.";

// Gate check lokal (cerminan gate server): 1-140 karakter, satu baris, bukan
// hanya spasi. Gagal keras di sini lebih baik daripada entri invalid.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry ${ENTRY.length} karakter, di luar gate 1-140`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry harus satu baris non-kosong");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
