export function whatsappForService(serviceName?: string, guestCount?: 500 | 1000) {
  const subject = serviceName ? `${serviceName} için` : 'lokma hizmeti için';
  const message = `Merhaba Hanifi Usta, ${subject} bilgi ve teklif almak istiyorum.\nTarih:\nKonum (il/ilçe):\nYaklaşık kişi sayısı:${guestCount ? ' ' + guestCount : ''}\nİkrama başlama saati:`;
  return `https://wa.me/905306902501?text=${encodeURIComponent(message)}`;
}
export const whatsapp=whatsappForService();
export const services=[
{slug:'izmir-lokmasi',name:'İzmir lokması',tag:'Bildiğiniz halka lokma',body:'Ortası delik halka lokma, şerbetiyle buluşup ikrama hazır olur. Hayır, mevlit ve özel günlerde tercih edebilirsiniz. Hazırlık ve servis koşullarını organizasyon yerine göre birlikte netleştiriyoruz.'},
{slug:'saray-lokmasi',name:'Saray lokması',tag:'Küçük, yuvarlak lokmalar',body:'Saray lokması küçük ve yuvarlak hazırlanır. Halka lokmaya alternatif arayanlar için. Kişi sayısı, tarih ve adres bilgisiyle organizasyonunuza uygun ikramı planlayabiliriz.'},
{slug:'hayir-lokmasi',name:'Hayır lokması',tag:'Paylaşmak için bir araya',body:'İstanbul’da hayır lokması için yerinde İzmir lokması ve saray lokması döküyoruz. Lokma dağıtımı planınız için tarihi, konumu ve yaklaşık kişi sayısını iletin; hazırlık alanını ve ikram saatini birlikte netleştirelim.'},
{slug:'mevlit-lokmasi',name:'Mevlit lokması',tag:'Misafirlerinize lokma ikramı',body:'Mevlit sonrası lokma ikramı için programın tahmini bitiş saatini ve misafir sayısını paylaşın. İzmir lokması veya saray lokması tercihinize göre servis saatini ve teklifi birlikte netleştirelim.'}
];

