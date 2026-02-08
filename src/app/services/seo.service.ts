import { Injectable, Inject, PLATFORM_ID, Optional } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

export interface SeoData {
  title: string;
  description: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  robots?: string;
  structuredData?: any;
}

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private readonly isBrowser: boolean;
  private readonly baseUrl = 'https://satix360.com';
  private readonly defaultImage = 'https://satix360.com/assets/og-image.jpg';
  private readonly siteName = 'Satix360';

  constructor(
    @Optional() private meta: Meta | null,
    @Optional() private title: Title | null,
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  setSeoData(data: SeoData): void {
    if (!this.meta || !this.title) return;

    const fullTitle = data.title ? `${data.title} | ${this.siteName}` : this.siteName;
    const image = data.image || this.defaultImage;
    const url = data.url ? `${this.baseUrl}${data.url}` : this.baseUrl;
    const type = data.type || 'website';

    // Title
    this.title.setTitle(fullTitle);

    // Standard Meta Tags
    this.meta.updateTag({ name: 'description', content: data.description });

    if (data.keywords) {
      this.meta.updateTag({ name: 'keywords', content: data.keywords });
    }

    if (data.author) {
      this.meta.updateTag({ name: 'author', content: data.author });
    }

    this.meta.updateTag({ name: 'robots', content: data.robots || 'index, follow' });

    // Open Graph Tags
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: data.description });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:type', content: type });
    this.meta.updateTag({ property: 'og:site_name', content: this.siteName });

    if (data.publishedTime) {
      this.meta.updateTag({ property: 'article:published_time', content: data.publishedTime });
    }

    if (data.modifiedTime) {
      this.meta.updateTag({ property: 'article:modified_time', content: data.modifiedTime });
    }

    // Twitter Card Tags
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: fullTitle });
    this.meta.updateTag({ name: 'twitter:description', content: data.description });
    this.meta.updateTag({ name: 'twitter:image', content: image });
    this.meta.updateTag({ name: 'twitter:site', content: '@satix360' });

    // Canonical URL
    this.setCanonicalUrl(url);

    // Structured Data
    if (data.structuredData) {
      this.setStructuredData(data.structuredData);
    }
  }

  private setCanonicalUrl(url: string): void {
    if (!this.isBrowser) return;

    let link: HTMLLinkElement | null = this.document.querySelector('link[rel="canonical"]');

    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }

    link.setAttribute('href', url);
  }

  private setStructuredData(data: any, id?: string): void {
    if (!this.isBrowser) return;

    const scriptId = id || 'structured-data-main';

    // Remove existing script with same ID
    let script: HTMLScriptElement | null = this.document.getElementById(scriptId) as HTMLScriptElement;
    if (script) {
      script.remove();
    }

    // Create new script
    script = this.document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.text = JSON.stringify(data);
    this.document.head.appendChild(script);
  }

  setOrganizationSchema(): void {
    if (!this.isBrowser) return;

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      'name': 'Satix360',
      'url': this.baseUrl,
      'logo': `${this.baseUrl}/assets/logo.png`,
      'description': 'Modern CRM ve satış yönetim platformu. Satış, müşteri destek ve süreçlerinizi tek panelden yönetin.',
      'address': {
        '@type': 'PostalAddress',
        'addressCountry': 'TR'
      },
      'contactPoint': {
        '@type': 'ContactPoint',
        'contactType': 'customer service',
        'email': 'info@satix360.com',
        'availableLanguage': ['Turkish', 'English']
      },
      'sameAs': [
        'https://twitter.com/satix360',
        'https://linkedin.com/company/satix360',
        'https://github.com/satix360'
      ]
    };

    this.setStructuredData(schema, 'structured-data-organization');
  }

  setProductSchema(product: { name: string; description: string; price?: string }): void {
    if (!this.isBrowser) return;

    const offers = product.price ? {
      '@type': 'Offer',
      'price': product.price,
      'priceCurrency': 'TRY',
      'availability': 'https://schema.org/InStock',
      'url': this.baseUrl
    } : undefined;

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      'name': product.name,
      'description': product.description,
      'brand': {
        '@type': 'Brand',
        'name': 'Satix360'
      },
      ...(offers && { 'offers': offers })
    };

    this.setStructuredData(schema, 'structured-data-product');
  }

  setArticleSchema(article: {
    title: string;
    description: string;
    image: string;
    author: string;
    publishedDate: string;
    modifiedDate?: string;
  }): void {
    if (!this.isBrowser) return;

    // Convert Turkish date to ISO if needed
    const convertToISO = (dateStr: string): string => {
      // Eğer zaten ISO formatındaysa olduğu gibi dön
      if (dateStr.match(/^\d{4}-\d{2}-\d{2}/)) return dateStr;

      // Türkçe tarih formatını ISO'ya çevir (basit yaklaşım)
      const months: { [key: string]: string } = {
        'Ocak': '01', 'Şubat': '02', 'Mart': '03',
        'Nisan': '04', 'Mayıs': '05', 'Haziran': '06', 'Temmuz': '07',
        'Ağustos': '08', 'Eylül': '09', 'Ekim': '10', 'Kasım': '11', 'Aralık': '12'
      };

      const parts = dateStr.split(' ');
      if (parts.length >= 3) {
        const day = parts[0].padStart(2, '0');
        const month = months[parts[1]] || '01';
        const year = parts[2];
        return `${year}-${month}-${day}T00:00:00Z`;
      }

      return new Date().toISOString();
    };

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      'headline': article.title,
      'description': article.description,
      'image': article.image,
      'author': {
        '@type': 'Person',
        'name': article.author
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'Satix360',
        'logo': {
          '@type': 'ImageObject',
          'url': `${this.baseUrl}/assets/logo.png`
        }
      },
      'datePublished': convertToISO(article.publishedDate),
      'dateModified': article.modifiedDate ? convertToISO(article.modifiedDate) : convertToISO(article.publishedDate)
    };

    this.setStructuredData(schema, 'structured-data-article');
  }

  setFAQSchema(faqs: Array<{ question: string; answer: string }>): void {
    if (!this.isBrowser) return;

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': faqs.map(faq => ({
        '@type': 'Question',
        'name': faq.question,
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': faq.answer
        }
      }))
    };

    this.setStructuredData(schema, 'structured-data-faq');
  }

  setBreadcrumbSchema(breadcrumbs: Array<{ name: string; url: string }>): void {
    if (!this.isBrowser) return;

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': breadcrumbs.map((item, index) => ({
        '@type': 'ListItem',
        'position': index + 1,
        'name': item.name,
        'item': `${this.baseUrl}${item.url}`
      }))
    };

    this.setStructuredData(schema, 'structured-data-breadcrumb');
  }
}
