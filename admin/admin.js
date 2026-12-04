const kisaAylar = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];

const turRenkleri = {
    "Duyuru": "bg-duyuru",
    "Kampanya": "bg-kampanya",
    "Etkinlik": "bg-etkinlik",
    "Fırsat": "bg-firsat"
};

const durumRenkleri = {
    "Onay Bekliyor": "bg-warning text-dark",
    "Yayında": "bg-primary",
    "Çözüldü": "bg-success",
    "Yeni": "bg-danger",
    "Okundu": "bg-secondary",
    "Yanıtlandı": "bg-success"
};

function tarihYaz(tarih) {
    const parca = tarih.split("-");
    return Number(parca[2]) + " " + kisaAylar[Number(parca[1]) - 1] + " " + parca[0];
}

function bugununTarihi() {
    return new Date().toISOString().substring(0, 10);
}

function temizle(metin) {
    const kutu = document.createElement("div");
    kutu.textContent = metin;
    return kutu.innerHTML.replaceAll('"', "&quot;");
}

function bildirimGoster(mesaj, renk = "success") {
    const kutu = document.getElementById("bildirimKap");
    kutu.insertAdjacentHTML("beforeend", `
        <div class="toast align-items-center text-bg-${renk} border-0" role="status">
            <div class="d-flex">
                <div class="toast-body">${mesaj}</div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Kapat"></button>
            </div>
        </div>`);
    const yeniBildirim = kutu.lastElementChild;
    new bootstrap.Toast(yeniBildirim, { delay: 2500 }).show();
    yeniBildirim.addEventListener("hidden.bs.toast", function () {
        yeniBildirim.remove();
    });
}

function ekIkonu(tur) {
    if (tur == "pdf") {
        return "bi-file-earmark-pdf-fill";
    }
    if (tur == "doc") {
        return "bi-file-earmark-word-fill";
    }
    return "bi-file-earmark-image-fill";
}


let silinecekIslem = null;
const silModalKutusu = document.getElementById("silModal");

function silmeOnayiIste(metin, islem) {
    document.getElementById("silMetin").textContent = metin;
    silinecekIslem = islem;
    bootstrap.Modal.getOrCreateInstance(silModalKutusu).show();
}

if (silModalKutusu) {
    document.getElementById("silOnayla").addEventListener("click", function () {
        silinecekIslem();
        bootstrap.Modal.getOrCreateInstance(silModalKutusu).hide();
    });
}


function menuSayilariniGuncelle() {
    const sorular = veriOku("askme_sorular", varsayilanSorular);
    const mesajlar = veriOku("askme_mesajlar", varsayilanMesajlar);
    const onayBekleyen = sorular.filter(s => s.durum == "Onay Bekliyor").length;
    const yeniMesaj = mesajlar.filter(m => m.durum == "Yeni").length;

    const soruRozeti = document.getElementById("menuSoruSayi");
    const mesajRozeti = document.getElementById("menuMesajSayi");
    const zilRozeti = document.getElementById("zilSayi");
    if (!soruRozeti) {
        return;
    }

    soruRozeti.textContent = onayBekleyen;
    mesajRozeti.textContent = yeniMesaj;
    zilRozeti.textContent = onayBekleyen + yeniMesaj;

    soruRozeti.classList.toggle("d-none", onayBekleyen == 0);
    mesajRozeti.classList.toggle("d-none", yeniMesaj == 0);
    zilRozeti.classList.toggle("d-none", onayBekleyen + yeniMesaj == 0);
}

menuSayilariniGuncelle();


const sifirlaButonu = document.getElementById("veriSifirla");

if (sifirlaButonu) {
    sifirlaButonu.addEventListener("click", function (e) {
        e.preventDefault();
        silmeOnayiIste("Eklediğiniz tüm duyuru, hizmet, soru ve mesaj değişiklikleri silinip örnek veriler geri yüklenecek.", function () {
            localStorage.removeItem("askme_duyurular");
            localStorage.removeItem("askme_hizmetler");
            localStorage.removeItem("askme_sorular");
            localStorage.removeItem("askme_mesajlar");
            location.reload();
        });
    });
}


