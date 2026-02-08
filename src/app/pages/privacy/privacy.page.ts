import { ChangeDetectionStrategy, Component, OnInit, Optional } from '@angular/core';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { NAV_ITEMS, PRODUCT_NAME } from '../../constants/navigation';
import { SeoService } from '../../services/seo.service';

export type PrivacySection = {
  id: string;
  title: string;
  content: string[];
  subsections?: { subtitle: string; content: string[] }[];
};


@Component({
  selector: 'app-privacy',
  imports: [SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './privacy.page.html',
  styleUrl: './privacy.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class PrivacyPage implements OnInit {
  readonly productName = PRODUCT_NAME;
  readonly nav = NAV_ITEMS;

  constructor(@Optional() private seo: SeoService | null) {}

  ngOnInit(): void {
    this.seo?.setSeoData({
      title: 'Gizlilik Politikası',
      description: 'Satix360 gizlilik politikası. Kişisel verilerinizin nasıl toplandığı, işlendiği ve korunduğuna dair bilgiler. KVKK ve GDPR uyumlu.',
      keywords: 'gizlilik politikası, KVKK, GDPR, kişisel veri, veri koruma',
      url: '/gizlilik',
      type: 'website',
      robots: 'index, follow'
    });
  }

  readonly lastUpdated = '15 Ocak 2026';

  readonly sections: PrivacySection[] = [
    {
      id: 'genel',
      title: 'Genel Bilgiler',
      content: [
        'MyCRM ("Biz", "Şirket"), kullanıcılarımızın gizliliğini korumayı taahhüt eder. Bu Gizlilik Politikası, MyCRM platformunu kullanırken toplanan, işlenen ve saklanan kişisel verilerinizle ilgili uygulamalarımızı açıklar.',
        'Bu politika, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) ve Avrupa Birliği Genel Veri Koruma Yönetmeliği (GDPR) ile tam uyumlu olarak hazırlanmıştır.',
        'Hizmetlerimizi kullanarak bu Gizlilik Politikası\'nı kabul etmiş olursunuz.'
      ]
    },
    {
      id: 'toplanan-veriler',
      title: 'Toplanan Veriler',
      content: [
        'MyCRM platformunu kullanırken aşağıdaki türde kişisel veriler toplanabilir:'
      ],
      subsections: [
        {
          subtitle: 'Kimlik Bilgileri',
          content: [
            'Ad, soyad, e-posta adresi, telefon numarası',
            'Şirket adı, ünvan, departman bilgisi',
            'Profil fotoğrafı (opsiyonel)'
          ]
        },
        {
          subtitle: 'İletişim ve Kullanım Verileri',
          content: [
            'IP adresi, tarayıcı türü ve sürümü',
            'İşletim sistemi, cihaz bilgileri',
            'Platform kullanım istatistikleri ve log kayıtları',
            'Çerez ve benzeri takip teknolojileri aracılığıyla toplanan veriler'
          ]
        },
        {
          subtitle: 'İş ve CRM Verileri',
          content: [
            'Müşteri kayıtları, iletişim bilgileri',
            'Satış fırsatları, pipeline bilgileri',
            'Destek talepleri, ticket geçmişi',
            'Notlar, görevler, randevular',
            'E-posta içerikleri (entegrasyon kullanıldığında)'
          ]
        }
      ]
    },
    {
      id: 'veri-kullanimi',
      title: 'Verilerin Kullanım Amaçları',
      content: [
        'Topladığımız kişisel veriler yalnızca aşağıdaki amaçlarla kullanılır:'
      ],
      subsections: [
        {
          subtitle: 'Hizmet Sağlama',
          content: [
            'Platformun temel işlevlerinin sunulması',
            'Kullanıcı hesaplarının yönetimi ve kimlik doğrulama',
            'Müşteri destek hizmetlerinin verilmesi',
            'Faturalandırma ve ödeme işlemlerinin gerçekleştirilmesi'
          ]
        },
        {
          subtitle: 'İletişim ve Bilgilendirme',
          content: [
            'Sistem bildirimleri ve güncellemeler',
            'Yeni özellikler ve ürün duyuruları',
            'Güvenlik uyarıları ve önemli değişiklikler',
            'Pazarlama iletişimi (onay verildiyse)'
          ]
        },
        {
          subtitle: 'Geliştirme ve İyileştirme',
          content: [
            'Platform performansının analizi',
            'Kullanıcı deneyiminin iyileştirilmesi',
            'Hata tespiti ve giderilmesi',
            'Yeni özelliklerin geliştirilmesi'
          ]
        }
      ]
    },
    {
      id: 'veri-paylasimi',
      title: 'Veri Paylaşımı ve Aktarımı',
      content: [
        'Kişisel verileriniz yalnızca aşağıdaki durumlarda üçüncü taraflarla paylaşılır:'
      ],
      subsections: [
        {
          subtitle: 'Hizmet Sağlayıcılar',
          content: [
            'Bulut altyapı sağlayıcıları (AWS, Google Cloud)',
            'E-posta servis sağlayıcıları',
            'Ödeme işlemcileri (şifreli ve güvenli)',
            'Analitik ve izleme araçları'
          ]
        },
        {
          subtitle: 'Yasal Yükümlülükler',
          content: [
            'Mahkeme kararları ve yasal talep halinde',
            'Düzenleyici kurumların talebi üzerine',
            'Şirket haklarının korunması için gerekli olduğunda'
          ]
        },
        {
          subtitle: 'İş Transferi',
          content: [
            'Şirket birleşme, devralma veya varlık satışı durumunda, verileriniz yeni sahibe aktarılabilir (kullanıcılar önceden bilgilendirilir)'
          ]
        }
      ]
    },
    {
      id: 'veri-guvenlik',
      title: 'Veri Güvenliği',
      content: [
        'Kişisel verilerinizin güvenliğini sağlamak için endüstri standardı güvenlik önlemleri uygularız:'
      ],
      subsections: [
        {
          subtitle: 'Teknik Önlemler',
          content: [
            'SSL/TLS şifreleme ile veri iletimi',
            'AES-256 şifreleme ile veri saklama',
            'Düzenli güvenlik taramaları ve penetrasyon testleri',
            'İki faktörlü kimlik doğrulama (2FA) desteği',
            'Erişim kontrolleri ve yetkilendirme mekanizmaları'
          ]
        },
        {
          subtitle: 'Organizasyonel Önlemler',
          content: [
            'Çalışan gizlilik sözleşmeleri',
            'Düzenli güvenlik eğitimleri',
            'Veri minimizasyonu ve erişim kısıtlaması',
            'Olay müdahale ve felaket kurtarma planları'
          ]
        },
        {
          subtitle: 'Sertifikalar',
          content: [
            'ISO 27001 Bilgi Güvenliği Yönetim Sistemi',
            'SOC 2 Type II uyumluluğu',
            'GDPR ve KVKK uyumluluğu'
          ]
        }
      ]
    },
    {
      id: 'haklariniz',
      title: 'Veri Sahibi Haklarınız',
      content: [
        'KVKK ve GDPR kapsamında aşağıdaki haklara sahipsiniz:'
      ],
      subsections: [
        {
          subtitle: 'Bilgi Alma ve Erişim Hakkı',
          content: [
            'Hangi kişisel verilerinizin işlendiğini öğrenme',
            'Verilerinizin bir kopyasını talep etme',
            'Verilerin nasıl kullanıldığını sorgulama'
          ]
        },
        {
          subtitle: 'Düzeltme ve Güncelleme Hakkı',
          content: [
            'Yanlış veya eksik verilerin düzeltilmesini talep etme',
            'Güncel olmayan bilgilerin güncellenmesini isteme'
          ]
        },
        {
          subtitle: 'Silme Hakkı (Unutulma Hakkı)',
          content: [
            'Kişisel verilerinizin silinmesini talep etme',
            'Hesabınızı kalıcı olarak kapatma',
            'İşleme amacının ortadan kalkması halinde verilerin silinmesini isteme'
          ]
        },
        {
          subtitle: 'İtiraz Hakkı',
          content: [
            'Veri işleme faaliyetlerine itiraz etme',
            'Pazarlama iletişiminden çıkma',
            'Otomatik karar verme süreçlerine itiraz etme'
          ]
        }
      ]
    },
    {
      id: 'cerezler',
      title: 'Çerez Politikası',
      content: [
        'MyCRM, kullanıcı deneyimini iyileştirmek ve platform işlevselliğini sağlamak için çerezler kullanır:'
      ],
      subsections: [
        {
          subtitle: 'Zorunlu Çerezler',
          content: [
            'Oturum yönetimi ve kimlik doğrulama',
            'Güvenlik önlemleri',
            'Platform temel işlevleri (devre dışı bırakılamaz)'
          ]
        },
        {
          subtitle: 'İşlevsel Çerezler',
          content: [
            'Kullanıcı tercihlerinin hatırlanması',
            'Dil ve bölge ayarları',
            'Form verilerinin geçici olarak saklanması'
          ]
        },
        {
          subtitle: 'Analitik Çerezler',
          content: [
            'Platform kullanım istatistikleri',
            'Performans analizi',
            'Kullanıcı davranış trendleri (anonim)'
          ]
        },
        {
          subtitle: 'Pazarlama Çerezleri',
          content: [
            'Hedefli reklam gösterimi',
            'Kampanya etkinliği takibi',
            'Sosyal medya entegrasyonları (onay gerektirir)'
          ]
        }
      ]
    },
    {
      id: 'veri-saklama',
      title: 'Veri Saklama Süreleri',
      content: [
        'Kişisel verileriniz, toplama amacının gerektirdiği süre boyunca saklanır:',
        'Aktif hesaplar: Hesap kapatılana kadar',
        'Kapatılmış hesaplar: 90 gün yedekleme süresi sonrasında tamamen silinir',
        'Yasal yükümlülükler: İlgili mevzuatın öngördüğü süreler (ör. vergi kayıtları 10 yıl)',
        'İletişim kayıtları: 3 yıl',
        'Log kayıtları: 12 ay'
      ]
    },
    {
      id: 'uluslararasi-transfer',
      title: 'Uluslararası Veri Transferi',
      content: [
        'MyCRM, verilerinizi öncelikli olarak Türkiye\'deki sunucularda saklar. Ancak bazı hizmet sağlayıcılarımız Avrupa Birliği veya Amerika Birleşik Devletleri\'nde bulunabilir.',
        'Uluslararası veri transferleri aşağıdaki güvencelerle yapılır:',
        '• GDPR Standart Sözleşme Hükümleri',
        '• AB-ABD Veri Gizliliği Çerçevesi',
        '• Yeterlilik kararı olan ülkelere transfer',
        'Transfer edilen verileriniz, bu Gizlilik Politikası ile aynı koruma seviyesinde güvence altındadır.'
      ]
    },
    {
      id: 'degisiklikler',
      title: 'Politika Güncellemeleri',
      content: [
        'Bu Gizlilik Politikası, yasal değişiklikler veya hizmet güncellemeleri nedeniyle revize edilebilir.',
        'Önemli değişiklikler olduğunda:',
        '• E-posta ile bilgilendirileceksiniz',
        '• Platform içi bildirim alacaksınız',
        '• Değişiklikler yürürlüğe girmeden 30 gün önce duyurulacaktır',
        'Güncellenmiş politikayı kabul etmediğiniz takdirde hesabınızı kapatabilir ve verilerinizin silinmesini talep edebilirsiniz.'
      ]
    },
    {
      id: 'iletisim',
      title: 'İletişim ve Başvuru',
      content: [
        'Gizlilik ile ilgili sorularınız, talepleriniz veya şikayetleriniz için bizimle iletişime geçebilirsiniz:',
        '📧 E-posta: privacy@mycrm.com',
        '📞 Telefon: +90 (212) 555 0123',
        '📍 Adres: Maslak Mah. Ahi Evran Cad. No:4 Sarıyer, İstanbul',
        'Veri Sorumlusu: MyCRM Teknoloji A.Ş.',
        'Başvurularınız en geç 30 gün içinde cevaplanacaktır.',
        'Başvurunuzun reddedilmesi halinde, Kişisel Verileri Koruma Kurulu\'na (KVKK) şikayette bulunma hakkınız saklıdır.'
      ]
    }
  ];
}
