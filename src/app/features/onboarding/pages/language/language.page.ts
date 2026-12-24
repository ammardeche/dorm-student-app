import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonContent, IonButton } from '@ionic/angular';

import { FlagComponent } from '../../../../shared/ui/flag/flag.component';

type Lang = 'pl' | 'en';

const TEXTS = {
  pl: {
    title: 'Wybierz język aplikacji',
    alt: 'Choose your app language',
    sub: 'Dotyczy wszystkich ekranów. Możesz go zmienić w każdej chwili w Ustawieniach.',
    cta: 'Kontynuuj po polsku',
    rec: 'Język telefonu',
  },
  en: {
    title: 'Choose your app language',
    alt: 'Wybierz język aplikacji',
    sub: 'Applies to every screen. You can change it anytime in Settings.',
    cta: 'Continue in English',
    rec: 'Phone language',
  },
} as const;

@Component({
  selector: 'app-language',
  templateUrl: './language.page.html',
  styleUrls: ['./language.page.scss'],
  imports: [IonButton, IonContent, FlagComponent, CommonModule, FormsModule, RouterLink],
})
export class LanguagePage {
  constructor() {}

  // TODO (you): read the real phone language, not a fixed value.
  protected readonly deviceLang: Lang = 'pl';
  private readonly router = inject(Router);

  protected readonly options = [
    { id: 'pl', name: 'Polski', note: 'Polish' },
    { id: 'en', name: 'English', note: 'Angielski' },
  ] as const;

  protected readonly selected = signal<Lang>(this.deviceLang);
  protected readonly t = computed(() => TEXTS[this.selected()]);

  protected select(lang: Lang): void {
    this.selected.set(lang);
  }

  protected confirm(): void {
    // ... your other work here (save language, etc.)
    // MVP: next screen of the onboarding
    void this.router.navigateByUrl('/slides', { replaceUrl: true });
  }
}
