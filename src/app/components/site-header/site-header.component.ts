import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

export type SiteNavItem = { label: string; href: string };

@Component({
  selector: 'app-site-header',
  imports: [RouterLink],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SiteHeaderComponent {
  @Input({ required: true }) productName!: string;
  @Input({ required: true }) nav!: ReadonlyArray<SiteNavItem>;
}