const adminGirisFormu = document.getElementById("adminGirisFormu");

if (adminGirisFormu) {
    adminGirisFormu.addEventListener("submit", function (e) {
        e.preventDefault();
        if (adminGirisFormu.checkValidity() == false) {
            adminGirisFormu.classList.add("was-validated");
            return;
        }
        location.href = "index.html";
    });
}


if (document.getElementById("panelOzet")) {
    const sorular = veriOku("askme_sorular", varsayilanSorular);
    const mesajlar = veriOku("askme_mesajlar", varsayilanMesajlar);
    const duyurular = veriOku("askme_duyurular", varsayilanDuyurular);

    document.getElementById("panelOnay").textContent = sorular.filter(s => s.durum == "Onay Bekliyor").length;
    document.getElementById("panelMesaj").textContent = mesajlar.filter(m => m.durum == "Yeni").length;
    document.getElementById("panelDuyuru").textContent = duyurular.filter(d => d.yayinda != false).length;

    const sonSorular = document.getElementById("sonSorular");
    for (const s of sorular.slice(0, 5)) {
        sonSorular.innerHTML += `
            <tr>
                <td>${temizle(s.baslik)}</td>
                <td class="d-none d-md-table-cell">${temizle(s.kategori)}</td>
                <td><span class="badge ${durumRenkleri[s.durum]}">${s.durum}</span></td>
            </tr>`;
    }

    const sonMesajlar = document.getElementById("sonMesajlar");
    for (const m of mesajlar.slice(0, 4)) {
        sonMesajlar.innerHTML += `
            <li>
                <div class="mini-ikon"><i class="bi bi-envelope"></i></div>
                <div class="flex-grow-1">
                    <strong class="d-block small">${temizle(m.konu)}</strong>
                    <small class="text-muted">${temizle(m.ad)} · ${m.tur}</small>
                </div>
                <span class="badge ${durumRenkleri[m.durum]}">${m.durum}</span>
            </li>`;
    }
}


const duyuruTablo = document.getElementById("duyuruTablo");

