const urunler = [
    {ad:"Protein Bar", adet:100, uretim:"Antalya"},
    {ad:"Bisküvi", adet:80, uretim:"İzmir" },
    {ad:"Yoğurt", adet:5, uretim:"Isparta"},
];

//Yeni ürün ekleme
function yeniurunEkleme (ad,adet,uretim){
    urunler.push({ad,adet,uretim});
    console.log(`${ad} sisteme eklendi.`);
}

//Tüm ürünleri listeleme
function urunListele(){
    console.log("\n Ürünler Listesi: ");
    urunler.forEach((u,i) => {
        console.log(`${i+1}. ${u.ad}. (${u.adet}) adet ürün, ${u.uretim}) `);
    });
}

//Ortalama ürün adet hesaplama
function ortalamaUrun(){
    let toplamUrun = 0;
    urunler.forEach(u => toplamUrun += u.adet);
    return(toplamUrun / urunler.length).toFixed(1);
}

//Ortalama adet üstündekileri gösterme
function ortalamaUstu(){
    const ort = ortalamaUrun();
    const liste = urunler.filter(u => u.adet > ort );
    console.log(`\n Ortalama ürün adedi: ${ort}`)
    console.log("Ortlama adedin üstündeki ürünler: ");
    liste.forEach(u => console.log(`-${u.ad} (${u.adet})`));
}

//Her ürüne stok kontorlü yapma (map ile)
function stokEkle (){
    
    const yeniListe = urunler.map(u => ({
     ...u,
     stok: u.adet < 10 ? "Stok az" : "Stokta var"
    }));
    
    console.log(yeniListe)
}


yeniurunEkleme("Protein Milk", 77 , "Konya");
urunListele();
ortalamaUrun();
ortalamaUstu();
stokEkle();

