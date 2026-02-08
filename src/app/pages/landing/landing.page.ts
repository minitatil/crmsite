import { ChangeDetectionStrategy, Component, OnInit, Optional } from '@angular/core';

import { SiteHeaderComponent } from '../../components/site-header/site-header.component';
import { HeroSliderComponent } from '../../components/hero-slider/hero-slider.component';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { NAV_ITEMS, PRODUCT_NAME } from '../../constants/navigation';
import { SeoService } from '../../services/seo.service';

type Feature = { title: string; desc: string };


@Component({
  selector: 'app-landing-page',
  imports: [SiteHeaderComponent, HeroSliderComponent, SiteFooterComponent],
  templateUrl: './landing.page.html',
  styleUrl: './landing.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class LandingPage implements OnInit {
  readonly productName = PRODUCT_NAME;
  readonly nav = NAV_ITEMS;

  constructor(@Optional() private seo: SeoService | null) {}

  ngOnInit(): void {
    this.seo?.setSeoData({
      title: 'Ana Sayfa',
      description: 'Satış, destek ve süreçlerinizi tek panelden yönetin. Kurumsal ekipler için modern CRM: pipeline, ticket, otomasyon ve raporlama.',
      keywords: 'CRM, satış yönetimi, müşteri ilişkileri, pipeline, otomasyon, raporlama, ticket, destek sistemi',
      url: '/',
      type: 'website'
    });
    this.seo?.setOrganizationSchema();
  }

  readonly stats = [
    { value: '500+', label: 'Mutlu Müşteri' },
    { value: '%96', label: 'Memnuniyet' },
    { value: '24/7', label: 'Destek' },
    { value: '5 Yıl', label: 'Tecrübe' }
  ];

  readonly testimonials = [
    {
      quote: 'MyCRM ile satış süreçlerimizi tamamen dijitalleştirdik. Ekip verimliliğimiz 3 katına çıktı.',
      author: 'Ahmet Yılmaz',
      position: 'Satış Direktörü',
      company: 'TechCorp A.Ş.'
    },
    {
      quote: 'Müşteri destek taleplerini tek panelden yönetmek işimizi çok kolaylaştırdı. Harika bir sistem.',
      author: 'Zeynep Demir',
      position: 'Müşteri Hizmetleri Müdürü',
      company: 'DigitalPlus'
    },
    {
      quote: 'Raporlama ve analitik özellikleri sayesinde stratejik kararlarımızı veriye dayalı alıyoruz.',
      author: 'Mehmet Kara',
      position: 'Genel Müdür',
      company: 'Innovation Ltd.'
    }
  ];

  readonly trustedCompanies = [
    'TechCorp', 'DigitalPlus', 'Innovation', 'SmartBiz', 'FutureSoft', 'CloudWorks'
  ];

  readonly featureList: Feature[] = [
    {
      title: 'Satış Pipeline + Otomasyon',
      desc: 'Fırsatları kanban akışında yönetin; görev, uyarı ve otomasyon kurallarını dakikalar içinde kurun.'
    },
    {
      title: 'Omnichannel Destek',
      desc: 'E‑posta, form ve canlı sohbeti tek gelen kutusunda birleştirin. SLA ve etiketlerle düzenleyin.'
    },
    {
      title: 'Kurumsal Raporlama',
      desc: 'Hedef, dönüşüm, kaynak ve ekip performansını gerçek zamanlı panolardan izleyin.'
    },
    {
      title: 'Rol Bazlı Yetkilendirme',
      desc: 'Takım ve departman bazında erişim kontrolü ile güvenliği sıkı tutun.'
    },
    {
      title: 'Özelleştirilebilir Alanlar',
      desc: 'Formlar, alanlar, süreç adımları ve şablonları şirketinize göre uyarlayın.'
    },
    {
      title: 'Hızlı Kurulum, Kolay Taşıma',
      desc: 'CSV içe aktarma ve entegrasyonlarla verilerinizi kısa sürede sisteme alın.'
    }
  ];
}
