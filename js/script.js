const aylar = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const adresParametreleri = new URLSearchParams(window.location.search);

function tarihYaz(tarih) {
    const parca = tarih.split("-");
    return Number(parca[2]) + " " + aylar[Number(parca[1]) - 1] + " " + parca[0];
}

function temizle(metin) {
    const kutu = document.createElement("div");
    kutu.textContent = metin;
    return kutu.innerHTML.replaceAll('"', "&quot;");
}

function formuKontrolEt(form) {
    if (form.checkValidity() == false) {
        form.classList.add("was-validated");
        return false;
    }
    form.classList.remove("was-validated");
    return true;
}

function bugununTarihi() {
    return new Date().toISOString().substring(0, 10);
}


const duyuruModal = document.getElementById("duyuruModal");

if (duyuruModal) {
    duyuruModal.addEventListener("show.bs.modal", function (e) {
        const buton = e.relatedTarget;

        document.getElementById("duyuruModalBaslik").textContent = buton.dataset.baslik;
        document.getElementById("duyuruModalTur").textContent = buton.dataset.tur;
        document.getElementById("duyuruModalTarih").textContent = tarihYaz(buton.dataset.tarih);
        document.getElementById("duyuruModalIcerik").textContent = buton.dataset.icerik;

        const ekAlani = document.getElementById("duyuruModalEkler");
        const ekListe = document.getElementById("duyuruModalEkListe");
        ekListe.innerHTML = "";

        if (buton.dataset.ekler == "") {
            ekAlani.classList.add("d-none");
            return;
        }

        const ekler = buton.dataset.ekler.split("|");
        for (const ek of ekler) {
            const tur = ek.split(":")[0];
            const dosyaAdi = ek.split(":")[1];

            let ikon = "bi-file-earmark-image-fill";
            let yazi = "Görsel";
            if (tur == "pdf") {
                ikon = "bi-file-earmark-pdf-fill";
                yazi = "PDF Belgesi";
            } else if (tur == "doc") {
                ikon = "bi-file-earmark-word-fill";
                yazi = "Word Belgesi";
            }

            ekListe.innerHTML += `
                <div class="col-sm-6">
                    <a href="#" class="attachment" download>
                        <i class="bi ${ikon}"></i>
                        <span>
                            <strong class="d-block small text-break">${temizle(dosyaAdi)}</strong>
                            <small class="text-muted">${yazi}</small>
                        </span>
                        <i class="bi bi-download ms-auto fs-6 text-muted"></i>
                    </a>
                </div>`;
        }
        ekAlani.classList.remove("d-none");
    });
}


const duyuruListesi = document.getElementById("duyuruListesi");

if (duyuruListesi) {
    const turRenkleri = { "Duyuru": "bg-duyuru", "Kampanya": "bg-kampanya", "Etkinlik": "bg-etkinlik", "Fırsat": "bg-firsat" };
    const aramaKutusu = document.getElementById("duyuruAra");
    const filtreButonlari = document.querySelectorAll("#duyuruFiltre .filter-btn");
    let seciliTur = "Tümü";

    let duyurular = veriOku("askme_duyurular", varsayilanDuyurular);
    duyurular = duyurular.filter(d => d.yayinda != false);
    duyurular.sort((a, b) => new Date(b.tarih) - new Date(a.tarih));

    function duyurulariGoster() {
        const aranan = aramaKutusu.value.toLocaleLowerCase("tr");
        let sayi = 0;
        duyuruListesi.innerHTML = "";

        for (const d of duyurular) {
            if (seciliTur != "Tümü" && d.tur != seciliTur) {
                continue;
            }
            if (d.baslik.toLocaleLowerCase("tr").includes(aranan) == false) {
                continue;
            }

            const gun = Number(d.tarih.split("-")[2]);
            const ay = aylar[Number(d.tarih.split("-")[1]) - 1].substring(0, 3);
            let ekYazisi = "";
            if (d.ekler != "") {
                ekYazisi = `<small class="text-muted"><i class="bi bi-paperclip"></i> ${d.ekler.split("|").length} ek</small>`;
            }
            let ozet = d.icerik;
            if (ozet.length > 110) {
                ozet = ozet.substring(0, 110) + "...";
            }

            duyuruListesi.innerHTML += `
                <div class="announcement-row">
                    <div class="date-box"><strong>${gun}</strong><small>${ay}</small></div>
                    <div class="flex-grow-1">
                        <span class="badge ${turRenkleri[d.tur]} mb-1">${d.tur}</span> ${ekYazisi}
                        <h2 class="h6 fw-bold mb-1">${temizle(d.baslik)}</h2>
                        <p class="small text-muted mb-0">${temizle(ozet)}</p>
                    </div>
                    <button type="button" class="btn btn-sm btn-outline-primary-custom" data-bs-toggle="modal" data-bs-target="#duyuruModal"
                        data-baslik="${temizle(d.baslik)}" data-tarih="${d.tarih}" data-tur="${d.tur}"
                        data-icerik="${temizle(d.icerik)}" data-ekler="${temizle(d.ekler)}">Detay</button>
                </div>`;
            sayi++;
        }

        document.getElementById("duyuruSayisi").textContent = sayi;
        if (sayi == 0) {
            document.getElementById("duyuruBos").classList.remove("d-none");
        } else {
            document.getElementById("duyuruBos").classList.add("d-none");
        }
    }

    for (const buton of filtreButonlari) {
        buton.addEventListener("click", function () {
            for (const b of filtreButonlari) {
                b.classList.remove("active");
            }
            buton.classList.add("active");
            seciliTur = buton.dataset.tur;
            duyurulariGoster();
        });
    }

    aramaKutusu.addEventListener("input", duyurulariGoster);
    duyurulariGoster();
}


