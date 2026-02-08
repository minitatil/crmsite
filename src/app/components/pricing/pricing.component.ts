import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export type PricingPlan = {
  id: string;
  name: string;
  tagline: string;
  icon: string;
  monthlyPrice: number;
  yearlyPrice: number;
  popular?: boolean;
  features: PricingFeature[];
  cta: string;
  ctaHref: string;
};

export type PricingFeature = {
  text: string;
  tooltip?: string;
};

@Component({
  selector: 'app-pricing',
  imports: [CommonModule],
  templateUrl: './pricing.component.html',
  styleUrl: './pricing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PricingComponent {
  readonly isYearly = signal(false);

  readonly plans: PricingPlan[] = [
    {
      id: 'start',
      name: 'Start',
      tagline: 'Küçük ekipler için ideal başlangıç',
      icon: 'rocket',
      monthlyPrice: 0,
      yearlyPrice: 0,
      features: [
        { text: '3 kullanıcıya kadar', tooltip: 'Maksimum 3 aktif kullanıcı' },
        { text: 'Temel CRM ve Pipeline', tooltip: 'Satış hattı yönetimi' },
        { text: 'E‑posta senkronizasyonu' },
        { text: '1 özel pano rapor' },
        { text: 'Mobil uygulama erişimi' },
        { text: 'Topluluk desteği' }
      ],
      cta: 'Ücretsiz başla',
      ctaHref: '/signup?plan=start'
    },
    {
      id: 'growth',
      name: 'Growth',
      tagline: 'Büyüyen ekipler için tam araç seti',
      icon: 'chart',
      monthlyPrice: 999,
      yearlyPrice: 799,
      popular: true,
      features: [
        { text: '25 kullanıcıya kadar', tooltip: 'Esnek ekip büyümesi' },
        { text: 'Tüm Start özellikleri' },
        { text: 'Otomasyon kuralları', tooltip: 'Tetikleyici & aksiyon kurguları' },
        { text: 'SLA ve etiket sistemi' },
        { text: 'Gelişmiş raporlama', tooltip: 'Sınırsız özel rapor' },
        { text: 'Webhook & REST API' },
        { text: 'Öncelikli e‑posta desteği' }
      ],
      cta: 'Hemen başla',
      ctaHref: 'mailto:sales@mycrm.com?subject=Growth%20Plan'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      tagline: 'Kurumsal ölçekli organizasyonlar',
      icon: 'shield',
      monthlyPrice: -1,
      yearlyPrice: -1,
      features: [
        { text: 'Sınırsız kullanıcı' },
        { text: 'Tüm Growth özellikleri' },
        { text: 'SSO / SAML entegrasyonu', tooltip: 'Çoklu kimlik doğrulama' },
        { text: 'Özel rol & yetki matriksi' },
        { text: 'Dedike hesap yöneticisi' },
        { text: 'SLA danışmanlığı' },
        { text: '7/24 öncelikli destek' },
        { text: 'Özel entegrasyon geliştirme' }
      ],
      cta: 'Teklif al',
      ctaHref: 'mailto:sales@mycrm.com?subject=Enterprise%20Plan'
    }
  ];

  toggleBilling(): void {
    this.isYearly.update((v) => !v);
  }

  formatPrice(plan: PricingPlan): string {
    const price = this.isYearly() ? plan.yearlyPrice : plan.monthlyPrice;
    if (price === -1) return 'Özel Teklif';
    if (price === 0) return '₺0';
    return `₺${price.toLocaleString('tr-TR')}`;
  }

  getSavings(plan: PricingPlan): number {
    if (plan.monthlyPrice <= 0 || plan.yearlyPrice <= 0) return 0;
    const monthlyCost = plan.monthlyPrice * 12;
    const yearlyCost = plan.yearlyPrice * 12;
    return Math.round(((monthlyCost - yearlyCost) / monthlyCost) * 100);
  }
}
