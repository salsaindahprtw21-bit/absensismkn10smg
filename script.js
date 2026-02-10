// Array penyimpanan absensi
let dataAbsensi = [];

// Tanggal & Jam real-time
function updateTime() {
    const now = new Date();
    document.getElementById("datetime").innerText =
        now.toLocaleDateString() + " - " + now.toLocaleTimeString();
}
setInterval(updateTime, 1000);

// Set tanggal otomatis hari ini
document.getElementById("tanggal").valueAsDate = new Date();

// MODE SWITCH
function showSiswa() {
    document.getElementById("siswa").classList.remove("hidden");
    document.getElementById("loginGuru").classList.add("hidden");
    document.getElementById("guru").classList.add("hidden");
}

function showLoginGuru() {
    document.getElementById("siswa").classList.add("hidden");
    document.getElementById("loginGuru").classList.remove("hidden");
}

// ABSENSI SISWA
document.getElementById("formAbsensi").addEventListener("submit", function(e) {
    e.preventDefault();

    let nama = document.getElementById("nama").value;
    let kelas = document.getElementById("kelas").value;
    let jurusan = document.getElementById("jurusan").value;
    let tanggal = document.getElementById("tanggal").value;
    let status = document.getElementById("status").value;

    // Validasi form
    if (nama === "" || kelas === "" || jurusan === "" || status === "") {
        alert("Form tidak boleh kosong!");
        return;
    }

    let absensi = { nama, kelas, jurusan, tanggal, status };
    dataAbsensi.push(absensi);

    tampilSiswa();
    document.getElementById("notif").innerText = "✅ Absensi berhasil dikirim!";
    this.reset();
});

// TAMPIL TABEL SISWA
function tampilSiswa() {
    let tabel = document.getElementById("tabelSiswa");
    tabel.innerHTML = "";

    dataAbsensi.forEach(data => {
        tabel.innerHTML += `
            <tr>
                <td>${data.nama}</td>
                <td>${data.kelas}</td>
                <td>${data.jurusan}</td>
                <td>${data.tanggal}</td>
                <td>${data.status}</td>
            </tr>`;
    });
}

// LOGIN GURU
function loginGuru() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    // Validasi login pakai operator &&
    if (username === "guru" && password === "12345") {
        document.getElementById("loginGuru").classList.add("hidden");
        document.getElementById("guru").classList.remove("hidden");
        tampilGuru();
    } else {
        alert("Login salah!");
    }
}

// TAMPIL GURU
function tampilGuru() {
    let tabel = document.getElementById("tabelGuru");
    tabel.innerHTML = "";

    dataAbsensi.forEach((data, index) => {
        tabel.innerHTML += `
            <tr>
                <td>${data.nama}</td>
                <td>${data.kelas}</td>
                <td>${data.jurusan}</td>
                <td>${data.tanggal}</td>
                <td>${data.status}</td>
                <td><button onclick="hapusData(${index})">Hapus</button></td>
            </tr>`;
    });
}

// HAPUS DATA
function hapusData(index) {
    dataAbsensi.splice(index, 1);
    tampilGuru();
    tampilSiswa();
}

// RESET DATA
function resetData() {
    if (confirm("Yakin ingin reset semua data?")) {
        dataAbsensi = [];
        tampilGuru();
        tampilSiswa();
    }
}
