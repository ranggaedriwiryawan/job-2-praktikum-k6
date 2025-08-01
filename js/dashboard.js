// Status awal semua aktuator OFF
const statusAktuator = {
    Pompa: false,
    Kipas: false,
    Lampu: false
};

function toggleAktuator(nama) {
    const tombol = document.getElementById(nama.toLowerCase() + 'Btn');
    statusAktuator[nama] = !statusAktuator[nama]; // toggle status
    const waktu = new Date().toLocaleTimeString('id-ID'); // Menggunakan format waktu lokal Indonesia
    const logItem = document.createElement("li");

    if (statusAktuator[nama]) {
        tombol.textContent = "OFF";
        // Anda mungkin perlu menyesuaikan kelas CSS 'on' dan 'off' agar sesuai dengan styling Anda
        tombol.classList.add("bg-green-600"); 
        tombol.classList.remove("bg-red-600");
        logItem.textContent = `[${waktu}] ${nama} DINYALAKAN`;
    } else {
        tombol.textContent = "ON";
        // Anda mungkin perlu menyesuaikan kelas CSS 'on' dan 'off' agar sesuai dengan styling Anda
        tombol.classList.add("bg-red-600");
        tombol.classList.remove("bg-green-600");
        logItem.textContent = `[${waktu}] ${nama} DIMATIKAN`;
    }

    document.getElementById("logAktivitas").prepend(logItem);
}

function fetchData () {
    fetch("http://localhost:3000/api/data?apikey=123456789iotkey")
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        const last = data[data.length - 1];
        document.getElementById("suhu").textContent = `${last.suhu} C`;
        document.getElementById("kelembaban").textContent = `${last.kelembaban} %`;
        document.getElementById("tegangan").textContent = `${last.tegangan} V`;
        document.getElementById("ph").textContent = `${last.ph} hPa`;
        document.getElementById("gasPpm").textContent = `${last.gasPpm} ppm`;
    })
}

fetchData();
setInterval(fetchData, 5000);

// Simulasi data sensor diperbarui setiap 3 detik
setInterval(() => {
    // Data sensor yang sudah ada
    const suhu = (25 + Math.random() * 4).toFixed(1);
    const kelembaban = (53 + Math.random() * 10).toFixed(1);
    const tegangan = (10.5 + Math.random()).toFixed(2);

    // 1. Simulasi data untuk pH (nilai antara 6.5 dan 7.5)
    const ph = (6.5 + Math.random()).toFixed(1);

    // 2. Simulasi data untuk Sensor Gas (nilai ppm antara 0 dan 1000)
    const gasPpm = (Math.random() * 1000).toFixed(1);

    // --- MODIFIKASI SELESAI ---

    // Memperbarui tampilan di HTML
    document.getElementById("suhu").textContent = `${suhu} C`;
    document.getElementById("kelembaban").textContent = `${kelembaban} %`;
    document.getElementById("tegangan").textContent = `${tegangan} V`;
    document.getElementById("ph").textContent = `${ph} hPa`;
    document.getElementById("gasPpm").textContent = `${gasPpm} ppm`;

}, 3000);