const anaGorsel = document.getElementById("anaGorsel");

if (anaGorsel) {
    const hizmetler = veriOku("askme_hizmetler", varsayilanHizmetler);
    let hizmet = hizmetler[adresParametreleri.get("id")];
    if (!hizmet) {
        hizmet = varsayilanHizmetler.web;
    }

    document.title = hizmet.baslik + " | Ask Me";
    document.getElementById("sayfaBasligi").textContent = hizmet.baslik;
    document.getElementById("sayfaYolu").textContent = hizmet.baslik;
    document.getElementById("hizmetBaslik").textContent = hizmet.baslik;
    document.getElementById("hizmetKategori").textContent = hizmet.kategori;
    document.getElementById("hizmetFiyat").textContent = hizmet.fiyat;
    document.getElementById("hizmetPeriyot").textContent = hizmet.periyot;
    document.getElementById("hizmetYorum").textContent = hizmet.yorum;
    document.getElementById("basvuruBaslik").textContent = hizmet.baslik + " - Başvuru";

    const ozellikListe = document.getElementById("hizmetOzellikler");
    ozellikListe.innerHTML = "";
    for (const ozellik of hizmet.ozellikler) {
        ozellikListe.innerHTML += `<li><i class="bi bi-check-circle-fill"></i> ${temizle(ozellik)}</li>`;
    }

    const tablo = document.getElementById("hizmetTablo");
    tablo.innerHTML = "";
    for (const baslik in hizmet.bilgiler) {
        tablo.innerHTML += `<tr><th scope="row">${temizle(baslik)}</th><td>${temizle(hizmet.bilgiler[baslik])}</td></tr>`;
    }

    anaGorsel.src = hizmet.gorseller[0];
    anaGorsel.alt = hizmet.baslik;

    const kucukResimler = document.querySelectorAll(".gallery-thumb");
    for (let i = 0; i < kucukResimler.length; i++) {
        const kucuk = kucukResimler[i];
        kucuk.querySelector("img").src = hizmet.gorseller[i];

        if (i == 0) {
            kucuk.classList.add("active");
        } else {
            kucuk.classList.remove("active");
        }

        kucuk.addEventListener("click", function () {
            for (const k of kucukResimler) {
                k.classList.remove("active");
            }
            kucuk.classList.add("active");
            anaGorsel.src = hizmet.gorseller[i];
        });
    }

    const basvuruFormu = document.getElementById("basvuruFormu");
    const basvuruMesaj = document.getElementById("basvuruMesaj");

    basvuruFormu.addEventListener("submit", function (e) {
        e.preventDefault();
        if (formuKontrolEt(basvuruFormu) == false) {
            return;
        }
        const ad = document.getElementById("basvuruAd").value;
        basvuruMesaj.textContent = "Teşekkürler " + ad + ", başvurunuz alındı. En kısa sürede size dönüş yapacağız.";
        basvuruMesaj.classList.remove("d-none");
        basvuruFormu.reset();
    });

    document.getElementById("basvuruModal").addEventListener("hidden.bs.modal", function () {
        basvuruMesaj.classList.add("d-none");
        basvuruFormu.classList.remove("was-validated");
    });
}


