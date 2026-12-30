import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type Icon3dName =
  | 'bed'
  | 'bell'
  | 'cal'
  | 'cam'
  | 'cash'
  | 'check'
  | 'clock'
  | 'clock-pending'
  | 'doc'
  | 'door'
  | 'floor'
  | 'gear'
  | 'globe'
  | 'guest'
  | 'help'
  | 'id'
  | 'img'
  | 'lock'
  | 'mail'
  | 'mega'
  | 'out'
  | 'pay'
  | 'phone'
  | 'receipt'
  | 'shield'
  | 'sun'
  | 'tool'
  | 'user'
  | 'wallet'
  | 'warn'
  | 'wifi'
  | 'xc';
/**
 * Feature icon from the 3D icon set (design: "Icons v4").
 * Use it for objects (guest, receipt, bell...). Controls (back, chevron, close, plus, refresh, info)
 * stay flat: use <app-icon>. Below 32 px use the line icon, depth turns muddy.
 * It is an <img>, not <ion-icon>, because ion-icon recolours paths.
 */
@Component({
  selector: 'app-icon-3d',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<img
    [src]="src()"
    [style.width.px]="size()"
    [style.height.px]="size()"
    alt=""
    aria-hidden="true"
    class="block shrink-0"
  />`,
})
export class Icon3dComponent {
  readonly name = input.required<Icon3dName>();
  readonly size = input(32);

  protected readonly src = computed(() => `assets/icon/3d/${this.name()}.svg`);
}
