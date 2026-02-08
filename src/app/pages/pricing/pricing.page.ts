import { ChangeDetectionStrategy, Component, OnInit, Optional } from '@angular/core';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { PricingComponent } from '../../components/pricing/pricing.component';
import { NAV_ITEMS, PRODUCT_NAME } from '../../constants/navigation';
import { SeoService } from '../../services/seo.service';


@Component({
  selector: 'app-pricing-page',
  imports: [SiteHeaderComponent, SiteFooterComponent, PricingComponent],
  templateUrl: './pricing.page.html',
  styleUrl: './pricing.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class PricingPage implements OnInit {
  readonly productName = PRODUCT_NAME;
  readonly nav = NAV_ITEMS;

  constructor(@Optional() private seo: SeoService | null) {}

  ngOnInit(): void {
    this.seo?.setSeoData({
      title: 'Fiyatlandırma',
      description: 'Satix360 CRM fiyatlandırma paketleri. Kullanıcı sayısına ve modül seçimlerinize göre esnek paketler. Başlangıç paketi 3 kullanıcı için aylık ₺2,499.',
      keywords: 'CRM fiyat, CRM paket, satış yönetimi fiyat, müşteri ilişkileri fiyatlandırma, CRM maliyet',
      url: '/fiyatlandirma',
      type: 'website'
    });
    this.seo?.setProductSchema({
      name: 'Satix360 CRM',
      description: 'Modern CRM ve satış yönetim platformu',
      price: '2499'
    });
  }
}
