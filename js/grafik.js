Chart.defaults.font.family = "system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
Chart.defaults.color = "#848991";
Chart.defaults.animation = false;

const grafikRenkleri = ["#ff7361", "#2f3239", "#0d6efd", "#198754", "#f5b301", "#6f42c1"];

const ortadakiToplam = {
    id: "ortadakiToplam",
    afterDraw: function (grafik) {
        const veriler = grafik.data.datasets[0].data;
        let toplam = 0;
        for (const sayi of veriler) {
            toplam += sayi;
        }

        const x = (grafik.chartArea.left + grafik.chartArea.right) / 2;
        const y = (grafik.chartArea.top + grafik.chartArea.bottom) / 2;
        const ctx = grafik.ctx;

        ctx.save();
        ctx.textAlign = "center";
        ctx.fillStyle = "#222629";
        ctx.font = "bold 20px system-ui, sans-serif";
        ctx.fillText(toplam.toLocaleString("tr-TR"), x, y);
        ctx.fillStyle = "#848991";
        ctx.font = "12px system-ui, sans-serif";
        ctx.fillText("Toplam", x, y + 20);
        ctx.restore();
    }
};

function sutunGrafigi(kutu, etiketler, degerler, seriAdi) {
    new Chart(kutu, {
        type: "bar",
        data: {
            labels: etiketler,
            datasets: [{
                label: seriAdi,
                data: degerler,
                backgroundColor: "#ff7361",
                hoverBackgroundColor: "#af4132",
                borderRadius: 4,
                maxBarThickness: 40
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: { grid: { display: false } },
                y: { beginAtZero: true }
            }
        }
    });
}

function cizgiGrafigi(kutu, etiketler, degerler, seriAdi) {
    new Chart(kutu, {
        type: "line",
        data: {
            labels: etiketler,
            datasets: [{
                label: seriAdi,
                data: degerler,
                borderColor: "#ff7361",
                backgroundColor: "rgba(255, 115, 97, 0.12)",
                fill: true,
                tension: 0.3,
                pointBackgroundColor: "#fff",
                pointRadius: 5
            }]
        },
        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: { grid: { display: false } },
                y: { beginAtZero: true }
            }
        }
    });
}

function pastaGrafigi(kutu, etiketler, degerler, seriAdi) {
    new Chart(kutu, {
        type: "doughnut",
        data: {
            labels: etiketler,
            datasets: [{
                label: seriAdi,
                data: degerler,
                backgroundColor: grafikRenkleri
            }]
        },
        options: {
            maintainAspectRatio: false,
            cutout: "62%",
            plugins: {
                legend: { position: "bottom" }
            }
        },
        plugins: [ortadakiToplam]
    });
}

for (const kutu of document.querySelectorAll("[data-grafik]")) {
    const tur = kutu.dataset.grafik;
    const etiketler = kutu.dataset.etiketler.split(",");
    const degerler = kutu.dataset.degerler.split(",").map(Number);
    const seriAdi = kutu.dataset.seri;

    kutu.classList.add("grafik-kutu", "grafik-" + tur);
    kutu.innerHTML = "<canvas></canvas>";
    const tuval = kutu.querySelector("canvas");

    if (tur == "bar") {
        sutunGrafigi(tuval, etiketler, degerler, seriAdi);
    } else if (tur == "cizgi") {
        cizgiGrafigi(tuval, etiketler, degerler, seriAdi);
    } else if (tur == "pasta") {
        pastaGrafigi(tuval, etiketler, degerler, seriAdi);
    }
}
