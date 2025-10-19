const kullanicilar = [
    {ad:"Berkay", yas:24, sehir:"Antalya"},
    {ad:"İlknur", yas:22, sehir:"Kütahya"},
    {ad:"Ege", yas:24, sehir:"İzmir"},
];

// 1. Yeni kullanıcı ekleme.
function yenikullanıcıEkle(ad,yas,sehir){
    kullanicilar.push({ad,yas,sehir});
    console.log(`${ad} sisteme eklendi.`);
}

// 2. Tüm kullanıcıları listeleme
function kullanicilariListele(){
    console.log("\n Kullanıcı Listesi: ");
    kullanicilar.forEach((k, i) => {
        console.log(`${i+1}. ${k.ad} (${k.yas}) yaşında, ${k.sehir})`);
    });
}

// 3. Ortalama yaş hesapla

function ortalamaYas(){
    let toplamYas = 0;
    kullanicilar.forEach(k => toplamYas += k.yas);
    return (toplamYas / kullanicilar.length).toFixed(1);
}

// 4. Ortalama yaşın üstündekileri göster

function ortalamaUstu() {
  const ort = ortalamaYas();
  const liste = kullanicilar.filter(k => k.yas > ort);
  console.log(`\n Ortalama yaş: ${ort}`);
  console.log("Ortalama üstü kullanıcılar:");
  liste.forEach(k => console.log(`- ${k.ad} (${k.yas})`));
}

// 5. Her kullanıcıya 'durum' ekle (map ile)

function durumEkle(){
    const yeniListe = kullanicilar.map(k => ({
        ...k,
        durum: "aktif",
    }));
    console.log("\n Durum eklendi: ");
    console.log(yeniListe);
}

yenikullanıcıEkle("Onur", 26 , "Ordu");
kullanicilariListele();
ortalamaUstu();
durumEkle();