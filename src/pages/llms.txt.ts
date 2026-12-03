import {siteOrigin, contentRoutes} from '../data/routes.mjs';
import {services} from '../data/site';

export function GET() {
  const entries = contentRoutes.filter(route => route.indexable && route.path !== '/iletisim/').map(route => {
    const service = services.find(item => route.path === `/${item.slug}/`);
    return `- [${route.label}](${siteOrigin}${route.path})${service ? ': ' + service.body : ''}`;
  });
  const text = `# İzmir Lokmacısı Hanifi Usta

> İstanbul ve çevre illerde yerinde halka İzmir lokması ve yuvarlak saray lokması dökümü için bilgi ve teklif.

İzmir lokması ürünün adıdır; hizmet yeri İstanbul ve çevre illerdir. Hayır ve mevlit ikramlarında tarih, konum, kişi sayısı ve servis koşulları görüşmede netleşir. Sitede sabit paket fiyatı veya çevrimiçi rezervasyon yoktur. Ürün görselleri temsildir.

## Hizmetler ve sipariş bilgileri

${entries.join('\n')}

## İletişim ve gizlilik

- [İletişim](${siteOrigin}/iletisim/): Telefon ve WhatsApp 0530 690 25 01; e-posta izmirlokmasii@gmail.com.
- [Gizlilik ve görsel bilgileri](${siteOrigin}/gizlilik/)

Bu dosya bir içerik rehberidir; erişim ve kullanım tercihleri için robots.txt geçerlidir.
`;
  return new Response(text, {headers: {'Content-Type': 'text/plain; charset=utf-8'}});
}
