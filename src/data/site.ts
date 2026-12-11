export function whatsappForService(serviceName?: string, guestCount?: 500 | 1000) {
  const subject = serviceName ? `${serviceName} için` : 'lokma hizmeti için';
  const message = `Merhaba Hanifi Usta, ${subject} bilgi ve teklif almak istiyorum.\nTarih:\nKonum (il/ilçe):\nYaklaşık kişi sayısı:${guestCount ? ' ' + guestCount : ''}\nİkrama başlama saati:`;
  return `https://wa.me/905306902501?text=${encodeURIComponent(message)}`;
}
export const whatsapp=whatsappForService();
export const services = [
  {
    "slug": "izmir-lokmasi",
    "name": "İzmir lokması",
    "tag": "Şerbetli halka lokma",
    "body": "Ortası açık halka biçimiyle İzmir lokması. Hanifi Usta, hayır, mevlit ve özel günler için İstanbul ve çevre illerde yerinde lokma dökümü yapar."
  },
  {
    "slug": "saray-lokmasi",
    "name": "Saray lokması",
    "tag": "Küçük, yuvarlak, şerbetli",
    "body": "Saray lokması, halka yerine küçük ve yuvarlak lokma tercih edenler için. Hayır dağıtımında, mevlit sonrasında veya davet sofranızda ikram edebilirsiniz."
  },
  {
    "slug": "hayir-lokmasi",
    "name": "Hayır lokması",
    "tag": "Bir yakınınızın hayrına",
    "body": "Bir yakınınızı anmak veya hayır için lokma dağıtmak istediğinizde, İstanbul ve çevre illerde yerinde döküm yapıyoruz. Halka İzmir lokması ya da yuvarlak saray lokmasını seçebilirsiniz."
  },
  {
    "slug": "mevlit-lokmasi",
    "name": "Mevlit lokması",
    "tag": "Programın ardından lokma ikramı",
    "body": "Mevlit sonrasında misafirlerinize halka İzmir lokması veya yuvarlak saray lokması ikram edebilirsiniz. Yerinde dökümün hazırlık ve servis saatini programın akışına göre belirliyoruz."
  }
];

