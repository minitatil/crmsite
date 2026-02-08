import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-cookie-consent',
  templateUrl: './cookie-consent.component.html',
  styleUrl: './cookie-consent.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CookieConsentComponent {
  readonly isVisible = signal(false);
  readonly showDetails = signal(false);

  readonly cookieTypes = [
    {
      id: 'necessary',
      name: 'Zorunlu Çerezler',
      description: 'Sitenin çalışması için gerekli, devre dışı bırakılamaz.',
      required: true,
      enabled: signal(true)
    },
    {
      id: 'functional',
      name: 'İşlevsel Çerezler',
      description: 'Tercihlerinizi hatırlamak için kullanılır.',
      required: false,
      enabled: signal(true)
    },
    {
      id: 'analytics',
      name: 'Analitik Çerezler',
      description: 'Site kullanımını analiz etmek için kullanılır.',
      required: false,
      enabled: signal(true)
    },
    {
      id: 'marketing',
      name: 'Pazarlama Çerezleri',
      description: 'Hedefli reklamlar göstermek için kullanılır.',
      required: false,
      enabled: signal(false)
    }
  ];

  ngOnInit(): void {
    // SSR guard: only access localStorage in browser
    if (typeof window !== 'undefined' && window.localStorage) {
      const consent = localStorage.getItem('cookie-consent');
      if (!consent) {
        setTimeout(() => this.isVisible.set(true), 1000);
      }
    }
  }

  toggleDetails(): void {
    this.showDetails.update(v => !v);
  }

  acceptAll(): void {
    this.cookieTypes.forEach(type => {
      if (!type.required) {
        type.enabled.set(true);
      }
    });
    this.savePreferences();
  }

  acceptNecessary(): void {
    this.cookieTypes.forEach(type => {
      if (!type.required) {
        type.enabled.set(false);
      }
    });
    this.savePreferences();
  }

  savePreferences(): void {
    const preferences = this.cookieTypes.reduce((acc, type) => {
      acc[type.id] = type.enabled();
      return acc;
    }, {} as Record<string, boolean>);
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('cookie-consent', JSON.stringify(preferences));
      localStorage.setItem('cookie-consent-date', new Date().toISOString());
    }
    this.isVisible.set(false);
  }

  customizeCookies(): void {
    this.savePreferences();
  }
}
