document.addEventListener("DOMContentLoaded", function () {
    var aylar = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
    var parametreler = new URLSearchParams(window.location.search);
    var lorem = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi adipiscing gravida odio, sit amet suscipit risus ultrices eu. Duis dapibus aliquam mi, eget euismod sem scelerisque ut. Vivamus at elit quis urna adipiscing iaculis. Curabitur vitae velit in neque dictum blandit.";

    function tarihFormatla(isoTarih) {
        var parca = isoTarih.split("-");
        return parseInt(parca[2], 10) + " " + aylar[parseInt(parca[1], 10) - 1] + " " + parca[0];
    }

    function formKontrol(form, basarili) {
        form.addEventListener("submit", function (olay) {
            olay.preventDefault();
            if (!form.checkValidity()) {
                form.classList.add("was-validated");
                return;
            }
            form.classList.remove("was-validated");
            basarili();
        });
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

    var duyurular = [
        { baslik: "Site bakım çalışması", tarih: "2026-11-15", tur: "Duyuru", ekler: "" },
        { baslik: "Ekim ayı en iyi cevap ödülleri", tarih: "2026-10-30", tur: "Duyuru", ekler: "pdf:odul_listesi.pdf" },
        { baslik: "Mentorlukta indirim", tarih: "2026-11-28", tur: "Kampanya", ekler: "pdf:kampanya.pdf|img:afis.jpg" },
        { baslik: "Öğrencilere özel fırsat", tarih: "2026-11-10", tur: "Fırsat", ekler: "img:rehber.png|pdf:premium.pdf" },
        { baslik: "Yeni kategori eklendi", tarih: "2026-11-24", tur: "Duyuru", ekler: "doc:kurallar.docx" },
        { baslik: "Web tasarım semineri", tarih: "2026-10-22", tur: "Etkinlik", ekler: "pdf:seminer.pdf|doc:katilim_formu.docx" },
        { baslik: "Kod maratonu duyurusu", tarih: "2026-11-20", tur: "Etkinlik", ekler: "pdf:program.pdf|img:poster.png|doc:basvuru.docx" },
        { baslik: "Yıllık üyelikte %20 indirim", tarih: "2026-10-15", tur: "Kampanya", ekler: "img:indirim.jpg" },
        { baslik: "Site kuralları güncellendi", tarih: "2026-10-08", tur: "Duyuru", ekler: "pdf:site_kurallari.pdf|doc:degisiklikler.docx" },
        { baslik: "Ücretsiz CV inceleme", tarih: "2026-10-02", tur: "Fırsat", ekler: "" }
    ];

    var turRenkleri = { Duyuru: "bg-duyuru", Kampanya: "bg-kampanya", Etkinlik: "bg-etkinlik", "Fırsat": "bg-firsat" };
    var duyuruListesi = document.getElementById("duyuruListesi");

    if (duyuruListesi) {
        var seciliTur = "Tümü";
        var aramaKutusu = document.getElementById("duyuruAra");

        duyurular.sort(function (a, b) {
            return new Date(b.tarih) - new Date(a.tarih);
        });

        function duyurulariGoster() {
            var aranan = aramaKutusu.value.toLocaleLowerCase("tr");
            var sonuc = duyurular.filter(function (d) {
                var turUygun = seciliTur === "Tümü" || d.tur === seciliTur;
                return turUygun && d.baslik.toLocaleLowerCase("tr").indexOf(aranan) > -1;
            });

            duyuruListesi.innerHTML = "";
            sonuc.forEach(function (d) {
                var parca = d.tarih.split("-");
                var satir = document.createElement("div");
                satir.className = "announcement-row";
                satir.innerHTML =
                    '<div class="date-box"><strong>' + parseInt(parca[2], 10) + '</strong><small>' + aylar[parseInt(parca[1], 10) - 1].substring(0, 3) + '</small></div>' +
                    '<div class="flex-grow-1">' +
                    '<span class="badge ' + turRenkleri[d.tur] + ' mb-1">' + d.tur + '</span>' +
                    (d.ekler ? ' <small class="text-muted"><i class="bi bi-paperclip"></i> ' + d.ekler.split("|").length + ' ek</small>' : '') +
                    '<h2 class="h6 fw-bold mb-1"></h2>' +
                    '<p class="small text-muted mb-0">' + lorem.substring(0, 110) + '...</p>' +
                    '</div>' +
                    '<button type="button" class="btn btn-sm btn-outline-primary-custom" data-bs-toggle="modal" data-bs-target="#duyuruModal">Detay</button>';
                satir.querySelector("h2").textContent = d.baslik;
                var buton = satir.querySelector("button");
                buton.setAttribute("data-baslik", d.baslik);
                buton.setAttribute("data-tarih", d.tarih);
                buton.setAttribute("data-tur", d.tur);
                buton.setAttribute("data-icerik", lorem);
                buton.setAttribute("data-ekler", d.ekler);
                duyuruListesi.appendChild(satir);
            });

            document.getElementById("duyuruSayisi").textContent = sonuc.length;
            document.getElementById("duyuruBos").classList.toggle("d-none", sonuc.length > 0);
        }

        document.querySelectorAll("#duyuruFiltre .filter-btn").forEach(function (buton) {
            buton.addEventListener("click", function () {
                document.querySelectorAll("#duyuruFiltre .filter-btn").forEach(function (b) {
                    b.classList.remove("active");
                });
                buton.classList.add("active");
                seciliTur = buton.getAttribute("data-tur");
                duyurulariGoster();
            });
        });

        aramaKutusu.addEventListener("input", duyurulariGoster);
        duyurulariGoster();
    }

    var hizmetler = {
        web: {
            baslik: "Web Geliştirme Desteği",
            kategori: "Yazılım",
            fiyat: "299 ₺",
            periyot: "/ ay",
            yorum: 12,
            ozellikler: ["Sınırsız soru sorma", "24 saat içinde cevap", "Kod inceleme", "Haftalık canlı yayın"],
            gorseller: ["images/slider-web.jpg", "images/slider-tasarim.jpg", "images/slider-mentorluk.png"],
            bilgiler: { "Süre": "1 Ay", "Seviye": "Başlangıç - Orta", "Destek": "Forum + E-posta", "Sertifika": "Yok" }
        },
        tasarim: {
            baslik: "Tasarım Desteği",
            kategori: "Tasarım",
            fiyat: "449 ₺",
            periyot: "/ proje",
            yorum: 8,
            ozellikler: ["Figma dosya incelemesi", "Renk ve font önerisi", "2 revizyon hakkı", "Mobil uyum kontrolü"],
            gorseller: ["images/slider-tasarim.jpg", "images/slider-web.jpg", "images/slider-mentorluk.png"],
            bilgiler: { "Süre": "1 Hafta", "Seviye": "Tüm seviyeler", "Destek": "Görüntülü görüşme", "Sertifika": "Yok" }
        },
        mentorluk: {
            baslik: "Mentorluk",
            kategori: "Kariyer",
            fiyat: "599 ₺",
            periyot: "/ ay",
            yorum: 21,
            ozellikler: ["Haftada 1 birebir görüşme", "Kişisel yol haritası", "CV ve portfolyo inceleme", "Mülakat provası"],
            gorseller: ["images/slider-mentorluk.png", "images/slider-web.jpg", "images/slider-tasarim.jpg"],
            bilgiler: { "Süre": "3 Ay", "Seviye": "Başlangıç", "Destek": "Birebir görüşme", "Sertifika": "Var" }
        }
    };

    var anaGorsel = document.getElementById("anaGorsel");
    if (anaGorsel) {
        var hizmet = hizmetler[parametreler.get("id")] || hizmetler.web;

        document.title = hizmet.baslik + " | Ask Me";
        document.getElementById("sayfaBasligi").textContent = hizmet.baslik;
        document.getElementById("sayfaYolu").textContent = hizmet.baslik;
        document.getElementById("hizmetBaslik").textContent = hizmet.baslik;
        document.getElementById("hizmetKategori").textContent = hizmet.kategori;
        document.getElementById("hizmetFiyat").textContent = hizmet.fiyat;
        document.getElementById("hizmetPeriyot").textContent = hizmet.periyot;
        document.getElementById("hizmetYorum").textContent = hizmet.yorum;
        document.getElementById("basvuruBaslik").textContent = hizmet.baslik + " - Başvuru";

        var ozellikListe = document.getElementById("hizmetOzellikler");
        ozellikListe.innerHTML = "";
        hizmet.ozellikler.forEach(function (o) {
            var li = document.createElement("li");
            li.innerHTML = '<i class="bi bi-check-circle-fill"></i> ';
            li.appendChild(document.createTextNode(o));
            ozellikListe.appendChild(li);
        });

        var tablo = document.getElementById("hizmetTablo");
        tablo.innerHTML = "";
        Object.keys(hizmet.bilgiler).forEach(function (anahtar) {
            var tr = document.createElement("tr");
            tr.innerHTML = '<th scope="row"></th><td></td>';
            tr.querySelector("th").textContent = anahtar;
            tr.querySelector("td").textContent = hizmet.bilgiler[anahtar];
            tablo.appendChild(tr);
        });

        var kucukler = document.querySelectorAll(".gallery-thumb");
        kucukler.forEach(function (kucuk, i) {
            kucuk.setAttribute("data-src", hizmet.gorseller[i]);
            kucuk.querySelector("img").src = hizmet.gorseller[i];
            kucuk.addEventListener("click", function () {
                kucukler.forEach(function (k) {
                    k.classList.remove("active");
                });
                kucuk.classList.add("active");
                anaGorsel.style.opacity = 0;
                setTimeout(function () {
                    anaGorsel.src = kucuk.getAttribute("data-src");
                    anaGorsel.style.opacity = 1;
                }, 200);
            });
        });
        anaGorsel.src = hizmet.gorseller[0];
        anaGorsel.alt = hizmet.baslik;
        kucukler.forEach(function (k, i) {
            k.classList.toggle("active", i === 0);
        });

        var basvuruFormu = document.getElementById("basvuruFormu");
        formKontrol(basvuruFormu, function () {
            var mesaj = document.getElementById("basvuruMesaj");
            mesaj.textContent = "Teşekkürler " + document.getElementById("basvuruAd").value + ", başvurunuz alındı. En kısa sürede size dönüş yapacağız.";
            mesaj.classList.remove("d-none");
            basvuruFormu.reset();
        });
        document.getElementById("basvuruModal").addEventListener("hidden.bs.modal", function () {
            document.getElementById("basvuruMesaj").classList.add("d-none");
            basvuruFormu.classList.remove("was-validated");
        });
    }

    var kategoriAdlari = { html: "HTML", css: "CSS", javascript: "JavaScript", bootstrap: "Bootstrap", mobil: "Mobil Geliştirme", tasarim: "Grafik Tasarım" };
    var soruListesi = document.getElementById("soruListesi");
    if (soruListesi) {
        var k = parametreler.get("k") || "";
        var gorunen = 0;

        soruListesi.querySelectorAll(".question-card").forEach(function (kart) {
            var uygun = k === "" || kart.getAttribute("data-kategori") === k;
            kart.classList.toggle("d-none", !uygun);
            if (uygun) {
                gorunen++;
            }
        });

        document.querySelectorAll("#kategoriKartlari .category-box").forEach(function (kutu) {
            kutu.classList.toggle("active", kutu.getAttribute("data-k") === k);
        });

        if (kategoriAdlari[k]) {
            document.getElementById("sayfaBasligi").textContent = "Kategori: " + kategoriAdlari[k];
            document.getElementById("sayfaYolu").textContent = kategoriAdlari[k];
            document.title = kategoriAdlari[k] + " Soruları | Ask Me";
        }

        document.getElementById("soruSayisi").textContent = gorunen;
        document.getElementById("soruBos").classList.toggle("d-none", gorunen > 0);
    }

    document.querySelectorAll(".vote-box").forEach(function (kutu) {
        var sayac = kutu.querySelector(".vote-count");
        var oy = 0;
        kutu.querySelectorAll(".vote-btn").forEach(function (buton) {
            buton.addEventListener("click", function () {
                var deger = parseInt(buton.getAttribute("data-oy"), 10);
                var sayi = parseInt(sayac.textContent, 10) - oy;
                oy = oy === deger ? 0 : deger;
                sayac.textContent = sayi + oy;
                kutu.querySelectorAll(".vote-btn").forEach(function (b) {
                    b.classList.toggle("secili", parseInt(b.getAttribute("data-oy"), 10) === oy);
                });
            });
        });
    });

    var cevapFormu = document.getElementById("cevapFormu");
    if (cevapFormu) {
        formKontrol(cevapFormu, function () {
            var kart = document.createElement("div");
            kart.className = "answer-card yeni";
            kart.innerHTML =
                '<div class="d-flex gap-3"><div class="vote-box"><span class="vote-count">0</span></div>' +
                '<div class="flex-grow-1"><div class="d-flex align-items-center flex-wrap mb-2">' +
                '<img src="images/avatar.png" class="rounded-circle me-2" width="36" height="36" alt="Avatar">' +
                '<strong class="ad"></strong><small class="text-muted ms-auto">az önce</small></div>' +
                '<p class="mb-0 metin"></p></div></div>';
            kart.querySelector(".ad").textContent = document.getElementById("cevapAd").value;
            kart.querySelector(".metin").textContent = document.getElementById("cevapMetin").value;
            document.getElementById("cevapListesi").appendChild(kart);
            var sayi = document.getElementById("cevapSayisi");
            sayi.textContent = parseInt(sayi.textContent, 10) + 1;
            cevapFormu.reset();
            kart.scrollIntoView({ behavior: "smooth", block: "center" });
        });

        document.getElementById("paylasBtn").addEventListener("click", function () {
            var buton = this;
            if (navigator.clipboard) {
                navigator.clipboard.writeText(window.location.href);
            }
            buton.innerHTML = '<i class="bi bi-check2"></i> Kopyalandı';
            setTimeout(function () {
                buton.innerHTML = '<i class="bi bi-share"></i> Paylaş';
            }, 2000);
        });
    }

    var soruFormu = document.getElementById("soruFormu");
    if (soruFormu) {
        var baslikInput = document.getElementById("soruBaslikInput");
        var detay = document.getElementById("soruDetay");
        var sayac = document.getElementById("karakterSayac");

        if (parametreler.get("baslik")) {
            baslikInput.value = parametreler.get("baslik");
        }

        detay.addEventListener("input", function () {
            sayac.textContent = detay.value.length;
        });

        formKontrol(soruFormu, function () {
            var mesaj = document.getElementById("soruMesaj");
            mesaj.innerHTML = '<i class="bi bi-check-circle me-1"></i>"<strong></strong>" başlıklı sorunuz yayınlandı! Moderatör onayından sonra listede görünecek.';
            mesaj.querySelector("strong").textContent = baslikInput.value;
            mesaj.classList.remove("d-none");
            soruFormu.reset();
            sayac.textContent = 0;
        });
    }

    var iletisimFormu = document.getElementById("iletisimFormu");
    if (iletisimFormu) {
        var temsilciler = {
            "Şikayet": { ad: "Zeynep Arslan", eposta: "zeynep@askme.com" },
            "Öneri": { ad: "Ayşe Demir", eposta: "ayse@askme.com" },
            "Bilgi Talebi": { ad: "Mehmet Kaya", eposta: "mehmet@askme.com" }
        };

        formKontrol(iletisimFormu, function () {
            var tur = document.querySelector("input[name=konuTuru]:checked").value;
            var temsilci = temsilciler[tur];
            var konu = "[" + tur + "] " + document.getElementById("iletisimKonu").value;
            var govde = "Ad Soyad: " + document.getElementById("iletisimAd").value +
                "\nE-posta: " + document.getElementById("iletisimEposta").value +
                "\nTelefon: " + (document.getElementById("iletisimTelefon").value || "-") +
                "\n\n" + document.getElementById("iletisimMesaj").value;

            var sonuc = document.getElementById("iletisimSonuc");
            sonuc.innerHTML = '<i class="bi bi-check-circle me-1"></i>' + tur + ' kaydınız <strong></strong> adlı müşteri temsilcimize iletildi. Takip numaranız: <strong>#' + Math.floor(100000 + Math.random() * 900000) + '</strong>';
            sonuc.querySelector("strong").textContent = temsilci.ad;
            sonuc.classList.remove("d-none");

            window.location.href = "mailto:" + temsilci.eposta + "?subject=" + encodeURIComponent(konu) + "&body=" + encodeURIComponent(govde);
            iletisimFormu.reset();
        });
    }

    document.querySelectorAll(".sifre-goster").forEach(function (buton) {
        buton.addEventListener("click", function () {
            var alan = document.getElementById(buton.getAttribute("data-hedef"));
            var gizli = alan.type === "password";
            alan.type = gizli ? "text" : "password";
            buton.innerHTML = gizli ? '<i class="bi bi-eye-slash"></i>' : '<i class="bi bi-eye"></i>';
        });
    });

    var girisSayfaFormu = document.getElementById("girisFormu");
    if (girisSayfaFormu) {
        formKontrol(girisSayfaFormu, function () {
            var sonuc = document.getElementById("girisSonuc");
            sonuc.textContent = "Giriş başarılı! Ana sayfaya yönlendiriliyorsunuz...";
            sonuc.classList.remove("d-none");
            setTimeout(function () {
                window.location.href = "index.html";
            }, 1500);
        });

        var sifreFormu = document.getElementById("sifreFormu");
        formKontrol(sifreFormu, function () {
            var sonuc = document.getElementById("sifreSonuc");
            sonuc.textContent = "Sıfırlama bağlantısı e-posta adresinize gönderildi.";
            sonuc.classList.remove("d-none");
            sifreFormu.reset();
        });
    }

    var kayitFormu = document.getElementById("kayitFormu");
    if (kayitFormu) {
        var sifre1 = document.getElementById("kayitSifre");
        var sifre2 = document.getElementById("kayitSifre2");
        var gucBar = document.getElementById("sifreGucBar");
        var gucYazi = document.getElementById("sifreGucYazi");

        function sifreEslesme() {
            sifre2.setCustomValidity(sifre2.value !== "" && sifre1.value === sifre2.value ? "" : "eslesmiyor");
        }

        sifre1.addEventListener("input", function () {
            var deger = sifre1.value;
            var puan = 0;
            if (deger.length >= 6) puan++;
            if (deger.length >= 10) puan++;
            if (/[A-Z]/.test(deger) && /[a-z]/.test(deger)) puan++;
            if (/[0-9]/.test(deger)) puan++;
            if (/[^A-Za-z0-9]/.test(deger)) puan++;
            var seviyeler = [
                { yazi: "Çok zayıf", renk: "bg-danger" },
                { yazi: "Zayıf", renk: "bg-danger" },
                { yazi: "Orta", renk: "bg-warning" },
                { yazi: "İyi", renk: "bg-info" },
                { yazi: "Güçlü", renk: "bg-success" },
                { yazi: "Çok güçlü", renk: "bg-success" }
            ];
            gucBar.style.width = deger ? (puan * 20 || 10) + "%" : "0%";
            gucBar.className = "progress-bar " + seviyeler[puan].renk;
            gucYazi.textContent = deger ? "Şifre gücü: " + seviyeler[puan].yazi : "Şifre gücü";
            sifreEslesme();
        });
        sifre2.addEventListener("input", sifreEslesme);
        sifreEslesme();

        formKontrol(kayitFormu, function () {
            var sonuc = document.getElementById("kayitSonuc");
            sonuc.innerHTML = '<i class="bi bi-check-circle me-1"></i>Kayıt başarılı! Hoş geldin <strong></strong>. <a href="giris.html" class="alert-link">Giriş yap</a>';
            sonuc.querySelector("strong").textContent = document.getElementById("kayitKullanici").value;
            sonuc.classList.remove("d-none");
            kayitFormu.reset();
            gucBar.style.width = "0%";
            gucYazi.textContent = "Şifre gücü";
            sifreEslesme();
        });
    }

    var girisFormu = document.getElementById("sidebarGiris");
    if (girisFormu) {
        formKontrol(girisFormu, function () {
            var mesaj = document.getElementById("girisMesaj");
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
