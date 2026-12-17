import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { IonContent, IonButton } from '@ionic/angular';

import { StepDotsComponentComponent } from '../../../../shared/ui/step-dots/step-dots-component/step-dots-component.component';

@Component({
  selector: 'app-slides',
  templateUrl: './slides.page.html',
  styleUrls: ['./slides.page.scss'],
  imports: [IonButton, IonContent, CommonModule, FormsModule, StepDotsComponentComponent],
})
export class SlidesPage {
  protected readonly slides = [
    {
      title: 'Your stay and rent, always clear',
      text: 'See your room, check-in dates and every monthly payment. Rent is due on the 15th, and the office can send you a reminder.',
    },
    {
      title: 'Invite a friend for the night',
      text: 'Once a month you can invite one guest for one night. Add their document, and reception checks it when they arrive.',
    },
    {
      title: 'Report a problem, stay in the loop',
      text: 'Send a report with a photo and follow it until it is resolved. News from your building arrives here too.',
    },
  ] as const;

  protected readonly step = signal(0);
  protected readonly slide = computed(() => this.slides[this.step()]);
  protected readonly isLast = computed(() => this.step() == this.slides.length - 1);

  protected next(): void {
    if (this.isLast()) {
      this.finish();
      return;
    }
    this.step.update((s) => s + 1);
  }

  protected back(): void {
    this.step.update((s) => Math.max(0, s - 1));
  }

  protected skip(): void {
    this.finish();
  }

  private finish(): void {
    // later: save the flag onboardingDone = true
    // MVP: after the slides (or Skip) the user goes to the login
    void this.router.navigateByUrl('/login', { replaceUrl: true });
  }

  private readonly router = inject(Router);

  constructor() {}
}
