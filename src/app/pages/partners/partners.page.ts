import { ChangeDetectionStrategy, Component, OnInit, Optional } from '@angular/core';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { NAV_ITEMS, PRODUCT_NAME } from '../../constants/navigation';
import { SeoService } from '../../services/seo.service';

type Partner = {
  id: number;
  name: string;
  logo: string;
  industry: string;
  testimonial: string;
  representative: string;
  position: string;
  results?: {
    metric: string;
    value: string;
  }[];
};


@Component({
  selector: 'app-partners-page',
  imports: [SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './partners.page.html',
  styleUrl: './partners.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class PartnersPage implements OnInit {
  readonly productName = PRODUCT_NAME;
  readonly nav = NAV_ITEMS;

  constructor(@Optional() private seo: SeoService | null) {}

  ngOnInit(): void {
    this.seo?.setSeoData({
      title: 'Referanslar ve İş Ortakları',
      description: 'Satix360 CRM kullanan kurumsal firmalar ve iş ortaklarımız. Müşteri yorumları, başarı hikayeleri ve referanslar.',
      keywords: 'CRM referans, müşteri yorumları, başarı hikayeleri, iş ortakları, kurumsal müşteriler',
      url: '/referanslar',
      type: 'website'
    });
  }

  readonly partners: Partner[] = [
    {
      id: 1,
      name: 'TechCorp A.Ş.',
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=400&auto=format&fit=crop',
      industry: 'Teknoloji',
      testimonial: 'MyCRM sayesinde satış süreçlerimizi %45 hızlandırdık. Müşteri takibi artık çok daha kolay ve ekibimiz daha organize çalışıyor.',
      representative: 'Ahmet Yılmaz',
      position: 'Satış Direktörü',
      results: [
        { metric: 'Satış Artışı', value: '%45' },
        { metric: 'Müşteri Memnuniyeti', value: '%92' },
        { metric: 'Zaman Tasarrufu', value: '15 saat/hafta' }
      ]
    },
    {
      id: 2,
      name: 'Global Ticaret Ltd.',
      logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=400&auto=format&fit=crop',
      industry: 'E-Ticaret',
      testimonial: 'E-ticaret operasyonlarımızı tek platformdan yönetebilmek inanılmaz bir kolaylık. Destek ekibimiz artık çok daha hızlı yanıt verebiliyor.',
      representative: 'Ayşe Demir',
      position: 'İşletme Müdürü',
      results: [
        { metric: 'Yanıt Süresi', value: '-60%' },
        { metric: 'Çözüm Oranı', value: '%88' },
        { metric: 'Müşteri Sadakati', value: '%35 artış' }
      ]
    },
    {
      id: 3,
      name: 'Medikal Plus',
      logo: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&auto=format&fit=crop',
      industry: 'Sağlık',
      testimonial: 'Hasta takibi ve randevu yönetimimiz çok daha profesyonel bir yapıya kavuştu. Hastalarımıza daha kaliteli hizmet sunuyoruz.',
      representative: 'Dr. Mehmet Kaya',
      position: 'Baş Hekim',
      results: [
        { metric: 'Hasta Memnuniyeti', value: '%96' },
        { metric: 'Randevu Verimliliği', value: '%40 artış' },
        { metric: 'Operasyonel Verimlilik', value: '%50' }
      ]
    },
    {
      id: 4,
      name: 'Finans Danışmanlık',
      logo: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&auto=format&fit=crop',
      industry: 'Finans',
      testimonial: 'Müşteri portföyümüzü çok daha etkin yönetiyoruz. Raporlama ve analiz araçları sayesinde stratejik kararlarımızı veriye dayalı alıyoruz.',
      representative: 'Zeynep Arslan',
      position: 'Genel Müdür',
      results: [
        { metric: 'Portföy Büyümesi', value: '%65' },
        { metric: 'Müşteri Kazanımı', value: '2.5x' },
        { metric: 'Operasyonel Maliyet', value: '-30%' }
      ]
    },
    {
      id: 5,
      name: 'Yapı Mühendislik',
      logo: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&auto=format&fit=crop',
      industry: 'İnşaat',
      testimonial: 'Proje takibi, müşteri ilişkileri ve ekip koordinasyonunda devrim yarattı. Tüm projelerimizi zamanında ve bütçe dahilinde teslim ediyoruz.',
      representative: 'Murat Özkan',
      position: 'Proje Müdürü',
      results: [
        { metric: 'Proje Başarı Oranı', value: '%95' },
        { metric: 'Müşteri Tekrar İş', value: '%70' },
        { metric: 'Ekip Verimliliği', value: '%55 artış' }
      ]
    },
    {
      id: 6,
      name: 'EduTech Academy',
      logo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&auto=format&fit=crop',
      industry: 'Eğitim',
      testimonial: 'Öğrenci kayıtları, kurs yönetimi ve iletişim süreçlerimiz tamamen dijitalleşti. Velilerle iletişimimiz çok güçlendi.',
      representative: 'Elif Türker',
      position: 'Kurucu & CEO',
      results: [
        { metric: 'Öğrenci Memnuniyeti', value: '%94' },
        { metric: 'Kayıt Artışı', value: '%80' },
        { metric: 'İletişim Etkinliği', value: '3x' }
      ]
    },
    {
      id: 7,
      name: 'RetailMax Mağazacılık',
      logo: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&auto=format&fit=crop',
      industry: 'Perakende',
      testimonial: 'Müşteri sadakat programımız ve kampanya yönetimimiz MyCRM ile çok daha etkili hale geldi. Satışlarımız rekor kırıyor.',
      representative: 'Can Yıldırım',
      position: 'Pazarlama Müdürü',
      results: [
        { metric: 'Satış Artışı', value: '%58' },
        { metric: 'Kampanya ROI', value: '4.2x' },
        { metric: 'Müşteri Tekrar Alım', value: '%45 artış' }
      ]
    },
    {
      id: 8,
      name: 'LogisTrans',
      logo: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&auto=format&fit=crop',
      industry: 'Lojistik',
      testimonial: 'Müşteri talepleri ve sevkiyat takibimiz artık gerçek zamanlı. Operasyonel hataları minimuma indirdik ve müşteri memnuniyeti zirve yaptı.',
      representative: 'Hakan Şahin',
      position: 'Operasyon Direktörü',
      results: [
        { metric: 'Teslimat Doğruluğu', value: '%98' },
        { metric: 'Müşteri Şikayeti', value: '-75%' },
        { metric: 'Operasyonel Verim', value: '%42 artış' }
      ]
    }
  ];

  readonly stats = [
    { value: '500+', label: 'Mutlu Müşteri' },
    { value: '%96', label: 'Memnuniyet Oranı' },
    { value: '%65', label: 'Ortalama Verimlilik Artışı' },
    { value: '4.8/5', label: 'Ortalama Puan' }
  ];

  readonly industries = [
    'Teknoloji', 'E-Ticaret', 'Sağlık', 'Finans',
    'İnşaat', 'Eğitim', 'Perakende', 'Lojistik'
  ];
}
