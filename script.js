/* Sign Up */
const inputForm = document.getElementById("signup-form")
const warning = document.getElementById("warning")

inputForm.addEventListener('submit', function(e) {
    e.preventDefault()

    const nama = document.getElementById('namaLengkap').value.trim()
    const noTelp = document.getElementById('phone').value.trim()
    const email = document.getElementById('email').value.trim()
    const password = document.getElementById('password').value
    const confirmPassword = document.getElementById('confirmPassword').value

    warning.innerHTML = ''

    // Validasi input kosong
    if (!nama || !noTelp || !email || !password || !confirmPassword) {
        showError('Semua kolom harus diisi!')
        return
    }

    // Validasi email sederhana
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
        showError('Format email tidak valid!')
        return
    }

    // Validasi password panjang minimal 8
    if (password.length < 8) {
        showError('Kata sandi minimal 8 karakter!')
        return
    }

    // Password dan konfirmasi harus sama
    if (password !== confirmPassword) {
        showError('Kata sandi dan konfirmasi tidak sama!')
        return
    }

    // Validasi nama (3–32 karakter, tidak boleh angka)
    if (nama.length < 3 || nama.length > 32 || /\d/.test(nama)) {
        showError('Nama lengkap harus 3–32 karakter dan tidak boleh mengandung angka!')
        return
    }

    // Validasi nomor HP (awal 08, hanya angka, 10–16 digit)
    if (!/^08\d{8,14}$/.test(noTelp)) {
        showError('Nomor handphone harus diawali 08 dan panjang 10–16 digit!')
        return
    }

    // Jika semua lolos
    warning.style.display = "block"
    warning.style.color = 'green'
    warning.innerHTML = 'Registrasi berhasil!'
})

function showError(message) {
    warning.style.display = "block"
    warning.style.color = "red"
    warning.innerHTML = message
}


/* Log in */
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const message = document.getElementById("message");

  if (email === "test@gmail.com" && password === "123") {
    message.style.color = "green";
    message.textContent = "Login berhasil!";
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1000);
  } else {
    message.style.color = "red";
    message.textContent = "Email atau password salah!";
  }
});

/* Form-Mobil*/
let premiMobil = 0;
function hitungPremiMobil() {
  const tahunEl = document.getElementById("tahun");
  const hargaEl = document.getElementById("harga");
  if (!tahunEl || !hargaEl) return;

  const tahun = parseInt(tahunEl.value, 10);
  const harga = parseFloat(hargaEl.value);

  if (isNaN(tahun) || isNaN(harga) || tahun <= 0 || harga <= 0) {
    alert("Mohon isi Tahun dan Harga mobil dengan benar.");
    return;
  }

  const tahunSekarang = new Date().getFullYear();
  const umur = tahunSekarang - tahun;

  if (umur < 0) {
    alert("Tahun pembuatan tidak boleh di masa depan.");
    return;
  }

  // Hitung langsung ke premiMobil (atau gunakan variable sementara lalu assign)
  if (umur >= 0 && umur <= 3) premiMobil = 0.025 * harga;
  else if (umur > 3 && umur <= 5) premiMobil = (harga < 200000000) ? 0.04 * harga : 0.03 * harga;
  else if (umur > 5) premiMobil = 0.05 * harga;
  else premiMobil = 0;


  premiMobil = Math.round(premiMobil);
  localStorage.setItem("premiMobil", premiMobil);
  localStorage.setItem("produkAktif", "Asuransi Mobil");


  const hasilEl = document.getElementById("hasilPremi");
  if (hasilEl) {
    hasilEl.textContent = "Premi Asuransi Mobil per tahun: Rp " + premiMobil.toLocaleString("id-ID");
  }
  const btn = document.getElementById("checkoutMobil");
  if (btn) btn.disabled = false;
}


/*Form-Kesehattan */
let premiKesehatan = 0;

