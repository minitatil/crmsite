import { ChangeDetectionStrategy, Component, OnInit, Optional, signal } from '@angular/core';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { RouterLink } from '@angular/router';
import { NAV_ITEMS, PRODUCT_NAME } from '../../constants/navigation';
import { SeoService } from '../../services/seo.service';

type BlogPost = {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  featured: boolean;
  image?: string;
};


@Component({
  selector: 'app-blog-page',
  imports: [SiteHeaderComponent, SiteFooterComponent, RouterLink],
  templateUrl: './blog.page.html',
  styleUrl: './blog.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class BlogPage implements OnInit {
  readonly productName = PRODUCT_NAME;
  readonly nav = NAV_ITEMS;

  constructor(@Optional() private seo: SeoService | null) {}

  ngOnInit(): void {
    this.seo?.setSeoData({
      title: 'Haberler ve Blog',
      description: 'CRM, satış yönetimi ve müşteri ilişkileri hakkında güncel yazılar, trendler ve ipuçları. Satix360 blog.',
      keywords: 'CRM blog, satış ipuçları, müşteri deneyimi, otomasyon, teknoloji haberleri',
      url: '/haberler',
      type: 'website'
    });
  }

  readonly categories = ['Tümü', 'CRM', 'Satış', 'Müşteri Deneyimi', 'Otomasyon', 'Teknoloji', 'Şirket Haberleri'];

  selectedCategory = signal<string>('Tümü');

  readonly blogPosts: BlogPost[] = [
    {
      id: 1,
      title: 'CRM Sistemlerinde Yapay Zeka Devrimi: 2026 Trendleri',
      excerpt: 'Yapay zeka teknolojileri CRM sistemlerini nasıl dönüştürüyor? Müşteri ilişkilerinde AI kullanımının avantajlarını ve 2026 için öngörüleri keşfedin.',
      category: 'Teknoloji',
      date: '15 Ocak 2026',
      readTime: '8 dk',
      featured: true,
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&auto=format&fit=crop'
    },
    {
      id: 2,
      title: 'Satış Ekiplerinin Verimliliğini 3 Kat Artıran 5 Strateji',
      excerpt: 'Başarılı satış ekipleri hangi stratejileri kullanıyor? Pipeline yönetiminden otomasyon araçlarına kadar tüm detaylar bu yazıda.',
      category: 'Satış',
      date: '12 Ocak 2026',
      readTime: '6 dk',
      featured: true,
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&auto=format&fit=crop'
    },
    {
      id: 3,
      title: 'Müşteri Deneyiminde Kişiselleştirme: Nasıl Başarılı Olunur?',
      excerpt: 'Kişiselleştirilmiş müşteri deneyimi sadakat oranlarını nasıl etkiliyor? Veri analitiği ve segmentasyon stratejileri rehberi.',
      category: 'Müşteri Deneyimi',
      date: '10 Ocak 2026',
      readTime: '7 dk',
      featured: true,
      image: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&auto=format&fit=crop'
    },
    {
      id: 4,
      title: 'CRM Entegrasyonları: Hangi Araçlar Birlikte Çalışmalı?',
      excerpt: 'E-posta, ERP, muhasebe ve pazarlama araçlarınızı CRM ile entegre etmenin en iyi yolları ve dikkat edilmesi gereken noktalar.',
      category: 'CRM',
      date: '8 Ocak 2026',
      readTime: '5 dk',
      featured: false,
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&auto=format&fit=crop'
    },
    {
      id: 5,
      title: 'Otomasyon ile Zaman Kazanın: İş Süreçlerini Optimize Edin',
      excerpt: 'Tekrarlayan görevleri otomatikleştirerek ekibinize daha değerli işlere odaklanma fırsatı sunun. Otomasyon kurulumu adım adım.',
      category: 'Otomasyon',
      date: '5 Ocak 2026',
      readTime: '6 dk',
      featured: false,
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&auto=format&fit=crop'
    },
    {
      id: 6,
      title: 'MyCRM ile Başarı Hikayeleri: Müşterilerimizden İlham Veren Örnekler',
      excerpt: 'MyCRM kullanan şirketler satış süreçlerini nasıl dönüştürdü? Gerçek başarı hikayeleri ve somut sonuçlar.',
      category: 'Şirket Haberleri',
      date: '3 Ocak 2026',
      readTime: '10 dk',
      featured: false,
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&auto=format&fit=crop'
    },
    {
      id: 7,
      title: 'B2B Satışta Dijital Dönüşüm: Gelenekselden Moderne Geçiş',
      excerpt: 'B2B satış süreçlerini dijitalleştirmenin yolları. Geleneksel yöntemlerden modern CRM stratejilerine geçişte dikkat edilecekler.',
      category: 'Satış',
      date: '28 Aralık 2025',
      readTime: '9 dk',
      featured: false,
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop'
    },
    {
      id: 8,
      title: 'Veri Güvenliği ve KVKK Uyumluluğu: CRM\'de Dikkat Edilmesi Gerekenler',
      excerpt: 'Müşteri verilerinizi korumak için KVKK ve GDPR uyumluluğunda hangi adımları atmalısınız? Kapsamlı rehber.',
      category: 'CRM',
      date: '25 Aralık 2025',
      readTime: '8 dk',
      featured: false,
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&auto=format&fit=crop'
    },
    {
      id: 9,
      title: 'Mobil CRM: Sahada Satış Ekipleri İçin En İyi Uygulamalar',
      excerpt: 'Mobil CRM uygulamaları saha satış ekiplerinizin performansını nasıl artırır? Mobil-first stratejileri ve ipuçları.',
      category: 'Teknoloji',
      date: '20 Aralık 2025',
      readTime: '5 dk',
      featured: false,
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&auto=format&fit=crop'
    }
  ];

  selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  get filteredPosts(): BlogPost[] {
    const category = this.selectedCategory();
    if (category === 'Tümü') {
      return this.blogPosts;
    }
    return this.blogPosts.filter(post => post.category === category);
  }

  get featuredPosts(): BlogPost[] {
    return this.blogPosts.filter(post => post.featured);
  }
}