const soruListesi = document.getElementById("soruListesi");

if (soruListesi) {
    const kategoriAdlari = { html: "HTML", css: "CSS", javascript: "JavaScript", bootstrap: "Bootstrap", mobil: "Mobil Geliştirme", tasarim: "Grafik Tasarım" };
    const secilenKategori = adresParametreleri.get("k") || "";
    let gorunenSoru = 0;

    for (const kart of soruListesi.querySelectorAll(".question-card")) {
        if (secilenKategori == "" || kart.dataset.kategori == secilenKategori) {
            kart.classList.remove("d-none");
            gorunenSoru++;
        } else {
            kart.classList.add("d-none");
        }
    }

    for (const kutu of document.querySelectorAll("#kategoriKartlari .category-box")) {
        if (kutu.dataset.k == secilenKategori) {
            kutu.classList.add("active");
        }
    }

    if (kategoriAdlari[secilenKategori]) {
        const ad = kategoriAdlari[secilenKategori];
        document.getElementById("sayfaBasligi").textContent = "Kategori: " + ad;
        document.getElementById("sayfaYolu").textContent = ad;
        document.title = ad + " Soruları | Ask Me";
    }

    document.getElementById("soruSayisi").textContent = gorunenSoru;
    if (gorunenSoru == 0) {
        document.getElementById("soruBos").classList.remove("d-none");
    }
}


for (const kutu of document.querySelectorAll(".vote-box")) {
    const sayac = kutu.querySelector(".vote-count");
    const butonlar = kutu.querySelectorAll(".vote-btn");
    const ilkSayi = Number(sayac.textContent);
    let verilenOy = 0;

    for (const buton of butonlar) {
        buton.addEventListener("click", function () {
            const oy = Number(buton.dataset.oy);

            if (verilenOy == oy) {
                verilenOy = 0;
            } else {
                verilenOy = oy;
            }
            sayac.textContent = ilkSayi + verilenOy;

            for (const b of butonlar) {
                b.classList.remove("secili");
            }
            if (verilenOy != 0) {
                buton.classList.add("secili");
            }
        });
    }
}


const cevapFormu = document.getElementById("cevapFormu");

if (cevapFormu) {
    cevapFormu.addEventListener("submit", function (e) {
        e.preventDefault();
        if (formuKontrolEt(cevapFormu) == false) {
            return;
        }

        const ad = document.getElementById("cevapAd").value;
        const metin = document.getElementById("cevapMetin").value;

        document.getElementById("cevapListesi").innerHTML += `
            <div class="answer-card yeni">
                <div class="d-flex gap-3">
                    <div class="vote-box"><span class="vote-count">0</span></div>
                    <div class="flex-grow-1">
                        <div class="d-flex align-items-center flex-wrap mb-2">
                            <img src="images/avatar.png" class="rounded-circle me-2" width="36" height="36" alt="Avatar">
                            <strong>${temizle(ad)}</strong>
                            <small class="text-muted ms-auto">az önce</small>
                        </div>
                        <p class="mb-0">${temizle(metin)}</p>
                    </div>
                </div>
            </div>`;

        const cevapSayisi = document.getElementById("cevapSayisi");
        cevapSayisi.textContent = Number(cevapSayisi.textContent) + 1;
        cevapFormu.reset();
    });

    const paylasButonu = document.getElementById("paylasBtn");
    paylasButonu.addEventListener("click", function () {
        navigator.clipboard.writeText(window.location.href);
        paylasButonu.innerHTML = '<i class="bi bi-check2"></i> Kopyalandı';
        setTimeout(function () {
            paylasButonu.innerHTML = '<i class="bi bi-share"></i> Paylaş';
        }, 2000);
    });
}


const soruFormu = document.getElementById("soruFormu");

