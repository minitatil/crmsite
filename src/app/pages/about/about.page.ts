import { ChangeDetectionStrategy, Component, OnInit, Optional } from '@angular/core';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { NAV_ITEMS, PRODUCT_NAME } from '../../constants/navigation';
import { SeoService } from '../../services/seo.service';

export type TeamMember = {
  name: string;
  role: string;
  image: string;
  bio: string;
};

export type Value = {
  icon: string;
  title: string;
  description: string;
};

export type Milestone = {
  year: string;
  title: string;
  description: string;
};


@Component({
  selector: 'app-about',
  imports: [SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './about.page.html',
  styleUrl: './about.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class AboutPage implements OnInit {
  readonly productName = 'MyCRM';
  readonly nav = NAV_ITEMS;

  constructor(@Optional() private seo: SeoService | null) {}

  ngOnInit(): void {
    this.seo?.setSeoData({
      title: 'Hakkımızda',
      description: 'Satix360 ekibi, inovasyon ve müşteri odaklılıkla kurumsal CRM çözümleri geliştiriyor. 50+ ülkede 10.000+ kullanıcı.',
      keywords: 'hakkımızda, CRM şirketi, ekip, vizyon, misyon, değerler',
      url: '/hakkimizda',
      type: 'website'
    });
  }

  readonly stats = [
    { value: '10K+', label: 'Aktif Kullanıcı' },
    { value: '50+', label: 'Ülke' },
    { value: '99.9%', label: 'Uptime' },
    { value: '24/7', label: 'Destek' }
  ];

  readonly values: Value[] = [
    {
      icon: 'innovation',
      title: 'İnovasyon',
      description: 'Sürekli gelişim ve teknolojik yeniliklerle müşterilerimize en iyi deneyimi sunuyoruz.'
    },
    {
      icon: 'trust',
      title: 'Güvenilirlik',
      description: 'Verilerinizin güvenliği ve gizliliği en yüksek önceliğimizdir. ISO 27001 sertifikalıyız.'
    },
    {
      icon: 'customer',
      title: 'Müşteri Odaklılık',
      description: 'Başarınız bizim başarımızdır. Her adımda yanınızdayız ve ihtiyaçlarınızı dinliyoruz.'
    },
    {
      icon: 'transparency',
      title: 'Şeffaflık',
      description: 'Açık iletişim ve dürüstlük ilkesiyle çalışıyoruz. Gizli maliyet yok, net fiyatlandırma.'
    }
  ];

  readonly milestones: Milestone[] = [
    {
      year: '2018',
      title: 'Kuruluş',
      description: 'İstanbul\'da küçük bir ekiple yola çıktık. İlk 100 müşterimize ulaştık.'
    },
    {
      year: '2020',
      title: 'Büyüme',
      description: 'Türkiye genelinde 1000+ işletmeye hizmet vermeye başladık. Yeni ofisimizi açtık.'
    },
    {
      year: '2022',
      title: 'Uluslararası Açılım',
      description: '10 farklı ülkede müşteri kazandık. Çoklu dil desteği ve yerel entegrasyonlar ekledik.'
    },
    {
      year: '2024',
      title: 'Teknoloji Lideri',
      description: 'AI destekli özellikler ve gelişmiş otomasyon araçlarıyla sektörde öne çıktık.'
    },
    {
      year: '2026',
      title: 'Günümüz',
      description: '50+ ülkede 10.000+ aktif kullanıcı. Kurumsal CRM pazarında lider konumdayız.'
    }
  ];

  readonly team: TeamMember[] = [
    {
      name: 'Ahmet Yılmaz',
      role: 'CEO & Kurucu',
      image: 'https://i.pravatar.cc/300?img=12',
      bio: '15+ yıl SaaS ve kurumsal yazılım deneyimi'
    },
    {
      name: 'Elif Demir',
      role: 'CTO',
      image: 'https://i.pravatar.cc/300?img=47',
      bio: 'Eski Google mühendisi, bulut mimarisi uzmanı'
    },
    {
      name: 'Mehmet Kaya',
      role: 'CPO',
      image: 'https://i.pravatar.cc/300?img=33',
      bio: 'Ürün stratejisi ve kullanıcı deneyimi lideri'
    },
    {
      name: 'Zeynep Arslan',
      role: 'CMO',
      image: 'https://i.pravatar.cc/300?img=45',
      bio: 'Dijital pazarlama ve büyüme stratejisi uzmanı'
    }
  ];
}
