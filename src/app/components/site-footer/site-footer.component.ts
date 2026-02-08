import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

type FooterLink = { label: string; href: string };
type FooterColumn = { title: string; links: ReadonlyArray<FooterLink> };
type SocialLink = { label: string; href: string; icon: 'github' | 'twitter' | 'linkedin' | 'youtube' };

@Component({
  selector: 'app-site-footer',
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SiteFooterComponent {
  @Input({ required: true }) productName!: string;
  @Input() tagline = 'Modern CRM platformu';

  readonly columns: ReadonlyArray<FooterColumn> = [
    {
      title: 'Ürün',
      links: [
        { label: 'Çözümler', href: '/cozumler' },
        { label: 'Fiyatlandırma', href: '/fiyatlandirma' },
        { label: 'Referanslar', href: '/referanslar' },
        { label: 'SSS', href: '/sss' }
      ]
    },
    {
      title: 'Şirket',
      links: [
        { label: 'Hakkımızda', href: '/hakkimizda' },
        { label: 'Haberler', href: '/haberler' },
        { label: 'İletişim', href: '/iletisim' }
      ]
    },
    {
      title: 'Yasal',
      links: [
        { label: 'Gizlilik', href: '/gizlilik' },
        { label: 'Çerez Politikası', href: '/gizlilik#cerez' }
      ]
    }
  ];

  readonly socials: ReadonlyArray<SocialLink> = [
    { label: 'GitHub', href: 'https://github.com', icon: 'github' },
    { label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
    { label: 'YouTube', href: 'https://youtube.com', icon: 'youtube' }
  ];

  readonly currentYear = new Date().getFullYear();
}