if (soruFormu) {
    const baslikKutusu = document.getElementById("soruBaslikInput");
    const detayKutusu = document.getElementById("soruDetay");
    const karakterSayac = document.getElementById("karakterSayac");

    if (adresParametreleri.get("baslik")) {
        baslikKutusu.value = adresParametreleri.get("baslik");
    }

    detayKutusu.addEventListener("input", function () {
        karakterSayac.textContent = detayKutusu.value.length;
    });

    soruFormu.addEventListener("submit", function (e) {
        e.preventDefault();
        if (formuKontrolEt(soruFormu) == false) {
            return;
        }

        const kategoriSecimi = document.getElementById("soruKategori");
        const sorular = veriOku("askme_sorular", varsayilanSorular);
        sorular.unshift({
            id: Date.now(),
            baslik: baslikKutusu.value,
            kategori: kategoriSecimi.options[kategoriSecimi.selectedIndex].text,
            yazar: "Ziyaretçi",
            tarih: bugununTarihi(),
            cevap: 0,
            durum: "Onay Bekliyor"
        });
        veriKaydet("askme_sorular", sorular);

        const mesaj = document.getElementById("soruMesaj");
        mesaj.innerHTML = `<i class="bi bi-check-circle me-1"></i>"<strong>${temizle(baslikKutusu.value)}</strong>" başlıklı sorunuz yayınlandı! Moderatör onayından sonra listede görünecek.`;
        mesaj.classList.remove("d-none");
        soruFormu.reset();
        karakterSayac.textContent = 0;
    });
}


const iletisimFormu = document.getElementById("iletisimFormu");

if (iletisimFormu) {
    iletisimFormu.addEventListener("submit", function (e) {
        e.preventDefault();
        if (formuKontrolEt(iletisimFormu) == false) {
            return;
        }

        const tur = document.querySelector("input[name=konuTuru]:checked").value;
        const ad = document.getElementById("iletisimAd").value;
        const eposta = document.getElementById("iletisimEposta").value;
        const telefon = document.getElementById("iletisimTelefon").value;
        const konu = document.getElementById("iletisimKonu").value;
        const mesaj = document.getElementById("iletisimMesaj").value;

        let temsilciAdi = "Zeynep Arslan";
        let temsilciEposta = "zeynep@askme.com";
        if (tur == "Öneri") {
            temsilciAdi = "Ayşe Demir";
            temsilciEposta = "ayse@askme.com";
        } else if (tur == "Bilgi Talebi") {
            temsilciAdi = "Mehmet Kaya";
            temsilciEposta = "mehmet@askme.com";
        }

        const takipNo = String(Math.floor(Math.random() * 900000) + 100000);

        const mesajlar = veriOku("askme_mesajlar", varsayilanMesajlar);
        mesajlar.unshift({
            id: Date.now(),
            ad: ad,
            eposta: eposta,
            telefon: telefon,
            tur: tur,
            konu: konu,
            mesaj: mesaj,
            temsilci: temsilciAdi,
            tarih: bugununTarihi(),
            takip: takipNo,
            durum: "Yeni"
        });
        veriKaydet("askme_mesajlar", mesajlar);

        const sonuc = document.getElementById("iletisimSonuc");
        sonuc.innerHTML = `<i class="bi bi-check-circle me-1"></i>${tur} kaydınız <strong>${temsilciAdi}</strong> adlı müşteri temsilcimize iletildi. Takip numaranız: <strong>#${takipNo}</strong>`;
        sonuc.classList.remove("d-none");

        const epostaKonusu = "[" + tur + "] " + konu;
        const epostaMetni = "Ad Soyad: " + ad + "\nE-posta: " + eposta + "\nTelefon: " + (telefon || "-") + "\n\n" + mesaj;
        window.location.href = "mailto:" + temsilciEposta + "?subject=" + encodeURIComponent(epostaKonusu) + "&body=" + encodeURIComponent(epostaMetni);

        iletisimFormu.reset();
    });
}


for (const buton of document.querySelectorAll(".sifre-goster")) {
    buton.addEventListener("click", function () {
        const sifreKutusu = document.getElementById(buton.dataset.hedef);
        if (sifreKutusu.type == "password") {
            sifreKutusu.type = "text";
            buton.innerHTML = '<i class="bi bi-eye-slash"></i>';
        } else {
            sifreKutusu.type = "password";
            buton.innerHTML = '<i class="bi bi-eye"></i>';
        }
    });
}


const girisFormu = document.getElementById("girisFormu");

