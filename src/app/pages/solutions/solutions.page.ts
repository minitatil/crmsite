import { ChangeDetectionStrategy, Component, OnInit, Optional } from '@angular/core';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { NAV_ITEMS, PRODUCT_NAME } from '../../constants/navigation';
import { SeoService } from '../../services/seo.service';

export type Solution = {
  id: string;
  icon: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  useCases: string[];
  color: 'blue' | 'purple' | 'green' | 'orange' | 'pink' | 'cyan';
};

export type Industry = {
  name: string;
  icon: string;
  description: string;
};


@Component({
  selector: 'app-solutions',
  imports: [SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './solutions.page.html',
  styleUrl: './solutions.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class SolutionsPage implements OnInit {
  readonly productName = PRODUCT_NAME;
  readonly nav = NAV_ITEMS;

  constructor(@Optional() private seo: SeoService | null) {}

  ngOnInit(): void {
    this.seo?.setSeoData({
      title: 'Çözümler',
      description: 'Satış, destek, pazarlama ve proje yönetimi için Satix360 CRM çözümleri. Her sektöre uygun modüler yapı ve özelleştirilebilir özellikler.',
      keywords: 'CRM çözümleri, satış yönetimi, müşteri destek, pazarlama otomasyonu, proje yönetimi',
      url: '/cozumler',
      type: 'website'
    });
  }

  readonly solutions: Solution[] = [
    {
      id: 'sales',
      icon: 'chart-up',
      title: 'Satış Yönetimi',
      subtitle: 'Pipeline ve fırsat takibi',
      description: 'Satış süreçlerinizi görselleştirin, fırsatları takip edin ve dönüşüm oranlarınızı artırın. Kanban board ile sürükle-bırak kolaylığında yönetim.',
      color: 'blue',
      features: [
        'Görsel satış hunisi (pipeline)',
        'Otomatik görev ataması',
        'Teklif ve sözleşme yönetimi',
        'Tahmin ve hedef takibi',
        'E-posta entegrasyonu',
        'Mobil erişim'
      ],
      useCases: [
        'B2B satış ekipleri',
        'Acenteler ve distribütörler',
        'Danışmanlık firmaları',
        'SaaS şirketleri'
      ]
    },
    {
      id: 'support',
      icon: 'headset',
      title: 'Müşteri Destek',
      subtitle: 'Ticket ve talep yönetimi',
      description: 'Tüm müşteri taleplerini tek yerden yönetin. E-posta, form ve canlı sohbet kanallarını birleştirin. SLA kuralları ile hızlı yanıt garantisi.',
      color: 'purple',
      features: [
        'Çoklu kanal desteği',
        'SLA & önceliklendirme',
        'Otomatik ticket yönlendirme',
        'Hazır yanıt şablonları',
        'Müşteri memnuniyet anketi',
        'Bilgi bankası entegrasyonu'
      ],
      useCases: [
        'E-ticaret siteleri',
        'Yazılım şirketleri',
        'Telekomünikasyon',
        'Bankacılık ve finans'
      ]
    },
    {
      id: 'marketing',
      icon: 'megaphone',
      title: 'Pazarlama Otomasyonu',
      subtitle: 'Kampanya ve lead yönetimi',
      description: 'Pazarlama kampanyalarınızı otomatikleştirin, lead skorlaması yapın ve satış ekibine nitelikli müşteri adayları aktarın.',
      color: 'green',
      features: [
        'E-posta kampanya oluşturucu',
        'Lead skorlama sistemi',
        'Form builder & landing page',
        'A/B test desteği',
        'Segmentasyon ve hedefleme',
        'ROI raporlaması'
      ],
      useCases: [
        'Dijital ajanslar',
        'E-ticaret markaları',
        'Etkinlik organizasyonları',
        'Eğitim kurumları'
      ]
    },
    {
      id: 'analytics',
      icon: 'chart-bar',
      title: 'Analitik & Raporlama',
      subtitle: 'Veri odaklı kararlar',
      description: 'Gerçek zamanlı dashboardlar ile satış, destek ve pazarlama performansınızı izleyin. Özel raporlar oluşturun, içe aktarın.',
      color: 'orange',
      features: [
        'Gerçek zamanlı dashboard',
        'Özelleştirilebilir raporlar',
        'Tahmin ve trend analizi',
        'Ekip performans metrikleri',
        'Excel/PDF dışa aktarım',
        'API ile veri entegrasyonu'
      ],
      useCases: [
        'C-level yöneticiler',
        'Satış müdürleri',
        'Veri analistleri',
        'İş geliştirme ekipleri'
      ]
    },
    {
      id: 'workflow',
      icon: 'workflow',
      title: 'Workflow Otomasyonu',
      subtitle: 'Süreç otomasyonu',
      description: 'Tekrarlayan görevleri otomatikleştirin. Tetikleyici-aksiyon kuralları ile süreçlerinizi hızlandırın, insan hatasını minimize edin.',
      color: 'pink',
      features: [
        'Görsel workflow editörü',
        'Şart ve tetikleyici sistemi',
        'Webhook entegrasyonları',
        'Zamanlanmış aksiyonlar',
        'Onay süreçleri',
        'Log ve hata takibi'
      ],
      useCases: [
        'Operasyon ekipleri',
        'İK departmanları',
        'Finans ve muhasebe',
        'Lojistik şirketleri'
      ]
    },
    {
      id: 'mobile',
      icon: 'mobile',
      title: 'Mobil CRM',
      subtitle: 'Her yerden erişim',
      description: 'iOS ve Android uygulamalarımız ile sahada, yolda veya evden tüm CRM işlemlerinizi gerçekleştirin. Offline çalışma modu ile kesintisiz deneyim.',
      color: 'cyan',
      features: [
        'Native iOS & Android uygulaması',
        'Offline mod desteği',
        'Konum bazlı check-in',
        'Sesli not kaydetme',
        'Hızlı görev ekleme',
        'Push bildirim'
      ],
      useCases: [
        'Saha satış ekipleri',
        'Servis teknisyenleri',
        'Emlak danışmanları',
        'Sigorta acenteleri'
      ]
    }
  ];

  readonly industries: Industry[] = [
    {
      name: 'E-ticaret',
      icon: 'cart',
      description: 'Müşteri deneyimini geliştirin, sepet terk oranını düşürün'
    },
    {
      name: 'Finans & Bankacılık',
      icon: 'bank',
      description: 'Müşteri portföyünü yönetin, risk analizi yapın'
    },
    {
      name: 'Sağlık',
      icon: 'health',
      description: 'Hasta randevuları, tedavi süreçleri ve faturalama'
    },
    {
      name: 'Eğitim',
      icon: 'education',
      description: 'Öğrenci takibi, kurs yönetimi, ödeme planları'
    },
    {
      name: 'Emlak',
      icon: 'building',
      description: 'Portföy yönetimi, müşteri eşleştirme, tur planlaması'
    },
    {
      name: 'Turizm',
      icon: 'travel',
      description: 'Rezervasyon, müşteri deneyimi, sadakat programları'
    },
    {
      name: 'Üretim',
      icon: 'factory',
      description: 'Tedarikçi yönetimi, sipariş takibi, kalite kontrol'
    },
    {
      name: 'Danışmanlık',
      icon: 'consulting',
      description: 'Proje yönetimi, timesheet, müşteri raporlaması'
    }
  ];

  getColorClass(color: string): string {
    return `solution-card--${color}`;
  }
}
