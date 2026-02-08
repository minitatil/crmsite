import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { NAV_ITEMS, PRODUCT_NAME } from '../../constants/navigation';
import { SeoService } from '../../services/seo.service';

type BlogPost = {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  featured: boolean;
  image?: string;
  author: {
    name: string;
    avatar: string;
    bio: string;
  };
  tags: string[];
};

@Component({
  selector: 'app-blog-detail-page',
  imports: [SiteHeaderComponent, SiteFooterComponent, RouterLink],
  templateUrl: './blog-detail.page.html',
  styleUrl: './blog-detail.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BlogDetailPage implements OnInit {
  readonly productName = PRODUCT_NAME;
  readonly nav = NAV_ITEMS;

  constructor(
    private route: ActivatedRoute,
    private seo: SeoService
  ) {}

  post = signal<BlogPost | null>(null);
  relatedPosts = signal<BlogPost[]>([]);

  // Mock blog posts database
  private readonly blogPosts: BlogPost[] = [
    {
      id: 1,
      title: 'CRM Sistemlerinde Yapay Zeka Devrimi: 2026 Trendleri',
      excerpt: 'Yapay zeka teknolojileri CRM sistemlerini nasıl dönüştürüyor? Müşteri ilişkilerinde AI kullanımının avantajlarını ve 2026 için öngörüleri keşfedin.',
      content: `
        <h2>Yapay Zeka CRM'i Nasıl Dönüştürüyor?</h2>
        <p>2026 yılına girerken, yapay zeka teknolojilerinin CRM sistemlerindeki rolü her zamankinden daha kritik hale geldi. Şirketler, müşteri ilişkilerini yönetmek ve satış süreçlerini optimize etmek için AI tabanlı çözümlere yöneliyorlar.</p>

        <h3>Öngörücü Analitik</h3>
        <p>AI, geçmiş müşteri verilerini analiz ederek gelecekteki davranışları tahmin edebiliyor. Bu sayede satış ekipleri hangi müşterilere öncelik vermesi gerektiğini daha iyi anlayabiliyor.</p>

        <h3>Kişiselleştirilmiş Müşteri Deneyimi</h3>
        <p>Makine öğrenimi algoritmaları, her müşteriye özel içerik ve teklifler sunarak müşteri memnuniyetini artırıyor. Otomatik segmentasyon sayesinde doğru mesaj, doğru zamanda, doğru kişiye ulaşıyor.</p>

        <h3>Chatbot ve Sanal Asistanlar</h3>
        <p>AI destekli chatbotlar 7/24 müşteri desteği sunarak, basit soruları anında yanıtlıyor ve karmaşık konuları insan temsilcilere yönlendiriyor. Bu hem müşteri memnuniyetini artırıyor hem de destek ekiplerinin yükünü hafifletiyor.</p>

        <h3>Satış Tahminleme</h3>
        <p>AI algoritmaları, satış pipeline'ınızdaki fırsatları analiz ederek hangi anlaşmaların kapanma olasılığının yüksek olduğunu belirleyebiliyor. Bu sayede kaynaklarınızı daha verimli kullanabilirsiniz.</p>

        <h2>2026 için Öngörüler</h2>
        <p>Önümüzdeki dönemde AI ve CRM entegrasyonunun daha da derinleşeceğini öngörüyoruz. Voice AI, duygu analizi ve hiperotomasyon gibi teknolojiler CRM'in standart özellikleri haline gelecek.</p>
      `,
      category: 'Teknoloji',
      date: '15 Ocak 2026',
      readTime: '8 dk',
      featured: true,
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&auto=format&fit=crop',
      author: {
        name: 'Ayşe Yılmaz',
        avatar: 'https://ui-avatars.com/api/?name=Ayse+Yilmaz&background=6366f1&color=fff&size=128',
        bio: 'CRM Uzmanı ve Teknoloji Yazarı'
      },
      tags: ['Yapay Zeka', 'CRM', 'Teknoloji', 'Dijital Dönüşüm']
    },
    {
      id: 2,
      title: 'Satış Ekiplerinin Verimliliğini 3 Kat Artıran 5 Strateji',
      excerpt: 'Başarılı satış ekipleri hangi stratejileri kullanıyor? Pipeline yönetiminden otomasyon araçlarına kadar tüm detaylar bu yazıda.',
      content: `
        <h2>Satış Verimliliğini Artırmanın Yolları</h2>
        <p>Başarılı satış ekipleri, sadece sezgilerine güvenmek yerine veriye dayalı stratejiler ve modern araçlar kullanıyorlar. İşte satış verimliliğini 3 kat artıran 5 temel strateji:</p>

        <h3>1. Pipeline Yönetimini Optimize Edin</h3>
        <p>Satış pipeline'ınızı görselleştirin ve her aşamadaki fırsatları yakından takip edin. Hangi aşamada tıkanıklık olduğunu tespit ederek hızlı aksiyonlar alın.</p>

        <h3>2. Otomasyon Araçlarını Kullanın</h3>
        <p>E-posta gönderimi, takip hatırlatmaları ve veri girişi gibi tekrarlayan görevleri otomatikleştirerek ekibinizin gerçek satış faaliyetlerine odaklanmasını sağlayın.</p>

        <h3>3. Veri Odaklı Karar Alın</h3>
        <p>CRM analitiğinden yararlanarak hangi aktivitelerin en yüksek dönüşüm sağladığını belirleyin. Başarılı stratejileri ölçeklendirin.</p>

        <h3>4. Ekip Eğitimlerine Yatırım Yapın</h3>
        <p>Düzenli eğitimler ve koçluk seanslarıyla ekibinizin becerilerini geliştirin. En iyi uygulamaları paylaşın ve başarı hikayelerinden öğrenin.</p>

        <h3>5. Müşteri Odaklı Olun</h3>
        <p>Sadece satış yapmaya değil, müşteri sorunlarını çözmeye odaklanın. Uzun vadeli ilişkiler kurmak, tekrarlayan satışları ve referansları artırır.</p>

        <h2>Sonuç</h2>
        <p>Bu 5 stratejiyi uygulayan şirketler, satış verimliliğinde ortalama %200-300 artış görüyor. Küçük adımlarla başlayın ve sonuçları ölçün.</p>
      `,
      category: 'Satış',
      date: '12 Ocak 2026',
      readTime: '6 dk',
      featured: true,
      image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&auto=format&fit=crop',
      author: {
        name: 'Mehmet Kaya',
        avatar: 'https://ui-avatars.com/api/?name=Mehmet+Kaya&background=8b5cf6&color=fff&size=128',
        bio: 'Satış Koçu ve İş Geliştirme Uzmanı'
      },
      tags: ['Satış', 'Verimlilik', 'Strateji', 'CRM']
    }
  ];

  // Bu property'i kaldırdık, zaten yukarıda tanımladık
  private readonly articles = this.blogPosts;

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = parseInt(params['id']);
      const foundPost = this.blogPosts.find(p => p.id === id);

      if (foundPost) {
        this.post.set(foundPost);

        // SEO ayarları
        this.seo.setSeoData({
          title: foundPost.title,
          description: foundPost.excerpt,
          keywords: `${foundPost.category}, CRM, satış yönetimi, ${foundPost.tags.join(', ')}`,
          url: `/haberler/${foundPost.id}`,
          type: 'article',
          image: foundPost.image
        });
        this.seo.setArticleSchema({
          title: foundPost.title,
          description: foundPost.excerpt,
          publishedDate: foundPost.date,
          author: foundPost.author.name,
          image: foundPost.image || ''
        });

        // Get related posts (same category, excluding current)
        const related = this.blogPosts
          .filter(p => p.category === foundPost.category && p.id !== foundPost.id)
          .slice(0, 3);
        this.relatedPosts.set(related);
      }
    });
  }
}