export const serviceDetails = {
  "izmir-lokmasi": {
    "title": "İstanbul’da İzmir Lokması · Yerinde Halka Lokma Dökümü",
    "heading": "İstanbul’da İzmir lokması dökümü",
    "description": "Hayır, mevlit ve davetler için İstanbul’da yerinde halka lokma dökümü. İzmir lokmasının biçimini, ikram seçeneklerini ve sipariş ayrıntılarını inceleyin.",
    "orderTitle": "Halka lokmayı tanıyın",
    "orderText": "İzmir lokması, ortası açık halka biçimindeki şerbetli lokmadır. Saray lokmasının küçük, yuvarlak biçiminden bu yönüyle ayrılır. Hayır veya mevlit, lokmanın çeşidini belirlemez; her iki programda da halka lokma seçilebilir. Hanifi Usta, İstanbul ve çevre illerdeki organizasyonlar için yerinde İzmir lokması dökümü sunar.",
    "questions": [
      [
        "İzmir lokması ile saray lokmasının farkı nedir?",
        "İzmir lokması ortası açık halkadır; saray lokması küçük ve yuvarlaktır. İki çeşidin porsiyonundaki adet sayısını aynı kabul etmeyin. Teklifte lokmanın çeşidiyle birlikte porsiyonun nasıl hesaplandığını da belirtmek gerekir."
      ],
      [
        "500 kişilik İzmir lokması siparişi, 500 adet lokma mı demektir?",
        "Kişi sayısı, lokma adedi ve servis edilecek porsiyon sayısı ayrı bilgilerdir. 500 kişilik teklif isterken kişi başına düşünülen ikramı ve toplam miktarı da sorun. Böylece siparişin hangi miktar üzerinden fiyatlandırıldığını görebilirsiniz."
      ],
      [
        "Halka lokma için nasıl teklif alabilirim?",
        "Organizasyon tarihini, ilçe ve konumu, yaklaşık kişi sayısını ve ikrama başlama saatini WhatsApp’tan yazabilirsiniz. Mesajınızda halka İzmir lokması istediğinizi belirtin; fiyat ve müsaitliği bu bilgiler üzerinden değerlendirelim."
      ]
    ]
  },
  "saray-lokmasi": {
    "title": "İstanbul Saray Lokması · Yuvarlak Lokma Siparişi",
    "heading": "Küçük, yuvarlak saray lokması",
    "description": "İstanbul’da hayır ve mevlit ikramı için küçük, yuvarlak saray lokması. Ürün farkını, porsiyon hesabını ve yerinde döküm için sipariş ayrıntılarını inceleyin.",
    "orderTitle": "Saray lokması hangi lokmadır?",
    "orderText": "Bu sayfada anlatılan saray lokması, küçük ve yuvarlak hazırlanan şerbetli lokmadır. Halka İzmir lokmasından farklı bir görünüme sahiptir. Siparişte kullanılan ürün adıyla fotoğraftaki biçimin örtüşmesi, özellikle ilk kez lokma döktürenler için önemlidir. Yuvarlak lokma istiyorsanız bu tercihi siparişe ekleyin.",
    "questions": [
      [
        "Saray lokması halka biçiminde mi hazırlanır?",
        "Hayır. Saray lokması küçük ve yuvarlaktır. Ortası açık halka biçimi için İzmir lokmasını seçebilirsiniz. Ürün fotoğrafları iki biçimi karşılaştırmanıza yardımcı olur."
      ],
      [
        "Yuvarlak lokmada porsiyon nasıl hesaplanır?",
        "Teklifin kişi, tabak veya toplam adet üzerinden hazırlanıp hazırlanmadığına bakın. Yuvarlak lokmanın bir porsiyonundaki miktarı, halka lokmanın adet sayısıyla eşitlemeyin; servis edilecek miktar siparişte açıkça yer almalı."
      ],
      [
        "Hayır veya mevlit için saray lokması döktürebilir miyim?",
        "Evet. Hayır ve mevlit ikramlarında yuvarlak saray lokması tercih edebilirsiniz. İstanbul ve çevre illerde yerinde döküm için organizasyonun tarihini ve konumunu yazarak müsaitlik sorabilirsiniz."
      ]
    ]
  },
  "hayir-lokmasi": {
    "title": "İstanbul Hayır Lokması · Yerinde Lokma Dökümü",
    "heading": "İstanbul’da hayır lokması dağıtımı",
    "description": "Bir yakınınızın hayrına İstanbul’da lokma döktürmek için Hanifi Usta. Halka veya yuvarlak lokma, dağıtım yeri ve ikram miktarı hakkında bilgi alın.",
    "orderTitle": "Lokma hayrında önce dağıtım biçimini belirleyin",
    "orderText": "Bir mevlidin ardından belirli bir misafir grubuna ikram etmekle, sokaktan geçenlere lokma dağıtmak aynı planı gerektirmez. İlkinde katılımı davetli sayısıyla tahmin edebilirsiniz; ikincisinde dağıtım noktası ve saati de miktarı etkiler. İstanbul’da hayır lokması döktürürken önce kime, nerede ve hangi saat aralığında ikram edeceğinizi belirleyin.",
    "questions": [
      [
        "Hayır lokması halka mı, yuvarlak mı olur?",
        "İki biçim de seçilebilir. Halka İzmir lokması ve yuvarlak saray lokması, ürünün çeşidini anlatır. Hayır lokması ise ikramın hangi amaçla yapıldığını belirtir."
      ],
      [
        "Davetli sayısı belli değilse nasıl miktar belirlenir?",
        "Dağıtımın açık bir noktada mı yoksa belirli bir topluluğa mı yapılacağını ve düşündüğünüz ikram süresini belirtin. Tahmini katılım ile hazırlanacak porsiyon sayısını ayrı konuşmak, belirsiz bir kişi sayısı üzerinden sipariş vermekten daha açıklayıcıdır."
      ],
      [
        "Hayır lokması fiyatını hangi bilgilerle sorabilirim?",
        "Tarih, ilçe ve dağıtım noktası, yaklaşık miktar ve lokma çeşidi yeterli bir başlangıçtır. Son teklifte ulaşım, yerinde döküm, servis süresi ve servis malzemelerinin kapsamı da yer almalı."
      ],
      [
        "Lokma hayrı duyurusuna ne yazabilirim?",
        "Kısa bir anma yazısında kişinin adı ve ikramın kimin hayrına yapıldığı belirtilebilir. Davet mesajına ayrıca tarih, saat ve dağıtım noktası eklenir. Farklı durumlar için lokma yazısı örneklerini aşağıdaki bağlantıda bulabilirsiniz."
      ]
    ]
  },
  "mevlit-lokmasi": {
    "title": "İstanbul Mevlit Lokması · Program Sonrası İkram",
    "heading": "Mevlit sonrasında lokma ikramı",
    "description": "İstanbul ve çevre illerde mevlit sonrası yerinde lokma dökümü. Misafir sayısı, programın bitişi ve servis noktasına göre ikramınızı planlayın.",
    "orderTitle": "İkram saati, mevlidin akışına uymalı",
    "orderText": "Mevlitte lokma ikramının başlangıcını, programın tahmini bitişi belirler. Misafirlerin aynı anda çıkmasıyla farklı saatlerde gelmesi, servis düzenini değiştirir. Sipariş konuşulurken hazırlığa geliş saati, ilk ikram ve servisin bitişi ayrı ayrı ele alınmalı; program henüz kesinleşmediyse tahmini saat bilgisiyle başlanabilir.",
    "questions": [
      [
        "Mevlit için hangi lokmayı seçebilirim?",
        "Halka İzmir lokması veya küçük, yuvarlak saray lokmasını seçebilirsiniz. Mevlit olması tek bir lokma çeşidi gerektirmez; tercih ettiğiniz biçimi siparişte belirtin."
      ],
      [
        "Programın bitiş saati değişirse ne olur?",
        "Saatin henüz kesinleşmediğini ilk görüşmede söyleyin. Servis saatindeki değişikliğin ne zamana kadar bildirilebileceğini ve gün içindeki iletişim kişisini sipariş öncesinde belirleyin."
      ],
      [
        "Mevlit başka yerde, ikram başka yerde yapılabilir mi?",
        "Programın yapıldığı yerle lokmanın hazırlanacağı veya servis edileceği nokta farklıysa iki konumu da iletin. Araç erişimi ve hazırlık düzeni, ikramın yapılacağı alan üzerinden değerlendirilir."
      ]
    ]
  }
};