if (duyuruTablo) {
    const duyuruFormu = document.getElementById("duyuruFormu");
    const pdfKutusu = document.getElementById("duyuruPdf");
    const wordKutusu = document.getElementById("duyuruWord");
    const resimKutusu = document.getElementById("duyuruResim");
    const resimOnizleme = document.getElementById("resimOnizleme");
    const filtreButonlari = document.querySelectorAll("#duyuruFiltre .filter-btn");

    let duyurular = veriOku("askme_duyurular", varsayilanDuyurular);
    let duzenlenenId = null;
    let seciliTur = "Tümü";

    document.getElementById("duyuruTarih").value = bugununTarihi();

    function dosyaUygunMu(kutu, uzantilar, enFazlaMB) {
        kutu.setCustomValidity("");
        kutu.classList.remove("is-invalid");

        const dosya = kutu.files[0];
        if (!dosya) {
            return;
        }

        const uzanti = dosya.name.split(".").pop().toLowerCase();
        if (uzantilar.includes(uzanti) == false || dosya.size > enFazlaMB * 1024 * 1024) {
            kutu.setCustomValidity("Dosya uygun değil");
            kutu.classList.add("is-invalid");
        }
    }

    pdfKutusu.addEventListener("change", function () {
        dosyaUygunMu(pdfKutusu, ["pdf"], 5);
    });

    wordKutusu.addEventListener("change", function () {
        dosyaUygunMu(wordKutusu, ["doc", "docx"], 5);
    });

    resimKutusu.addEventListener("change", function () {
        dosyaUygunMu(resimKutusu, ["jpg", "jpeg", "png", "gif", "webp"], 2);
        if (resimKutusu.files[0] && resimKutusu.checkValidity()) {
            resimOnizleme.src = URL.createObjectURL(resimKutusu.files[0]);
            resimOnizleme.classList.remove("d-none");
        } else {
            resimOnizleme.classList.add("d-none");
        }
    });

    function tabloyuDoldur() {
        const aranan = document.getElementById("duyuruAra").value.toLocaleLowerCase("tr");
        let sayi = 0;
        duyuruTablo.innerHTML = "";

        duyurular.sort((a, b) => new Date(b.tarih) - new Date(a.tarih));

        for (const d of duyurular) {
            if (seciliTur != "Tümü" && d.tur != seciliTur) {
                continue;
            }
            if (d.baslik.toLocaleLowerCase("tr").includes(aranan) == false) {
                continue;
            }

            let ekler = '<span class="text-muted small">-</span>';
            if (d.ekler != "") {
                ekler = "";
                for (const ek of d.ekler.split("|")) {
                    const tur = ek.split(":")[0];
                    const ad = ek.split(":")[1];
                    ekler += `<i class="bi ${ekIkonu(tur)} ek-ikon ${tur}" title="${temizle(ad)}"></i>`;
                }
            }

            let yayinda = "";
            if (d.yayinda != false) {
                yayinda = "checked";
            }

            duyuruTablo.innerHTML += `
                <tr>
                    <td class="fw-semibold">${temizle(d.baslik)}</td>
                    <td><span class="badge ${turRenkleri[d.tur]}">${d.tur}</span></td>
                    <td class="text-nowrap">${tarihYaz(d.tarih)}</td>
                    <td>${ekler}</td>
                    <td>
                        <div class="form-check form-switch mb-0">
                            <input class="form-check-input yayin-switch" type="checkbox" role="switch" data-id="${d.id}" ${yayinda} aria-label="Yayında">
                        </div>
                    </td>
                    <td class="text-end text-nowrap">
                        <button type="button" class="btn btn-sm btn-outline-secondary islem-btn duzenle-btn" data-id="${d.id}" title="Düzenle" aria-label="Düzenle"><i class="bi bi-pencil"></i></button>
                        <button type="button" class="btn btn-sm btn-outline-danger islem-btn sil-btn" data-id="${d.id}" title="Sil" aria-label="Sil"><i class="bi bi-trash"></i></button>
                    </td>
                </tr>`;
            sayi++;
        }

        document.getElementById("duyuruToplam").textContent = duyurular.length;
        document.getElementById("duyuruBos").classList.toggle("d-none", sayi > 0);
    }

    function formuTemizle() {
        duyuruFormu.reset();
        duyuruFormu.classList.remove("was-validated");
        for (const kutu of [pdfKutusu, wordKutusu, resimKutusu]) {
            kutu.setCustomValidity("");
            kutu.classList.remove("is-invalid");
        }
        document.getElementById("duyuruTarih").value = bugununTarihi();
        resimOnizleme.classList.add("d-none");
        document.getElementById("mevcutEkler").classList.add("d-none");
        document.getElementById("formBaslik").textContent = "Yeni Duyuru Ekle";
        document.getElementById("kaydetBtn").innerHTML = '<i class="bi bi-plus-lg me-1"></i>Duyuruyu Ekle';
        duzenlenenId = null;
    }

    function duyuruyuDuzenle(duyuru) {
        formuTemizle();
        duzenlenenId = duyuru.id;

        document.getElementById("duyuruBaslik").value = duyuru.baslik;
        document.getElementById("duyuruTur").value = duyuru.tur;
        document.getElementById("duyuruTarih").value = duyuru.tarih;
        document.getElementById("duyuruIcerik").value = duyuru.icerik;
        document.getElementById("duyuruYayin").checked = duyuru.yayinda != false;

        if (duyuru.ekler != "") {
            const dosyaAdlari = duyuru.ekler.split("|").map(ek => ek.split(":")[1]);
            const mevcutEkler = document.getElementById("mevcutEkler");
            mevcutEkler.textContent = "Mevcut ekler: " + dosyaAdlari.join(", ") + " (yeni dosya seçmezseniz korunur)";
            mevcutEkler.classList.remove("d-none");
        }

        document.getElementById("formBaslik").textContent = "Duyuruyu Düzenle";
        document.getElementById("kaydetBtn").innerHTML = '<i class="bi bi-check-lg me-1"></i>Değişiklikleri Kaydet';
        duyuruFormu.scrollIntoView();
    }

    duyuruFormu.addEventListener("submit", function (e) {
        e.preventDefault();
        if (duyuruFormu.checkValidity() == false) {
            duyuruFormu.classList.add("was-validated");
            return;
        }

        const eskiDuyuru = duyurular.find(d => d.id == duzenlenenId);
        let eskiEkler = [];
        if (eskiDuyuru && eskiDuyuru.ekler != "") {
            eskiEkler = eskiDuyuru.ekler.split("|");
        }

        const ekler = [];
        const dosyaKutulari = { pdf: pdfKutusu, doc: wordKutusu, img: resimKutusu };
        for (const tur in dosyaKutulari) {
            const dosya = dosyaKutulari[tur].files[0];
            if (dosya) {
                ekler.push(tur + ":" + dosya.name);
            } else {
                for (const ek of eskiEkler) {
                    if (ek.startsWith(tur + ":")) {
                        ekler.push(ek);
                    }
                }
            }
        }

        const yeniDuyuru = {
            id: duzenlenenId || Date.now(),
            baslik: document.getElementById("duyuruBaslik").value.trim(),
            tur: document.getElementById("duyuruTur").value,
            tarih: document.getElementById("duyuruTarih").value,
            icerik: document.getElementById("duyuruIcerik").value.trim(),
            ekler: ekler.join("|"),
            yayinda: document.getElementById("duyuruYayin").checked
        };

        if (eskiDuyuru) {
            duyurular[duyurular.indexOf(eskiDuyuru)] = yeniDuyuru;
            bildirimGoster("Duyuru güncellendi.");
        } else {
            duyurular.push(yeniDuyuru);
            bildirimGoster("Duyuru eklendi.");
        }

        veriKaydet("askme_duyurular", duyurular);
        formuTemizle();
        tabloyuDoldur();
    });

    document.getElementById("formTemizle").addEventListener("click", formuTemizle);

    duyuruTablo.addEventListener("click", function (e) {
        const buton = e.target.closest("button");
        if (!buton) {
            return;
        }

        const duyuru = duyurular.find(d => d.id == buton.dataset.id);

        if (buton.classList.contains("duzenle-btn")) {
            duyuruyuDuzenle(duyuru);
        }

        if (buton.classList.contains("sil-btn")) {
            silmeOnayiIste('"' + duyuru.baslik + '" duyurusu silinecek.', function () {
                duyurular = duyurular.filter(d => d.id != duyuru.id);
                veriKaydet("askme_duyurular", duyurular);
                formuTemizle();
                tabloyuDoldur();
                bildirimGoster("Duyuru silindi.", "danger");
            });
        }
    });

    duyuruTablo.addEventListener("change", function (e) {
        if (e.target.classList.contains("yayin-switch") == false) {
            return;
        }
        const duyuru = duyurular.find(d => d.id == e.target.dataset.id);
        duyuru.yayinda = e.target.checked;
        veriKaydet("askme_duyurular", duyurular);

        if (duyuru.yayinda) {
            bildirimGoster("Duyuru yayına alındı.");
        } else {
            bildirimGoster("Duyuru yayından kaldırıldı.", "secondary");
        }
    });

    for (const buton of filtreButonlari) {
        buton.addEventListener("click", function () {
            for (const b of filtreButonlari) {
                b.classList.remove("active");
            }
            buton.classList.add("active");
            seciliTur = buton.dataset.tur;
            tabloyuDoldur();
        });
    }

    document.getElementById("duyuruAra").addEventListener("input", tabloyuDoldur);
    tabloyuDoldur();
}