// Sayfa metni ve metadata ayrı tutulur; fiyat/kapasite gibi doğrulanmamış vaatler eklenmez.
export const serviceDetails = {
  'izmir-lokmasi': {
    title: 'İstanbul İzmir Lokması · Halka Lokma Siparişi',
    heading: 'İstanbul’da İzmir lokması dökümü',
    description: 'İstanbul’da halka İzmir lokması siparişi ve yerinde döküm. Hayır veya mevlit için halka lokmayı inceleyin; tarih, ilçe ve kişi sayısıyla teklif alın.',
    orderTitle: 'İstanbul’da İzmir lokması siparişi',
    orderText: 'İzmir lokması, tatlının halka biçimini anlatır. İstanbul’da halka lokma siparişi vermek için organizasyon tarihini, adresini ve yaklaşık kişi sayısını paylaşın. Hayır veya mevlit için lokma döktürmek istediğinizde ikram saatini de belirtin. Konuma göre hazırlık alanını ve hizmet uygunluğunu birlikte değerlendirelim.',
    planningTitle: 'Halka lokma ikramı nasıl planlanır?',
    planning: 'İzmir lokması ortası delik halka biçimindedir. İkram için bu biçimi tercih ediyorsanız mesajınızda halka lokma istediğinizi belirtin. Tarih, konum, yaklaşık kişi sayısı ve ikrama başlamak istediğiniz saat üzerinden hazırlık ve servis koşullarını birlikte konuşalım.',
    questions: [
      ['İzmir lokması ile saray lokması aynı mı?', 'İzmir lokması halka, saray lokması küçük ve yuvarlak biçimindedir. Hangi lokmayı istediğinizi teklif alırken belirtebilirsiniz.'],
      ['Lokma döktürme fiyatını nasıl öğrenebilirim?', 'Tarih, organizasyon adresi, kişi sayısı ve lokma tercihinizi iletin. Güncel teklif, hazırlık ve servis koşulları görüşüldükten sonra netleşir.'],
      ['300 veya 500 kişilik lokma fiyatını nasıl öğrenebilirim?', 'Planladığınız kişi sayısını, tarihi ve İstanbul’daki organizasyon konumunu iletin. İkram miktarını, servis kapsamını ve o gün için uygunluğu birlikte teyit ederek güncel teklif isteyin.'],
      ['Lokma siparişi internetten kesinleşiyor mu?', 'Sitedeki bağlantı WhatsApp görüşmesini açar. Mesaj göndermek siparişin kesinleştiği anlamına gelmez; müsaitlik, teklif ve servis planını Hanifi Usta ile teyit edin.'],
    ],
  },
  'saray-lokmasi': {
    title: 'Saray Lokması Siparişi · İstanbul’da Yuvarlak Lokma',
    heading: 'İstanbul’da saray lokması siparişi',
    description: 'Küçük, yuvarlak saray lokması: İstanbul’da hayır, mevlit ve özel günler için yerinde döküm. Ürünü inceleyin, organizasyonunuz için güncel teklif alın.',
    orderTitle: 'Yuvarlak lokma siparişi verirken',
    orderText: 'Saray lokması siparişi, halka yerine küçük ve yuvarlak lokma ikram etmek isteyenler içindir. İstanbul ve çevre illerdeki organizasyonunuz için lokma türünü, tarihi, adresi ve tahmini misafir sayısını mesajınıza ekleyin. Aynı etkinlikte farklı lokma çeşitleri düşünüyorsanız tercihlerinizi teklif aşamasında konuşalım.',
    planningTitle: 'Saray lokmasını ne zaman tercih edebilirsiniz?',
    planning: 'Halka yerine küçük ve yuvarlak lokma ikram etmek istediğinizde saray lokmasını seçebilirsiniz. Hayır, mevlit veya özel gün programınız için tercih ettiğiniz lokma türünü, tarihi ve misafir sayısını belirtin. Hazırlık alanını ve servis saatini organizasyon yerine göre birlikte değerlendirelim.',
    questions: [
      ['Saray lokmasının şekli nasıldır?', 'Saray lokması küçük ve yuvarlak hazırlanır. Ortası delik halka biçimini istiyorsanız İzmir lokması sayfasını inceleyebilirsiniz.'],
      ['Saray lokması fiyatları nasıl belirlenir?', 'Organizasyon tarihini, adresini, yaklaşık kişi sayısını ve saray lokması istediğinizi yazın. Güncel teklif ile müsaitliği birlikte netleştirelim.'],
      ['Hayır veya mevlit için saray lokması seçebilir miyim?', 'Yuvarlak lokma tercih ediyorsanız teklif isterken saray lokması istediğinizi belirtin. İkram ve servis koşullarını organizasyonunuza göre görüşelim.'],
    ],
  },
  'hayir-lokmasi': {
    title: 'İstanbul Hayır Lokması · Yerinde Döküm ve Dağıtım',
    heading: 'İstanbul’da hayır lokması ve lokma dağıtımı',
    description: 'İstanbul’da hayır lokması siparişi: yerinde halka veya yuvarlak lokma dökümü. Dağıtım planını inceleyin; tarih, ilçe ve kişi sayısıyla teklif alın.',
    orderTitle: 'Hayır lokması siparişi ve dağıtım planı',
    orderText: 'Hayır için lokma döktürmek istediğinizde dağıtım yerini ve saatini belirleyerek başlayın. İstanbul’da hayır lokması siparişi verirken konumu, tarihi, kişi sayısını ve halka ya da yuvarlak lokma tercihinizi iletin. Lokma dağıtımının yapılacağı alandaki erişimi ve hazırlık koşullarını önceden görüşelim; yerle ilgili izin gerekip gerekmediğini organizasyon öncesinde netleştirin.',
    planningTitle: 'Hayır lokması dağıtımı için neler gerekir?',
    planning: 'Hayır lokması dağıtımında önce tarihi, dağıtım yerini ve yaklaşık kişi sayısını belirleyin. Halka İzmir lokması veya yuvarlak saray lokması tercihinizi iletin. İkrama başlama saatini ve yerinde hazırlık için alanın uygunluğunu birlikte değerlendirelim.',
    questions: [
      ['Hayır lokması için hangi lokma seçilebilir?', 'Halka İzmir lokması veya küçük, yuvarlak saray lokmasını tercih edebilirsiniz. Seçiminizi teklif isterken belirtin.'],
      ['Hayır lokması döktürme fiyatları neye göre değişir?', 'Kişi sayısı, tarih, konum ve hazırlık koşulları teklifin belirlenmesinde kullanılır. Sitede sabit bir fiyat listesi yerine organizasyonunuza göre güncel teklif verilir.'],
      ['Lokma hayrı için ne zaman iletişime geçmeliyim?', 'Tarih ve dağıtım yeri belli olduğunda müsaitliği sorun. Kesin servis saatini ve siparişin onaylandığını doğrudan görüşmede teyit edin.'],
    ],
  },
  'mevlit-lokmasi': {
    title: 'Mevlit Lokması · İstanbul’da Yerinde Lokma Dökümü',
    heading: 'Mevlit için lokma ikramı',
    description: 'İstanbul’da mevlit sonrası lokma ikramı için halka İzmir lokması veya saray lokması seçin. Programınıza göre yerinde döküm ve servis planını görüşün.',
    orderTitle: 'Mevlüt için lokma siparişi',
    orderText: 'Mevlit programında ikramın ne zaman başlayacağı, sipariş planının bir parçasıdır. Programın tahmini bitiş saatiyle birlikte adresi ve misafir sayısını paylaşın. İstanbul’da mevlit için lokma döktürmek istediğinizde halka İzmir lokması veya saray lokması tercihinizi belirtin; servis ayrıntılarını programınıza göre görüşelim.',
    planningTitle: 'Mevlit sonrası ikram saati nasıl planlanır?',
    planning: 'Mevlit için lokma siparişi verirken programın tahmini bitiş saatini belirtin. Organizasyon adresi ve misafir sayısıyla birlikte bu bilgi, hazırlık ve ikram saatini görüşmemizi sağlar. Halka İzmir lokması veya yuvarlak saray lokması tercihinizi mesajınıza ekleyin.',
    questions: [
      ['Mevlit için ne zaman iletişime geçmeliyim?', 'Tarih ve konum belli olduğunda müsaitliği sorabilirsiniz. Siparişin kesinleşmesini ve servis ayrıntılarını doğrudan Hanifi Usta ile görüşün.'],
      ['Programın saati henüz kesin değilse ne yazmalıyım?', 'Planladığınız tarihi, konumu, kişi sayısını ve tahmini bitiş saatini paylaşın. Kesinleşmeyen saat bilgisini de mesajınızda belirtin.'],
      ['Mevlit lokması döktürme fiyatını nasıl öğrenebilirim?', 'Misafir sayısı, tarih, adres ve lokma türünü ileterek güncel teklif isteyin. Program bitiş saatini de paylaşmanız servis planını görüşmemize yardımcı olur.'],
    ],
  },
};