function hitungPremiKesehatan() {
  const tanggalLahir = document.getElementById("tanggalLahir").value;
  const merokok = parseInt(document.getElementById("merokok").value);
  const hipertensi = parseInt(document.getElementById("hipertensi").value);
  const diabetes = parseInt(document.getElementById("diabetes").value);

  if (!tanggalLahir || isNaN(merokok) || isNaN(hipertensi) || isNaN(diabetes)) {
    alert("Harap isi semua field dengan benar!");
    return;
  }

  const today = new Date();
  const birthDate = new Date(tanggalLahir);
  let umur = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    umur--;
  }

  const P = 2000000;
  let m = 0;
  if (umur <= 20) m = 0.1;
  else if (umur <= 35) m = 0.2;
  else if (umur <= 50) m = 0.25;
  else m = 0.4;

  premiKesehatan = P + (m * P) + (merokok * 0.5 * P) + (hipertensi * 0.4 * P) + (diabetes * 0.5 * P);

  localStorage.setItem("premiKesehatan", premiKesehatan);
  localStorage.setItem("produkAktif", "Asuransi Kesehatan");

  document.getElementById("hasilPremi").textContent =
    `Total Premi Anda: Rp ${premiKesehatan.toLocaleString("id-ID")} per tahun`;

  document.getElementById("checkoutKesehatan").disabled = false;
}

/*Form-Jiwa*/
   let premiJiwa = 0;
function hitungPremiJiwa() {
  const nama = document.getElementById("namaJiwa").value.trim();
  const lahir = document.getElementById("lahirJiwa").value;
  const pertanggungan = parseFloat(document.getElementById("pertanggungan").value);

  if (!nama || !lahir || isNaN(pertanggungan)) {
    alert("Mohon isi semua field dengan benar!");
    return;
  }

  const lahirDate = new Date(lahir);
  const today = new Date();
  let umur = today.getFullYear() - lahirDate.getFullYear();
  const bulan = today.getMonth() - lahirDate.getMonth();
  if (bulan < 0 || (bulan === 0 && today.getDate() < lahirDate.getDate())) umur--;

  let m = 0;
  if (umur <= 30) m = 0.002;
  else if (umur <= 50) m = 0.004;
  else m = 0.01;

  premiJiwa = pertanggungan * m;
  localStorage.setItem("premiJiwa", premiJiwa);
  localStorage.setItem("produkAktif", "Asuransi Jiwa");

  document.getElementById("hasilPremiJiwa").textContent =
    "Premi Asuransi Jiwa per bulan: Rp " + premiJiwa.toLocaleString("id-ID");

  document.getElementById("checkoutJiwa").disabled = false;
}

/*Checkout*/
function checkout(produk, jenis, premi) {
  if (!produk || !premi) {
    alert("Premi belum dihitung. Silakan hitung dulu.");
    return;
  }

  const histori = JSON.parse(localStorage.getItem("histori")) || [];
  histori.push({
    produk,
    jenis,
    tanggal: new Date().toLocaleDateString("id-ID"),
    premi,
    status: "Lunas"
  });
  localStorage.setItem("histori", JSON.stringify(histori));

  localStorage.removeItem("produkAktif");

  alert("Pembayaran berhasil!");
  window.location.href = "history.html";
}

document.addEventListener("DOMContentLoaded", () => {
  const formCheckout = document.getElementById("formCheckout");
  if (formCheckout) {
    const produkAktif = localStorage.getItem("produkAktif");
    let produk = "";
    let premi = 0;

    if (produkAktif === "Asuransi Mobil") {
      produk = "Asuransi Mobil";
      premi = parseFloat(localStorage.getItem("premiMobil"));
    } else if (produkAktif === "Asuransi Kesehatan") {
      produk = "Asuransi Kesehatan";
      premi = parseFloat(localStorage.getItem("premiKesehatan"));
    } else if (produkAktif === "Asuransi Jiwa") {
      produk = "Asuransi Jiwa";
      premi = parseFloat(localStorage.getItem("premiJiwa"));
    }

    document.getElementById("produk").textContent = produk;
    document.getElementById("premi").textContent = premi.toLocaleString("id-ID");

    formCheckout.addEventListener("submit", (e) => {
      e.preventDefault();

      const metode = document.getElementById("metode").value;
      if (!metode) {
        alert("Silakan pilih metode pembayaran!");
        return;
      }

      checkout(produk, metode, premi);
    });
  }
});

/* History */
document.addEventListener("DOMContentLoaded", () => {
  const tabelHistori = document.getElementById("tabelHistori");
  if (tabelHistori) {
    const histori = JSON.parse(localStorage.getItem("histori")) || [];
    histori.forEach(item => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${item.produk}</td>
        <td>${item.jenis}</td>
        <td>${item.tanggal}</td>
        <td>Rp ${item.premi.toLocaleString("id-ID")}</td>
        <td>${item.status}</td>
      `;
      tabelHistori.appendChild(tr);
    });
  }
});