const hizmetKartlari = document.getElementById("hizmetKartlari");

if (hizmetKartlari) {
    const hizmetFormu = document.getElementById("hizmetFormu");
    const hizmetModal = new bootstrap.Modal(document.getElementById("hizmetModal"));
    const kapakKutusu = document.getElementById("hizmetKapak");
    const kapakOnizleme = document.getElementById("kapakOnizleme");

    let hizmetler = veriOku("askme_hizmetler", varsayilanHizmetler);
    let duzenlenenHizmet = null;

    function anahtarOlustur(baslik) {
        let anahtar = baslik.toLocaleLowerCase("tr")
            .replaceAll("ç", "c").replaceAll("ğ", "g").replaceAll("ı", "i")
            .replaceAll("ö", "o").replaceAll("ş", "s").replaceAll("ü", "u")
            .replace(/[^a-z0-9]+/g, "-");

        if (anahtar.startsWith("-")) {
            anahtar = anahtar.substring(1);
        }
        if (anahtar.endsWith("-")) {
            anahtar = anahtar.substring(0, anahtar.length - 1);
        }

        if (hizmetler[anahtar]) {
            anahtar = anahtar + "-" + Date.now();
        }
        return anahtar;
    }

    function kartlariDoldur() {
        hizmetKartlari.innerHTML = "";

        for (const anahtar in hizmetler) {
            const h = hizmetler[anahtar];

            let sliderRozeti = '<span class="badge bg-secondary">Slider dışı</span>';
            if (h.slider != false) {
                sliderRozeti = '<span class="badge bg-success"><i class="bi bi-collection-play"></i> Slider</span>';
            }

            hizmetKartlari.innerHTML += `
                <div class="col-md-6 col-xl-4">
                    <div class="panel-kart hizmet-kart p-0 overflow-hidden d-flex flex-column">
                        <img src="../${h.gorseller[0]}" alt="${temizle(h.baslik)}" class="w-100">
                        <div class="p-3 d-flex flex-column flex-grow-1">
                            <div class="d-flex justify-content-between align-items-start mb-1">
                                <span class="badge bg-duyuru">${temizle(h.kategori)}</span>
                                ${sliderRozeti}
                            </div>
                            <h3 class="h6 fw-bold mb-1">${temizle(h.baslik)}</h3>
                            <p class="fw-bold mb-2" style="color: var(--primary-dark)">${temizle(h.fiyat)} <small class="text-muted fw-normal">${h.periyot}</small></p>
                            <small class="text-muted mb-3">${h.ozellikler.length} özellik</small>
                            <div class="d-flex gap-2 mt-auto">
                                <button type="button" class="btn btn-sm btn-ana flex-grow-1 duzenle-btn" data-k="${anahtar}"><i class="bi bi-pencil me-1"></i>Düzenle</button>
                                <a href="../hizmet-detay.html?id=${anahtar}" target="_blank" class="btn btn-sm btn-outline-secondary islem-btn" title="Sitede gör" aria-label="Sitede gör"><i class="bi bi-box-arrow-up-right"></i></a>
                                <button type="button" class="btn btn-sm btn-outline-danger islem-btn sil-btn" data-k="${anahtar}" title="Sil" aria-label="Sil"><i class="bi bi-trash"></i></button>
                            </div>
                        </div>
                    </div>
                </div>`;
        }

        document.getElementById("hizmetSayisi").textContent = Object.keys(hizmetler).length;
    }

    function hizmetPenceresiniAc(anahtar) {
        hizmetFormu.reset();
        hizmetFormu.classList.remove("was-validated");
        kapakOnizleme.classList.add("d-none");
        duzenlenenHizmet = anahtar;

        if (anahtar) {
            const h = hizmetler[anahtar];
            document.getElementById("hizmetModalBaslik").textContent = "Hizmeti Düzenle";
            document.getElementById("hizmetAd").value = h.baslik;
            document.getElementById("hizmetKategori").value = h.kategori;
            document.getElementById("hizmetFiyat").value = h.fiyat;
            document.getElementById("hizmetPeriyot").value = h.periyot;
            document.getElementById("hizmetOzellik").value = h.ozellikler.join("\n");
            document.getElementById("hizmetSlider").checked = h.slider != false;
            kapakOnizleme.src = "../" + h.gorseller[0];
            kapakOnizleme.classList.remove("d-none");
        } else {
            document.getElementById("hizmetModalBaslik").textContent = "Yeni Hizmet Ekle";
        }

        hizmetModal.show();
    }

    kapakKutusu.addEventListener("change", function () {
        if (kapakKutusu.files[0]) {
            kapakOnizleme.src = URL.createObjectURL(kapakKutusu.files[0]);
            kapakOnizleme.classList.remove("d-none");
        }
    });

    document.getElementById("yeniHizmetBtn").addEventListener("click", function () {
        hizmetPenceresiniAc(null);
    });

    hizmetKartlari.addEventListener("click", function (e) {
        const buton = e.target.closest("button");
        if (!buton) {
            return;
        }
        const anahtar = buton.dataset.k;

        if (buton.classList.contains("duzenle-btn")) {
            hizmetPenceresiniAc(anahtar);
        }

        if (buton.classList.contains("sil-btn")) {
            silmeOnayiIste('"' + hizmetler[anahtar].baslik + '" hizmeti silinecek.', function () {
                delete hizmetler[anahtar];
                veriKaydet("askme_hizmetler", hizmetler);
                kartlariDoldur();
                bildirimGoster("Hizmet silindi.", "danger");
            });
        }
    });

    hizmetFormu.addEventListener("submit", function (e) {
        e.preventDefault();
        if (hizmetFormu.checkValidity() == false) {
            hizmetFormu.classList.add("was-validated");
            return;
        }

        const ozellikler = [];
        for (const satir of document.getElementById("hizmetOzellik").value.split("\n")) {
            if (satir.trim() != "") {
                ozellikler.push(satir.trim());
            }
        }

        let fiyat = document.getElementById("hizmetFiyat").value.trim();
        if (fiyat.includes("₺") == false) {
            fiyat = fiyat + " ₺";
        }

        let gorseller = ["images/slider-web.jpg", "images/slider-tasarim.jpg", "images/slider-mentorluk.png"];
        let bilgiler = { "Süre": "-", "Seviye": "Tüm seviyeler", "Destek": "Forum", "Sertifika": "Yok" };
        let yorum = 0;
        if (duzenlenenHizmet) {
            gorseller = hizmetler[duzenlenenHizmet].gorseller;
            bilgiler = hizmetler[duzenlenenHizmet].bilgiler;
            yorum = hizmetler[duzenlenenHizmet].yorum;
        }

        const baslik = document.getElementById("hizmetAd").value.trim();
        const yeniHizmet = {
            baslik: baslik,
            kategori: document.getElementById("hizmetKategori").value.trim(),
            fiyat: fiyat,
            periyot: document.getElementById("hizmetPeriyot").value,
            yorum: yorum,
            slider: document.getElementById("hizmetSlider").checked,
            ozellikler: ozellikler,
            gorseller: gorseller,
            bilgiler: bilgiler
        };

        if (duzenlenenHizmet) {
            hizmetler[duzenlenenHizmet] = yeniHizmet;
            bildirimGoster("Hizmet güncellendi.");
        } else {
            hizmetler[anahtarOlustur(baslik)] = yeniHizmet;
            bildirimGoster("Hizmet eklendi.");
        }

        veriKaydet("askme_hizmetler", hizmetler);
        hizmetModal.hide();
        kartlariDoldur();
    });

    kartlariDoldur();
}


