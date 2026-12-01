document.addEventListener("DOMContentLoaded", function () {
    var aylar = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];

    function tarihFormatla(isoTarih) {
        var parca = isoTarih.split("-");
        return parseInt(parca[2], 10) + " " + aylar[parseInt(parca[1], 10) - 1] + " " + parca[0];
    }

    var ekTurleri = {
        pdf: { ikon: "bi-file-earmark-pdf-fill", etiket: "PDF Belgesi" },
        doc: { ikon: "bi-file-earmark-word-fill", etiket: "Word Belgesi" },
        img: { ikon: "bi-file-earmark-image-fill", etiket: "Görsel" }
    };

    var duyuruModal = document.getElementById("duyuruModal");
    if (duyuruModal) {
        duyuruModal.addEventListener("show.bs.modal", function (olay) {
            var kaynak = olay.relatedTarget;
            document.getElementById("duyuruModalBaslik").textContent = kaynak.getAttribute("data-baslik");
            document.getElementById("duyuruModalTur").textContent = kaynak.getAttribute("data-tur");
            document.getElementById("duyuruModalTarih").textContent = tarihFormatla(kaynak.getAttribute("data-tarih"));
            document.getElementById("duyuruModalIcerik").textContent = kaynak.getAttribute("data-icerik");

            var ekAlani = document.getElementById("duyuruModalEkler");
            var ekListe = document.getElementById("duyuruModalEkListe");
            var ekler = kaynak.getAttribute("data-ekler");
            ekListe.innerHTML = "";

            if (ekler) {
                ekler.split("|").forEach(function (ek) {
                    var tur = ek.split(":")[0];
                    var dosyaAdi = ek.split(":")[1];
                    var bilgi = ekTurleri[tur];
                    var sutun = document.createElement("div");
                    sutun.className = "col-sm-6";
                    sutun.innerHTML =
                        '<a href="#" class="attachment" download>' +
                        '<i class="bi ' + bilgi.ikon + '"></i>' +
                        '<span><strong class="d-block small text-break"></strong>' +
                        '<small class="text-muted">' + bilgi.etiket + '</small></span>' +
                        '<i class="bi bi-download ms-auto fs-6 text-muted"></i></a>';
                    sutun.querySelector("strong").textContent = dosyaAdi;
                    ekListe.appendChild(sutun);
                });
                ekAlani.classList.remove("d-none");
            } else {
                ekAlani.classList.add("d-none");
            }
        });
    }

    var girisFormu = document.getElementById("sidebarGiris");
    if (girisFormu) {
        girisFormu.addEventListener("submit", function (olay) {
            olay.preventDefault();
            var mesaj = document.getElementById("girisMesaj");
            if (!girisFormu.checkValidity()) {
                girisFormu.classList.add("was-validated");
                mesaj.classList.add("d-none");
                return;
            }
            girisFormu.classList.remove("was-validated");
            mesaj.textContent = "Hoş geldin, " + document.getElementById("kullaniciAdi").value + "! Giriş başarılı.";
            mesaj.classList.remove("d-none");
            girisFormu.reset();
        });
    }

    var yukariButon = document.getElementById("yukariCik");
    if (yukariButon) {
        window.addEventListener("scroll", function () {
            yukariButon.classList.toggle("goster", window.scrollY > 400);
        });
        yukariButon.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    var yil = document.getElementById("yil");
    if (yil) {
        yil.textContent = new Date().getFullYear();
    }
});
