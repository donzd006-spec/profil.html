// 5. FORM KONTAK INTERAKTIF + VALIDASI 

// Ambil form, tiap input, dan tempat pesan error dengan querySelector
const formKontak = document.querySelector("#formKontak");
const inputNama = document.querySelector("#nama");
const inputEmail = document.querySelector("#email");
const inputPesan = document.querySelector("#pesan");

const errorNama = document.querySelector("#errorNama");
const errorEmail = document.querySelector("#errorEmail");
const errorPesan = document.querySelector("#errorPesan");

const hitungPesan = document.querySelector("#hitungPesan");
const statusKontak = document.querySelector("#statusKontak");

// Tampilkan error / tandai valid (mengembalikan false / true)
function tampilkanError(input, elemenError, teks) {
    elemenError.textContent = teks;              // pesan error tampil di HALAMAN, bukan alert
    input.classList.add("tidak-valid");
    input.classList.remove("valid");
    return false;
}

function bersihkanError(input, elemenError) {
    elemenError.textContent = "";                // hapus pesan error
    input.classList.remove("tidak-valid");
    input.classList.add("valid");
    return true;
}

// Validasi Nama: tidak boleh kosong
function validasiNama() {
    const nilai = inputNama.value.trim();      

    if (nilai === "") {
        return tampilkanError(inputNama, errorNama, "Nama tidak boleh kosong!");
    }
    return bersihkanError(inputNama, errorNama);
}

// Validasi Email: tidak boleh kosong dan harus mengandung "@"
function validasiEmail() {
    const nilai = inputEmail.value.trim();

    if (nilai === "") {
        return tampilkanError(inputEmail, errorEmail, "Email tidak boleh kosong!");
    } else if (!nilai.includes("@")) {
        return tampilkanError(inputEmail, errorEmail, "Email harus mengandung karakter @ !");
    }
    return bersihkanError(inputEmail, errorEmail);
}

// Validasi Pesan: tidak boleh kosong dan minimal 10 karakter
function validasiPesan() {
    const nilai = inputPesan.value.trim();

    if (nilai === "") {
        return tampilkanError(inputPesan, errorPesan, "Pesan tidak boleh kosong!");
    } else if (nilai.length < 10) {
        return tampilkanError(inputPesan, errorPesan,
            "Pesan terlalu pendek, minimal 10 karakter (sekarang " + nilai.length + ")!");
    }
    return bersihkanError(inputPesan, errorPesan);
}

// EVENT SUBMIT (wajib): cegah reload, validasi semua field 
formKontak.addEventListener("submit", function (event) {
    event.preventDefault();                      // di AWAL handler: halaman tidak reload
    statusKontak.textContent = "";

    // Dijalankan semuanya (bukan berhenti di yang pertama salah)
    // supaya semua pesan error muncul sekaligus
    const namaValid = validasiNama();
    const emailValid = validasiEmail();
    const pesanValid = validasiPesan();

    if (namaValid && emailValid && pesanValid) {
        // Semua valid: pastikan tidak ada error yang tersisa
        errorNama.textContent = "";
        errorEmail.textContent = "";
        errorPesan.textContent = "";

        statusKontak.textContent = "Pesan berhasil dikirim!";
        formKontak.reset();                      // kosongkan isi form
        hitungPesan.textContent = "0 karakter (minimal 10)";
        [inputNama, inputEmail, inputPesan].forEach(function (el) {
            el.classList.remove("valid", "tidak-valid");
        });

        alert("Pesan berhasil dikirim!");        // alert HANYA untuk notifikasi berhasil
    }
});

// EVENT TAMBAHAN 1 (blur): validasi langsung saat pengguna pindah field
inputNama.addEventListener("blur", validasiNama);
inputEmail.addEventListener("blur", validasiEmail);
inputPesan.addEventListener("blur", validasiPesan);

// EVENT TAMBAHAN 2 (input): hitung karakter pesan + koreksi langsung saat mengetik 
inputPesan.addEventListener("input", function () {
    hitungPesan.textContent = inputPesan.value.length + " karakter (minimal 10)";
});

// Jika field sudah merah, error langsung diperbarui saat pengguna memperbaikinya
inputNama.addEventListener("input", function () {
    if (inputNama.classList.contains("tidak-valid")) validasiNama();
});
inputEmail.addEventListener("input", function () {
    if (inputEmail.classList.contains("tidak-valid")) validasiEmail();
});
inputPesan.addEventListener("input", function () {
    if (inputPesan.classList.contains("tidak-valid")) validasiPesan();
});

// Pesan sukses dihapus begitu pengguna mulai mengetik lagi
// (satu listener di <form> menangkap event "input" dari semua field: event bubbling)
formKontak.addEventListener("input", function () {
    statusKontak.textContent = "";
});

// 6. STUDI KASUS: VALIDASI FORM INTERAKTIF (form Daftar)

// Id dan nama variabel diberi akhiran "Daftar" supaya tidak bentrok
// dengan form kontak di atas (yang sudah memakai #email dan inputEmail)
const formDaftar = document.querySelector("#formDaftar");
const inputEmailDaftar = document.querySelector("#emailDaftar");
const pesanErrorDaftar = document.querySelector("#pesanErrorDaftar");

formDaftar.addEventListener("submit", function (event) {
  event.preventDefault(); // MENCEGAH halaman reload otomatis

  if (inputEmailDaftar.value === "") {
    pesanErrorDaftar.textContent = "Email tidak boleh kosong!";
  } else if (!inputEmailDaftar.value.includes("@")) {
    pesanErrorDaftar.textContent = "Format email tidak valid!";
  } else {
    pesanErrorDaftar.textContent = "";
    alert("Form berhasil dikirim!");
  }
});