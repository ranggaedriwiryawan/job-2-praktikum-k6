// Status awal semua aktuator OFF
const statusAktuator = {
    Pompa: false,
    Kipas: false,
    Lampu: false
};

function toggleAktuator(nama) {
    const tombol = document.getElementById(nama.toLowerCase() + 'Btn');
    statusAktuator[nama] = !statusAktuator[nama]; // toggle status
    const waktu = new Date().toLocaleTimeString();
    const logItem = document.createElement("li");

    if (statusAktuator[nama]) {
        tombol.textContent = "OFF";
        tombol.classList.add("on");
        tombol.classList.remove("off");
        logItem.textContent = `[${waktu}] ${nama} DINYALAKAN`;
    } else {
        tombol.textContent = "ON";
        tombol.classList.add("off");
        tombol.classList.remove("on");
        logItem.textContent = `[${waktu}] ${nama} DIMATIKAN`;
    }

    document.getElementById("logAktivitas").prepend(logItem);
}

// Simulasi sensor tetap
setInterval(() => {
    const suhu = (25 + Math.random() * 4).toFixed(1);
    const kelembaban = (53 + Math.random() * 10).toFixed(1);
    const tegangan = (10.5 + Math.random()).toFixed(2);

    document.getElementById("suhu").textContent = suhu + "°C";
    document.getElementById("kelembaban").textContent = kelembaban + "%";
    document.getElementById("tegangan").textContent = tegangan + "V";
}, 3000);