// Hazırlık önerileri hizmet vaadi veya kesin paket kapsamı değildir.
export const servicePreparation = {
  'izmir-lokmasi': {
    label: 'HALKA LOKMA',
    title: 'Halka lokmayı seçtiyseniz',
    introduction: 'İzmir lokması ürünün adıdır; ikramın İzmir’de yapılacağı anlamına gelmez. İstanbul’daki organizasyonunuz için halka biçimini seçip hazırlık yerini ve servis saatini birlikte planlayabilirsiniz.',
    notes: [
      ['Lokmanın biçimi', 'Halka İzmir lokması mı, küçük yuvarlak saray lokması mı istediğinizi belirtin. Hayır veya mevlit olması bu tercihi kendiliğinden belirlemez.'],
      ['Yerinde döküm alanı', 'Adrese araçla erişimi, hazırlığa ayrılabilecek alanı ve servis noktasını tarif edin. Alanın uygunluğu görüşmede netleşsin.'],
      ['İkram miktarı', 'Kişi sayısıyla birlikte porsiyonu ve toplam ikram miktarını sorun. Aynı kişi sayısıyla verilen tekliflerin kapsamı farklı olabilir.'],
    ],
  },
  'saray-lokmasi': {
    label: 'YUVARLAK LOKMA',
    title: 'Yuvarlak lokma ikramının ayrıntıları',
    introduction: 'Saray lokmasını halka lokmadan ayıran biçimidir. Hayır veya mevlit programında yuvarlak lokma istediğinizi açıkça belirtmeniz, teklifin doğru ürün üzerinden hazırlanmasını sağlar.',
    notes: [
      ['Ürün tercihi', 'Teklif isterken saray lokması ya da yuvarlak lokma yazın. Halka lokma görseli üzerinden sipariş verdiyseniz ürün tercihini ayrıca teyit edin.'],
      ['Porsiyon ve sunum', 'Kişi başına ikram miktarını ve servis malzemelerinin kapsamını konuşun. Yuvarlak lokmanın adet sayısını halka lokmayla aynı varsaymayın.'],
      ['Programla uyum', 'Misafirlerin aynı anda mı, farklı saatlerde mi geleceğini belirtin. Hazırlık ve servis zamanını bu bilgiyle birlikte görüşün.'],
    ],
  },
  'hayir-lokmasi': {
    label: 'HAYIR İKRAMI',
    title: 'Lokma dağıtımından önce yer ve akışı düşünün',
    introduction: 'Davetli bir gruba ikram ile gelip geçenlere lokma dağıtımı farklı hazırlık ister. Hayır lokmasının yapılacağı yeri, tahmini katılımı ve dağıtıma başlama saatini birlikte konuşalım.',
    notes: [
      ['Dağıtım noktası', 'Adresin yanında ikramın yapılacağı noktayı da belirtin: bina önü, site içi veya başka bir organizasyon alanı. Kullanım koşullarını mekân yetkilisiyle önceden görüşün.'],
      ['Katılım tahmini', 'Davetli sayısı belli değilse tahmini miktarı paylaşın. İkram miktarını ve dağıtımın hangi kapsamda yapılacağını teklif aşamasında netleştirin.'],
      ['Erişim ve akış', 'Hazırlık noktasıyla dağıtım sırasının giriş çıkışları kapatmamasını planlayın. Yer veya hava koşulları değişirse alternatif düzeni önceden konuşun.'],
    ],
  },
  'mevlit-lokmasi': {
    label: 'MEVLİT SONRASI',
    title: 'İkram saatini programınıza göre planlayın',
    introduction: 'Mevlit lokmasında misafir sayısının yanında programın akışı da önemlidir. Hazırlığa geliş saati ile ikrama başlama saatini ayrı ayrı görüşmek son dakika belirsizliğini azaltır.',
    notes: [
      ['Tahmini bitiş saati', 'Programın beklenen bitişini ve saatin kesin olup olmadığını belirtin. Değişiklik olursa kiminle iletişim kurulacağını önceden netleştirin.'],
      ['İkramın yapılacağı yer', 'Mevlidin yapıldığı alanla lokmanın hazırlanacağı yer farklı olabilir. Adresi, servis noktasını ve araç erişimini birlikte tarif edin.'],
      ['Misafirlerin gelişi', 'Misafirler toplu çıkacaksa bunu; ikram farklı saatlerde sürecekse tahmini akışı söyleyin. Lokma türünü ve servis kapsamını aynı görüşmede teyit edin.'],
    ],
  },
};
