const loremMetin = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi adipiscing gravida odio, sit amet suscipit risus ultrices eu. Duis dapibus aliquam mi, eget euismod sem scelerisque ut. Vivamus at elit quis urna adipiscing iaculis. Curabitur vitae velit in neque dictum blandit.";

const varsayilanDuyurular = [
    { id: 1, baslik: "Mentorlukta indirim", tarih: "2026-11-28", tur: "Kampanya", icerik: loremMetin, ekler: "pdf:kampanya.pdf|img:afis.jpg", yayinda: true },
    { id: 2, baslik: "Yeni kategori eklendi", tarih: "2026-11-24", tur: "Duyuru", icerik: loremMetin, ekler: "doc:kurallar.docx", yayinda: true },
    { id: 3, baslik: "Kod maratonu duyurusu", tarih: "2026-11-20", tur: "Etkinlik", icerik: loremMetin, ekler: "pdf:program.pdf|img:poster.png|doc:basvuru.docx", yayinda: true },
    { id: 4, baslik: "Site bakım çalışması", tarih: "2026-11-15", tur: "Duyuru", icerik: loremMetin, ekler: "", yayinda: true },
    { id: 5, baslik: "Öğrencilere özel fırsat", tarih: "2026-11-10", tur: "Fırsat", icerik: loremMetin, ekler: "img:rehber.png|pdf:premium.pdf", yayinda: true },
    { id: 6, baslik: "Ekim ayı en iyi cevap ödülleri", tarih: "2026-10-30", tur: "Duyuru", icerik: loremMetin, ekler: "pdf:odul_listesi.pdf", yayinda: true },
    { id: 7, baslik: "Web tasarım semineri", tarih: "2026-10-22", tur: "Etkinlik", icerik: loremMetin, ekler: "pdf:seminer.pdf|doc:katilim_formu.docx", yayinda: true },
    { id: 8, baslik: "Yıllık üyelikte %20 indirim", tarih: "2026-10-15", tur: "Kampanya", icerik: loremMetin, ekler: "img:indirim.jpg", yayinda: true },
    { id: 9, baslik: "Site kuralları güncellendi", tarih: "2026-10-08", tur: "Duyuru", icerik: loremMetin, ekler: "pdf:site_kurallari.pdf|doc:degisiklikler.docx", yayinda: true },
    { id: 10, baslik: "Ücretsiz CV inceleme", tarih: "2026-10-02", tur: "Fırsat", icerik: loremMetin, ekler: "", yayinda: true }
];

const varsayilanHizmetler = {
    web: {
        baslik: "Web Geliştirme Desteği",
        kategori: "Yazılım",
        fiyat: "299 ₺",
        periyot: "/ ay",
        yorum: 12,
        slider: true,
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
        slider: true,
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
        slider: true,
        ozellikler: ["Haftada 1 birebir görüşme", "Kişisel yol haritası", "CV ve portfolyo inceleme", "Mülakat provası"],
        gorseller: ["images/slider-mentorluk.png", "images/slider-web.jpg", "images/slider-tasarim.jpg"],
        bilgiler: { "Süre": "3 Ay", "Seviye": "Başlangıç", "Destek": "Birebir görüşme", "Sertifika": "Var" }
    }
};

const varsayilanSorular = [
    { id: 1, baslik: "Bootstrap dropdown menü çalışmıyor", kategori: "Bootstrap", yazar: "Ahmet Yılmaz", tarih: "2026-12-04", cevap: 12, durum: "Çözüldü" },
    { id: 2, baslik: "Grid mi Flexbox mı?", kategori: "CSS", yazar: "Ayşe Demir", tarih: "2026-12-04", cevap: 7, durum: "Yayında" },
    { id: 3, baslik: "Fetch ile gelen veriyi tabloya yazdırma", kategori: "JavaScript", yazar: "Mehmet Kaya", tarih: "2026-12-03", cevap: 15, durum: "Çözüldü" },
    { id: 4, baslik: "Semantik etiketler SEO için önemli mi?", kategori: "HTML", yazar: "Zeynep Arslan", tarih: "2026-12-03", cevap: 5, durum: "Yayında" },
    { id: 5, baslik: "Figma tasarımını koda dökmek", kategori: "Tasarım", yazar: "Ahmet Yılmaz", tarih: "2026-12-02", cevap: 9, durum: "Yayında" },
    { id: 7, baslik: "Service worker nasıl kullanılır?", kategori: "JavaScript", yazar: "Can Öz", tarih: "2026-12-04", cevap: 0, durum: "Onay Bekliyor" },
    { id: 8, baslik: "Android koyu tema", kategori: "Mobil", yazar: "Elif Su", tarih: "2026-12-04", cevap: 0, durum: "Onay Bekliyor" },
    { id: 9, baslik: "Form elemanlarını yan yana dizmek", kategori: "CSS", yazar: "Ayşe Demir", tarih: "2026-12-01", cevap: 4, durum: "Çözüldü" },
    { id: 10, baslik: "Tablo responsive nasıl yapılır?", kategori: "HTML", yazar: "Mehmet Kaya", tarih: "2026-11-30", cevap: 3, durum: "Çözüldü" },
    { id: 11, baslik: "Modal içinde form gönderme", kategori: "Bootstrap", yazar: "Zeynep Arslan", tarih: "2026-11-29", cevap: 2, durum: "Yayında" }
];

const varsayilanMesajlar = [
    { id: 1, ad: "Ali Veli", eposta: "ali@ornek.com", telefon: "0532 111 22 33", tur: "Şikayet", konu: "Sayfa geç açılıyor", mesaj: loremMetin, temsilci: "Zeynep Arslan", tarih: "2026-12-04", takip: "418273", durum: "Yeni" },
    { id: 2, ad: "Fatma Yıldız", eposta: "fatma@ornek.com", telefon: "", tur: "Öneri", konu: "Koyu tema olsa güzel olur", mesaj: loremMetin, temsilci: "Ayşe Demir", tarih: "2026-12-03", takip: "382910", durum: "Yeni" },
    { id: 3, ad: "Emre Can", eposta: "emre@ornek.com", telefon: "0544 333 44 55", tur: "Bilgi Talebi", konu: "Mentorluk ücreti hakkında", mesaj: loremMetin, temsilci: "Mehmet Kaya", tarih: "2026-12-02", takip: "275611", durum: "Okundu" },
    { id: 4, ad: "Selin Ak", eposta: "selin@ornek.com", telefon: "", tur: "Öneri", konu: "Python kategorisi eklenebilir", mesaj: loremMetin, temsilci: "Ayşe Demir", tarih: "2026-11-29", takip: "190334", durum: "Yanıtlandı" }
];

function veriOku(anahtar, varsayilan) {
    const kayit = localStorage.getItem(anahtar);
    if (kayit) {
        return JSON.parse(kayit);
    }
    return JSON.parse(JSON.stringify(varsayilan));
}

function veriKaydet(anahtar, veri) {
    localStorage.setItem(anahtar, JSON.stringify(veri));
}