const soruTablo = document.getElementById("soruTablo");

if (soruTablo) {
    const filtreButonlari = document.querySelectorAll("#soruFiltre .filter-btn");
    let sorular = veriOku("askme_sorular", varsayilanSorular);
    let seciliDurum = "Tümü";

    function sorulariDoldur() {
        const aranan = document.getElementById("soruAra").value.toLocaleLowerCase("tr");
        let sayi = 0;
        soruTablo.innerHTML = "";

        for (const s of sorular) {
            if (seciliDurum != "Tümü" && s.durum != seciliDurum) {
                continue;
            }
            if ((s.baslik + " " + s.yazar).toLocaleLowerCase("tr").includes(aranan) == false) {
                continue;
            }

            let butonlar = "";
            if (s.durum == "Onay Bekliyor") {
                butonlar += `<button type="button" class="btn btn-sm btn-success islem-btn" data-islem="onayla" data-id="${s.id}" title="Onayla" aria-label="Onayla"><i class="bi bi-check-lg"></i></button> `;
            }
            if (s.durum == "Yayında") {
                butonlar += `<button type="button" class="btn btn-sm btn-outline-success islem-btn" data-islem="cozuldu" data-id="${s.id}" title="Çözüldü işaretle" aria-label="Çözüldü işaretle"><i class="bi bi-patch-check"></i></button> `;
            }
            butonlar += `<button type="button" class="btn btn-sm btn-outline-danger islem-btn" data-islem="sil" data-id="${s.id}" title="Sil" aria-label="Sil"><i class="bi bi-trash"></i></button>`;

            soruTablo.innerHTML += `
                <tr>
                    <td class="fw-semibold">${temizle(s.baslik)}</td>
                    <td class="d-none d-md-table-cell">${temizle(s.kategori)}</td>
                    <td class="d-none d-lg-table-cell">${temizle(s.yazar)}</td>
                    <td class="d-none d-lg-table-cell text-nowrap">${tarihYaz(s.tarih)}</td>
                    <td class="d-none d-sm-table-cell">${s.cevap}</td>
                    <td><span class="badge ${durumRenkleri[s.durum]}">${s.durum}</span></td>
                    <td class="text-end text-nowrap">${butonlar}</td>
                </tr>`;
            sayi++;
        }

        document.getElementById("soruBos").classList.toggle("d-none", sayi > 0);

        for (const buton of filtreButonlari) {
            const durum = buton.dataset.durum;
            let adet = sorular.length;
            if (durum != "Tümü") {
                adet = sorular.filter(s => s.durum == durum).length;
            }
            buton.querySelector(".sayi").textContent = adet;
        }

        menuSayilariniGuncelle();
    }

    soruTablo.addEventListener("click", function (e) {
        const buton = e.target.closest("button");
        if (!buton) {
            return;
        }

        const soru = sorular.find(s => s.id == buton.dataset.id);
        const islem = buton.dataset.islem;

        if (islem == "onayla") {
            soru.durum = "Yayında";
            bildirimGoster("Soru onaylandı ve yayına alındı.");
        } else if (islem == "cozuldu") {
            soru.durum = "Çözüldü";
            bildirimGoster("Soru çözüldü olarak işaretlendi.");
        } else if (islem == "sil") {
            silmeOnayiIste('"' + soru.baslik + '" sorusu silinecek.', function () {
                sorular = sorular.filter(s => s.id != soru.id);
                veriKaydet("askme_sorular", sorular);
                sorulariDoldur();
                bildirimGoster("Soru silindi.", "danger");
            });
            return;
        }

        veriKaydet("askme_sorular", sorular);
        sorulariDoldur();
    });

    for (const buton of filtreButonlari) {
        buton.addEventListener("click", function () {
            for (const b of filtreButonlari) {
                b.classList.remove("active");
            }
            buton.classList.add("active");
            seciliDurum = buton.dataset.durum;
            sorulariDoldur();
        });
    }

    document.getElementById("soruAra").addEventListener("input", sorulariDoldur);
    sorulariDoldur();
}


