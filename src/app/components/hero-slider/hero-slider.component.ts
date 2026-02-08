import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  Input,
  PLATFORM_ID,
  signal
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

type Slide = {
  kicker: string;
  title: string;
  desc: string;
  theme: 'pipeline' | 'inbox' | 'analytics';
};

@Component({
  selector: 'app-hero-slider',
  templateUrl: './hero-slider.component.html',
  styleUrl: './hero-slider.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroSliderComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  @Input() ariaLabel = 'Ürün tanıtım slider';
  @Input() autoplayMs = 6500;

  @Input() slides: ReadonlyArray<Slide> = [
    {
      kicker: 'Satış',
      title: 'Pipeline + otomasyon',
      desc: 'Fırsatları sürükle-bırak yönetin. Akıllı görevler ve hatırlatmalarla kapanış hızını artırın.',
      theme: 'pipeline'
    },
    {
      kicker: 'Destek',
      title: 'Omnichannel gelen kutusu',
      desc: 'E-posta, form ve sohbet tek akışta. SLA, etiket ve makrolarla ekibi hızlandırın.',
      theme: 'inbox'
    },
    {
      kicker: 'Analitik',
      title: 'Gerçek zamanlı raporlar',
      desc: 'Dönüşüm oranı, kaynak performansı ve ekip verimliliğini tek dashboard’da izleyin.',
      theme: 'analytics'
    }
  ];

  readonly index = signal(0);
  readonly paused = signal(false);

  private autoplayHandle: number | null = null;
  private touchStartX: number | null = null;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.startAutoplay();
    this.destroyRef.onDestroy(() => this.stopAutoplay());
  }

  onPointerEnter(): void {
    this.paused.set(true);
    this.stopAutoplay();
  }

  onPointerLeave(): void {
    this.paused.set(false);
    this.startAutoplay();
  }

  prev(): void {
    const n = this.slides.length;
    if (n === 0) return;
    this.index.set((this.index() - 1 + n) % n);
  }

  next(): void {
    const n = this.slides.length;
    if (n === 0) return;
    this.index.set((this.index() + 1) % n);
  }

  go(i: number): void {
    const n = this.slides.length;
    if (n === 0) return;
    const clamped = ((i % n) + n) % n;
    this.index.set(clamped);
  }

  onKeydown(e: KeyboardEvent): void {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      this.prev();
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      this.next();
    }
  }

  onTouchStart(e: TouchEvent): void {
    if (e.touches.length !== 1) return;
    this.touchStartX = e.touches[0]!.clientX;
  }

  onTouchEnd(e: TouchEvent): void {
    const startX = this.touchStartX;
    this.touchStartX = null;
    if (startX == null) return;

    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - startX;
    const threshold = 38;
    if (Math.abs(dx) < threshold) return;

    if (dx > 0) this.prev();
    else this.next();
  }

  private startAutoplay(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (this.autoplayMs <= 0) return;
    if (this.autoplayHandle != null) return;

    this.autoplayHandle = window.setInterval(() => {
      if (!this.paused()) this.next();
    }, this.autoplayMs);
  }

  private stopAutoplay(): void {
    if (this.autoplayHandle == null) return;
    window.clearInterval(this.autoplayHandle);
    this.autoplayHandle = null;
  }
}