if (girisFormu) {
    girisFormu.addEventListener("submit", function (e) {
        e.preventDefault();
        if (formuKontrolEt(girisFormu) == false) {
            return;
        }
        const sonuc = document.getElementById("girisSonuc");
        sonuc.textContent = "Giriş başarılı! Ana sayfaya yönlendiriliyorsunuz...";
        sonuc.classList.remove("d-none");
        setTimeout(function () {
            window.location.href = "index.html";
        }, 1500);
    });

    const sifreFormu = document.getElementById("sifreFormu");
    sifreFormu.addEventListener("submit", function (e) {
        e.preventDefault();
        if (formuKontrolEt(sifreFormu) == false) {
            return;
        }
        const sonuc = document.getElementById("sifreSonuc");
        sonuc.textContent = "Sıfırlama bağlantısı e-posta adresinize gönderildi.";
        sonuc.classList.remove("d-none");
        sifreFormu.reset();
    });
}


const kayitFormu = document.getElementById("kayitFormu");

if (kayitFormu) {
    const sifre1 = document.getElementById("kayitSifre");
    const sifre2 = document.getElementById("kayitSifre2");
    const gucBar = document.getElementById("sifreGucBar");
    const gucYazi = document.getElementById("sifreGucYazi");

    function sifreleriKarsilastir() {
        if (sifre2.value != "" && sifre1.value == sifre2.value) {
            sifre2.setCustomValidity("");
        } else {
            sifre2.setCustomValidity("Şifreler aynı değil");
        }
    }

    function sifreGucunuGoster() {
        const sifre = sifre1.value;
        let puan = 0;

        if (sifre.length >= 6) puan++;
        if (sifre.length >= 10) puan++;
        if (/[A-Z]/.test(sifre) && /[a-z]/.test(sifre)) puan++;
        if (/[0-9]/.test(sifre)) puan++;
        if (/[^A-Za-z0-9]/.test(sifre)) puan++;

        const yazilar = ["Çok zayıf", "Zayıf", "Orta", "İyi", "Güçlü", "Çok güçlü"];
        const renkler = ["bg-danger", "bg-danger", "bg-warning", "bg-info", "bg-success", "bg-success"];

        if (sifre == "") {
            gucBar.style.width = "0%";
            gucYazi.textContent = "Şifre gücü";
        } else {
            gucBar.style.width = Math.max(puan * 20, 10) + "%";
            gucBar.className = "progress-bar " + renkler[puan];
            gucYazi.textContent = "Şifre gücü: " + yazilar[puan];
        }
    }

    sifre1.addEventListener("input", function () {
        sifreGucunuGoster();
        sifreleriKarsilastir();
    });
    sifre2.addEventListener("input", sifreleriKarsilastir);
    sifreleriKarsilastir();

    kayitFormu.addEventListener("submit", function (e) {
        e.preventDefault();
        if (formuKontrolEt(kayitFormu) == false) {
            return;
        }
        const kullaniciAdi = document.getElementById("kayitKullanici").value;
        const sonuc = document.getElementById("kayitSonuc");
        sonuc.innerHTML = `<i class="bi bi-check-circle me-1"></i>Kayıt başarılı! Hoş geldin <strong>${temizle(kullaniciAdi)}</strong>. <a href="giris.html" class="alert-link">Giriş yap</a>`;
        sonuc.classList.remove("d-none");
        kayitFormu.reset();
        sifreGucunuGoster();
        sifreleriKarsilastir();
    });
}


const sidebarGiris = document.getElementById("sidebarGiris");

if (sidebarGiris) {
    sidebarGiris.addEventListener("submit", function (e) {
        e.preventDefault();
        if (formuKontrolEt(sidebarGiris) == false) {
            return;
        }
        const mesaj = document.getElementById("girisMesaj");
        mesaj.textContent = "Hoş geldin, " + document.getElementById("kullaniciAdi").value + "! Giriş başarılı.";
        mesaj.classList.remove("d-none");
        sidebarGiris.reset();
    });
}


const yukariButon = document.getElementById("yukariCik");

if (yukariButon) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 400) {
            yukariButon.classList.add("goster");
        } else {
            yukariButon.classList.remove("goster");
        }
    });

    yukariButon.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}


const yilYazisi = document.getElementById("yil");

if (yilYazisi) {
    yilYazisi.textContent = new Date().getFullYear();
}
