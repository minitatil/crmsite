import { ChangeDetectionStrategy, Component, OnInit, Optional, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SiteHeaderComponent } from '../../components/site-header/site-header.component';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';
import { NAV_ITEMS, PRODUCT_NAME } from '../../constants/navigation';
import { SeoService } from '../../services/seo.service';

type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: string;
  message: string;
};

export type ContactInfo = {
  icon: string;
  label: string;
  value: string;
  href?: string;
};

export type SocialLink = {
  name: string;
  icon: string;
  href: string;
};


@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule, SiteHeaderComponent, SiteFooterComponent],
  templateUrl: './contact.page.html',
  styleUrl: './contact.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})

export class ContactPage implements OnInit {
  readonly productName = PRODUCT_NAME;
  readonly nav = NAV_ITEMS;

  constructor(@Optional() private seo: SeoService | null) {}

  ngOnInit(): void {
    this.seo?.setSeoData({
      title: 'İletişim',
      description: 'Satix360 ile iletişime geçin. Demo talep edin, sorularınızı sorun. Satış ve destek ekibimiz size yardımcı olmak için hazır.',
      keywords: 'CRM iletişim, demo talebi, satış destek, CRM soru, müşteri hizmetleri',
      url: '/iletisim',
      type: 'website'
    });
  }

  readonly formData = signal<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });

  readonly isSubmitting = signal(false);
  readonly submitSuccess = signal(false);
  readonly submitError = signal('');

  readonly contactInfo: ContactInfo[] = [
    {
      icon: 'location',
      label: 'Adres',
      value: 'Maslak Mah. Ahi Evran Cad. No:4 Sarıyer, İstanbul'
    },
    {
      icon: 'phone',
      label: 'Telefon',
      value: '+90 (212) 555 0123',
      href: 'tel:+902125550123'
    },
    {
      icon: 'email',
      label: 'E-posta',
      value: 'hello@mycrm.com',
      href: 'mailto:hello@mycrm.com'
    },
    {
      icon: 'time',
      label: 'Çalışma Saatleri',
      value: 'Pazartesi - Cuma: 09:00 - 18:00'
    }
  ];

  readonly socialLinks: SocialLink[] = [
    { name: 'GitHub', icon: 'github', href: 'https://github.com' },
    { name: 'Twitter', icon: 'twitter', href: 'https://twitter.com' },
    { name: 'LinkedIn', icon: 'linkedin', href: 'https://linkedin.com' },
    { name: 'YouTube', icon: 'youtube', href: 'https://youtube.com' }
  ];

  updateField(field: keyof ContactFormData, value: string): void {
    this.formData.update((data) => ({ ...data, [field]: value }));
  }

  async onSubmit(event: Event): Promise<void> {
    event.preventDefault();

    this.isSubmitting.set(true);
    this.submitError.set('');
    this.submitSuccess.set(false);

    try {
      // Simulated API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Success
      this.submitSuccess.set(true);
      this.formData.set({
        name: '',
        email: '',
        phone: '',
        company: '',
        subject: '',
        message: ''
      });

      // Auto-hide success message after 5 seconds
      setTimeout(() => this.submitSuccess.set(false), 5000);
    } catch (error) {
      this.submitError.set('Bir hata oluştu. Lütfen tekrar deneyin.');
    } finally {
      this.isSubmitting.set(false);
    }
  }
}
