import { Component, computed, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-avatar',
  templateUrl: './avatar.component.html',
  host: {
    class:
      'flex size-12 shrink-0 items-center justify-center rounded-full bg-app-navy text-base font-bold text-white ring-2 ring-app-accent ring-offset-2 ring-offset-app-canvas',
  },
})
export class AvatarComponent {
  readonly name = input.required<string>();
  // TODO you: "Ahmed Benali" -> "AB" (first letter of each word, max 2)
  protected readonly initials = computed(() => this.name().slice(0, 2).toUpperCase());
}
