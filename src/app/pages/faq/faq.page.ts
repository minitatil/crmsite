import { ChangeDetectionStrategy, Component, OnInit, Optional, signal } from '@angular/core';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { NAV_ITEMS, PRODUCT_NAME } from '../../constants/navigation';
import { SeoService } from '../../services/seo.service';

type FaqItem = {
  id: number;
  category: string;
  question: string;
  answer: string;
};

type FaqCategory = {
  id: string;
  label: string;
  icon: string;
};


@Component({
  selector: 'app-faq-page',
  imports: [SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './faq.page.html',
  styleUrl: './faq.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class FaqPage implements OnInit {
  readonly productName = PRODUCT_NAME;
  readonly nav = NAV_ITEMS;

  constructor(@Optional() private seo: SeoService | null) {}

  ngOnInit(): void {
    this.seo?.setSeoData({
      title: 'Sıkça Sorulan Sorular (SSS)',
      description: 'Satix360 CRM hakkında merak ettiğiniz sorular. Fiyatlandırma, özellikler, güvenlik, entegrasyonlar ve daha fazlası.',
      keywords: 'CRM SSS, sıkça sorulan sorular, CRM fiyat soruları, CRM destek, müşteri hizmetleri',
      url: '/sss',
      type: 'website'
    });
    this.seo?.setFAQSchema(this.faqs.map(f => ({
      question: f.question,
      answer: f.answer
    })));
  }

  readonly categories: FaqCategory[] = [
    { id: 'all', label: 'Tümü', icon: 'grid' },
    { id: 'general', label: 'Genel', icon: 'info' },
    { id: 'pricing', label: 'Fiyatlandırma', icon: 'currency' },
    { id: 'technical', label: 'Teknik', icon: 'code' },
    { id: 'security', label: 'Güvenlik', icon: 'shield' },
    { id: 'integration', label: 'Entegrasyon', icon: 'puzzle' }
  ];

  selectedCategory = signal<string>('all');

  readonly faqs: FaqItem[] = [
    // Genel
    {
      id: 1,
      category: 'general',
      question: 'MyCRM nedir ve ne işe yarar?',
      answer: 'MyCRM, satış, müşteri destek ve süreç yönetimini tek platformda birleştiren modern bir CRM sistemidir. Satış pipeline\'ınızı yönetebilir, müşteri taleplerini takip edebilir, otomasyon kuralları oluşturabilir ve detaylı raporlar alabilirsiniz.'
    },
    {
      id: 2,
      category: 'general',
      question: 'Kurulum ne kadar sürer?',
      answer: 'Standart kurulum aynı gün içinde tamamlanır. Veri taşıma ve süreç özelleştirmeleri kapsamına göre 1-5 gün arasında değişebilir. Ekibimiz kurulum sürecinde size rehberlik eder ve gerekli eğitimleri sağlar.'
    },
    {
      id: 3,
      category: 'general',
      question: 'Hangi şirketler için uygun?',
      answer: 'MyCRM, küçük ve orta ölçekli işletmelerden kurumsal şirketlere kadar her büyüklükteki firma için uygundur. Özellikle satış, müşteri hizmetleri ve pazarlama ekipleri olan şirketler için idealdir. Sistem tamamen özelleştirilebilir olduğu için farklı sektörlere kolayca adapte edilebilir.'
    },
    {
      id: 4,
      category: 'general',
      question: 'Mobil cihazlardan erişebilir miyim?',
      answer: 'Evet, MyCRM responsive tasarımıyla tablet ve mobil cihazlardan sorunsuz erişilebilir. Ayrıca iOS ve Android için native mobil uygulamalarımız da yakında kullanıma sunulacak.'
    },
    {
      id: 5,
      category: 'general',
      question: 'Veri taşıma nasıl yapılır?',
      answer: 'CSV formatında toplu veri içe aktarımı yapabilirsiniz. Önceki CRM sisteminizden veri aktarımı için rehberlik ve teknik destek sağlıyoruz. Büyük ölçekli veri taşıma işlemleri için özel migrasyon hizmetleri sunuyoruz.'
    },

    // Fiyatlandırma
    {
      id: 6,
      category: 'pricing',
      question: 'Fiyatlandırma nasıl?',
      answer: 'Kullanıcı sayısı ve modül seçimlerinize göre esnek paketler sunuyoruz. Başlangıç paketi 3 kullanıcı için aylık ₺2,499\'dan başlar. Yıllık ödemede %20 indirim uygulanır. Detaylı fiyatlandırma için Fiyatlandırma sayfamızı ziyaret edebilirsiniz.'
    },
    {
      id: 7,
      category: 'pricing',
      question: 'Ücretsiz deneme süresi var mı?',
      answer: 'Evet, 14 gün ücretsiz deneme süresi sunuyoruz. Kredi kartı bilgisi gerekmez. Deneme süresinde tüm özelliklere erişim sağlanır.'
    },
    {
      id: 8,
      category: 'pricing',
      question: 'Kurulum ücreti var mı?',
      answer: 'Standart kurulum ücretsizdir. Özel entegrasyonlar, veri taşıma ve eğitim hizmetleri için ilave ücretler geçerli olabilir. Tüm detaylar teklif aşamasında netleştirilir.'
    },
    {
      id: 9,
      category: 'pricing',
      question: 'İptal politikanız nedir?',
      answer: 'Aboneliğinizi istediğiniz zaman iptal edebilirsiniz. Aylık aboneliklerde iptal sonrası dönem sonu itibarıyla hesabınız kapatılır. Yıllık aboneliklerde kalan süre için pro-rata hesaplama yapılır.'
    },

    // Teknik
    {
      id: 10,
      category: 'technical',
      question: 'Hangi tarayıcıları destekliyor?',
      answer: 'Chrome, Firefox, Safari ve Edge\'in güncel versiyonlarını destekliyoruz. En iyi performans için Chrome veya Edge kullanmanızı öneririz.'
    },
    {
      id: 11,
      category: 'technical',
      question: 'API desteği var mı?',
      answer: 'Evet, RESTful API ile dış sistemlere entegrasyon yapabilirsiniz. API dokümantasyonu ve sandbox ortamı ücretsiz olarak sağlanır. Webhook desteği ile gerçek zamanlı bildirimler alabilirsiniz.'
    },
    {
      id: 12,
      category: 'technical',
      question: 'Özel alanlar ekleyebilir miyim?',
      answer: 'Evet, kişi, firma, fırsat ve ticket gibi kayıt türlerine istediğiniz kadar özel alan ekleyebilirsiniz. Metin, sayı, tarih, açılır liste gibi farklı alan tipleri desteklenir.'
    },
    {
      id: 13,
      category: 'technical',
      question: 'Offline çalışabiliyor mu?',
      answer: 'Şu anda offline çalışma desteği bulunmamaktadır ancak bu özellik yol haritamızda yer alıyor. Stabil internet bağlantısı ile kullanım önerilir.'
    },

    // Güvenlik
    {
      id: 14,
      category: 'security',
      question: 'Verilerim güvende mi?',
      answer: 'Verileriniz ISO 27001 sertifikalı veri merkezlerinde saklanır. 256-bit SSL şifreleme, rol bazlı erişim kontrolü, düzenli yedekleme ve erişim logları ile maksimum güvenlik sağlanır. GDPR ve KVKK uyumludur.'
    },
    {
      id: 15,
      category: 'security',
      question: 'İki faktörlü kimlik doğrulama var mı?',
      answer: 'Evet, tüm hesaplar için iki faktörlü kimlik doğrulama (2FA) seçeneği mevcuttur. Google Authenticator ve SMS ile doğrulama desteklenir.'
    },
    {
      id: 16,
      category: 'security',
      question: 'Yedekleme politikanız nedir?',
      answer: 'Verileriniz günlük olarak otomatik yedeklenir ve 30 gün boyunca saklanır. İstek halinde anlık yedek alma ve geri yükleme işlemleri yapılabilir.'
    },
    {
      id: 17,
      category: 'security',
      question: 'GDPR/KVKK uyumlu mu?',
      answer: 'Evet, MyCRM tam GDPR ve KVKK uyumludur. Veri sahibi talepleri (erişim, silme, düzeltme) kolayca yönetilebilir. Veri işleme sözleşmeleri ve gizlilik politikamız mevcuttur.'
    },

    // Entegrasyon
    {
      id: 18,
      category: 'integration',
      question: 'Hangi sistemlerle entegrasyon yapabilirim?',
      answer: 'E-posta (Gmail, Outlook), muhasebe (Logo, Mikro), e-ticaret (Ticimax, N11, Hepsiburada), pazarlama (Mailchimp) ve daha fazlası. API ve webhook ile kendi entegrasyonlarınızı da oluşturabilirsiniz.'
    },
    {
      id: 19,
      category: 'integration',
      question: 'WhatsApp entegrasyonu var mı?',
      answer: 'Evet, WhatsApp Business API ile entegrasyon desteklenmektedir. Müşteri mesajlarınızı CRM üzerinden takip edebilir ve yanıtlayabilirsiniz.'
    },
    {
      id: 20,
      category: 'integration',
      question: 'E-posta entegrasyonu nasıl çalışır?',
      answer: 'Gmail ve Outlook hesaplarınızı MyCRM\'e bağlayarak e-postaları otomatik olarak CRM\'de ilgili kayıtlara eşleyebilirsiniz. E-posta geçmişi, şablonlar ve toplu e-posta gönderimi desteklenir.'
    },
    {
      id: 21,
      category: 'integration',
      question: 'Zapier desteği var mı?',
      answer: 'Zapier entegrasyonumuz yakında kullanıma sunulacak. Şimdilik webhook ve API ile 1000\'den fazla uygulamaya entegrasyon yapabilirsiniz.'
    }
  ];

  selectCategory(categoryId: string) {
    this.selectedCategory.set(categoryId);
  }

  get filteredFaqs(): FaqItem[] {
    const category = this.selectedCategory();
    if (category === 'all') {
      return this.faqs;
    }
    return this.faqs.filter(f => f.category === category);
  }

  get categoryGroups() {
    const category = this.selectedCategory();
    if (category === 'all') {
      // Group by category when showing all
      const groups: { [key: string]: FaqItem[] } = {};
      this.faqs.forEach(faq => {
        if (!groups[faq.category]) {
          groups[faq.category] = [];
        }
        groups[faq.category].push(faq);
      });
      return Object.entries(groups).map(([cat, items]) => ({
        category: this.categories.find(c => c.id === cat)?.label || cat,
        items
      }));
    }
    return [{
      category: this.categories.find(c => c.id === category)?.label || category,
      items: this.filteredFaqs
    }];
  }
}