const mesajTablo = document.getElementById("mesajTablo");

if (mesajTablo) {
    const mesajModal = new bootstrap.Modal(document.getElementById("mesajModal"));
    const filtreButonlari = document.querySelectorAll("#mesajFiltre .filter-btn");
    let mesajlar = veriOku("askme_mesajlar", varsayilanMesajlar);
    let seciliTur = "Tümü";
    let acikMesaj = null;

    function mesajlariDoldur() {
        let sayi = 0;
        mesajTablo.innerHTML = "";

        for (const m of mesajlar) {
            if (seciliTur != "Tümü" && m.tur != seciliTur) {
                continue;
            }

            let yeniSinifi = "";
            if (m.durum == "Yeni") {
                yeniSinifi = "yeni";
            }

            mesajTablo.innerHTML += `
                <tr class="mesaj-satir ${yeniSinifi}" data-id="${m.id}" tabindex="0">
                    <td><span class="badge ${durumRenkleri[m.durum]}">${m.durum}</span></td>
                    <td>${temizle(m.ad)}<small class="d-block text-muted d-md-none">${m.tur}</small></td>
                    <td class="d-none d-md-table-cell">${m.tur}</td>
                    <td>${temizle(m.konu)}</td>
                    <td class="d-none d-lg-table-cell">${m.temsilci}</td>
                    <td class="d-none d-sm-table-cell text-nowrap">${tarihYaz(m.tarih)}</td>
                </tr>`;
            sayi++;
        }

        document.getElementById("mesajBos").classList.toggle("d-none", sayi > 0);
        menuSayilariniGuncelle();
    }

    function mesajiAc(id) {
        acikMesaj = mesajlar.find(m => m.id == id);

        document.getElementById("mmKonu").textContent = acikMesaj.konu;
        document.getElementById("mmTur").textContent = acikMesaj.tur;
        document.getElementById("mmAd").textContent = acikMesaj.ad;
        document.getElementById("mmEposta").textContent = acikMesaj.eposta;
        document.getElementById("mmTelefon").textContent = acikMesaj.telefon || "-";
        document.getElementById("mmTemsilci").textContent = acikMesaj.temsilci;
        document.getElementById("mmTarih").textContent = tarihYaz(acikMesaj.tarih);
        document.getElementById("mmTakip").textContent = "#" + acikMesaj.takip;
        document.getElementById("mmMesaj").textContent = acikMesaj.mesaj;
        document.getElementById("mmYanitla").href = "mailto:" + acikMesaj.eposta + "?subject=" + encodeURIComponent("Ynt: " + acikMesaj.konu + " (#" + acikMesaj.takip + ")");

        if (acikMesaj.durum == "Yeni") {
            acikMesaj.durum = "Okundu";
            veriKaydet("askme_mesajlar", mesajlar);
            mesajlariDoldur();
        }

        mesajModal.show();
    }

    mesajTablo.addEventListener("click", function (e) {
        const satir = e.target.closest("tr");
        if (satir) {
            mesajiAc(satir.dataset.id);
        }
    });

    mesajTablo.addEventListener("keydown", function (e) {
        if (e.key == "Enter" && e.target.matches("tr")) {
            mesajiAc(e.target.dataset.id);
        }
    });

    document.getElementById("mmYanitla").addEventListener("click", function () {
        acikMesaj.durum = "Yanıtlandı";
        veriKaydet("askme_mesajlar", mesajlar);
        mesajlariDoldur();
        mesajModal.hide();
        bildirimGoster("Mesaj yanıtlandı olarak işaretlendi.");
    });

    document.getElementById("mmSil").addEventListener("click", function () {
        const silinecekMesaj = acikMesaj;
        mesajModal.hide();
        silmeOnayiIste('"' + silinecekMesaj.konu + '" mesajı silinecek.', function () {
            mesajlar = mesajlar.filter(m => m.id != silinecekMesaj.id);
            veriKaydet("askme_mesajlar", mesajlar);
            mesajlariDoldur();
            bildirimGoster("Mesaj silindi.", "danger");
        });
    });

    for (const buton of filtreButonlari) {
        buton.addEventListener("click", function () {
            for (const b of filtreButonlari) {
                b.classList.remove("active");
            }
            buton.classList.add("active");
            seciliTur = buton.dataset.tur;
            mesajlariDoldur();
        });
    }

    mesajlariDoldur();
}