// Hazırlık notları; paket kapsamı veya kapasite vaadi değildir.
export const servicePreparation = {
  "izmir-lokmasi": {
    "label": "HALKA LOKMA İKRAMI",
    "title": "Siparişte biçim, porsiyon ve yer",
    "introduction": "Halka lokma tercihi belli olduktan sonra miktarı ve yerinde hazırlığın yapılacağı noktayı belirleyebilirsiniz. Üç ayrıntı, teklifin doğru ürün ve miktar için hazırlanmasını sağlar.",
    "notes": [
      [
        "Ürünün adı",
        "Halka biçimini istiyorsanız siparişe İzmir lokması yazın. Hayır lokması veya mevlit lokması demek, tek başına ürünün biçimini anlatmaz."
      ],
      [
        "Porsiyonun karşılığı",
        "Davetli sayısının yanında toplam tabak veya porsiyon sayısını da belirtin. Aynı kişi sayısı, farklı porsiyon hesaplarıyla farklı miktarlara karşılık gelebilir."
      ],
      [
        "Hazırlık ve servis noktası",
        "Lokmanın hazırlanacağı yerle misafirlere sunulacağı nokta arasındaki mesafeyi tarif edin. Araç erişimi ve ayrılabilecek alan, yerinde döküm düzeninin değerlendirilmesini sağlar."
      ]
    ]
  },
  "saray-lokmasi": {
    "label": "YUVARLAK LOKMA İKRAMI",
    "title": "Görseldeki üründen servis miktarına",
    "introduction": "Lokma çeşidini adının yanında biçimiyle de tanımlamak, ürün karışıklığını önler. Ardından porsiyonun ve sunumun nasıl olacağını belirleyebilirsiniz.",
    "notes": [
      [
        "Yuvarlak biçim",
        "Saray lokmasını küçük, yuvarlak lokma olarak tarif edin. Örnek aldığınız bir fotoğraf varsa ürün tercihinizi o görselle birlikte iletebilirsiniz."
      ],
      [
        "Adet ve porsiyon",
        "Kaç kişiye ikram edileceğinin yanında, bir porsiyonda ne kadar lokma bulunacağını da sorun. Böylece fiyatın toplam kaç porsiyona karşılık geldiğini görebilirsiniz."
      ],
      [
        "İkramın düzeni",
        "Misafirlerin bir arada bulunduğu bir davetle zamana yayılan açık dağıtımın servis düzeni farklıdır. Teklif isterken ikramın nasıl yapılacağını anlatın."
      ]
    ]
  },
  "hayir-lokmasi": {
    "label": "DAĞITIM PLANI",
    "title": "Dağıtım noktası, katılım ve zaman",
    "introduction": "Hayır lokmasında miktarı tek başına bir sayı olarak düşünmeyin. Kime ikram edeceğiniz, nerede duracağınız ve servisin ne kadar süreceği birbiriyle bağlantılıdır.",
    "notes": [
      [
        "Davetli grup mu, açık dağıtım mı?",
        "Mevlit çıkışı misafirlere ikramda davetli sayısı yol gösterir. Gelip geçenlere dağıtımda ise yer ve saat bilgisiyle birlikte tahmini porsiyon sayısını ele almak gerekir."
      ],
      [
        "Adresin içindeki nokta",
        "Bina önü, site içi veya başka bir etkinlik alanı için yalnızca sokak adresini vermeyin. Hazırlık ve ikramın tam olarak nerede yapılacağını, alanın kullanım koşullarını da belirtin."
      ],
      [
        "Servisin başlangıcı ve süresi",
        "İlk ikramın başlayacağı saatle dağıtımın ne kadar sürmesini istediğinizi ayrı yazın. Namaz veya başka bir program çıkışına denk gelecekse bu bilgiyi de ekleyin."
      ]
    ]
  },
  "mevlit-lokmasi": {
    "label": "PROGRAM VE SERVİS",
    "title": "Misafir çıkışına göre hazırlık",
    "introduction": "Mevlit siparişinde herkesin aynı programdan söz ettiğinden emin olun: adres, tahmini bitiş, ikram noktası ve gün içindeki iletişim kişisi tek bir planda buluşmalı.",
    "notes": [
      [
        "Programın bitişi",
        "Hazırlığa geliş ile ikrama başlama aynı saat değildir. Mevlidin tahmini bitişini belirtin; lokma hazırlığı ve servis için ayrı saatler belirleyin."
      ],
      [
        "Misafirlerin hareketi",
        "Misafirlerin birlikte mi çıkacağını, yoksa ikramın farklı saatlerde mi süreceğini anlatın. Servis noktasını kapı ve geçişlerle birlikte değerlendirin."
      ],
      [
        "Gün içindeki iletişim",
        "Saat değişikliği veya yer tarifi için ulaşılacak kişiyi belirleyin. Organizasyonu uzaktan planlıyorsanız alanda bulunacak kişinin bilgileri de sipariş görüşmesinde yer alsın."
      ]
    ]
  }
};
