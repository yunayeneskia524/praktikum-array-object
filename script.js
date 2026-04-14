// =======================
// ARRAY
// =======================

// Membuat array
let buah = ["Apel", "Jeruk", "Mangga"];
console.log("Array awal:", buah);

// push (tambah di akhir)
buah.push("Pisang");
console.log("Setelah push:", buah);

// pop (hapus terakhir)
buah.pop();
console.log("Setelah pop:", buah);

// unshift (tambah di awal)
buah.unshift("Anggur");
console.log("Setelah unshift:", buah);

// shift (hapus pertama)
buah.shift();
console.log("Setelah shift:", buah);

// length
console.log("Jumlah data:", buah.length);

// =======================
// OBJECT
// =======================

// Membuat object
let mahasiswa = {
    nama: "Yuna",
    umur: 20,
    jurusan: "Informatika"
};

// Akses properti (dot)
console.log("Nama:", mahasiswa.nama);

// Akses properti (bracket)
console.log("Umur:", mahasiswa["umur"]);

// Ubah nilai
mahasiswa.umur = 21;
console.log("Umur setelah diubah:", mahasiswa.umur);

// Tambah properti baru
mahasiswa.alamat = "Medan";
console.log("Object setelah ditambah:", mahasiswa);

// =======================
// METHOD ARRAY
// =======================

let angka = [1, 2, 3, 4, 5];

// forEach
console.log("forEach:");
angka.forEach(function(item) {
    console.log(item);
});

// map (mengalikan 2)
let hasilMap = angka.map(function(item) {
    return item * 2;
});
console.log("Hasil map:", hasilMap);

// filter (ambil angka > 2)
let hasilFilter = angka.filter(function(item) {
    return item > 2;
});
console.log("Hasil filter:", hasilFilter);

// =======================
// ARRAY + OBJECT
// =======================

let daftarMahasiswa = [
    { nama: "Yuna", nilai: 85 },
    { nama: "Budi", nilai: 75 },
    { nama: "Siti", nilai: 90 }
];

// tampilkan semua
console.log("Daftar Mahasiswa:");
daftarMahasiswa.forEach(function(mhs) {
    console.log(mhs.nama + " = " + mhs.nilai);
});

// filter mahasiswa nilai > 80
let lulus = daftarMahasiswa.filter(function(mhs) {
    return mhs.nilai > 80;
});

console.log("Mahasiswa nilai > 80:");
console.log(lulus);