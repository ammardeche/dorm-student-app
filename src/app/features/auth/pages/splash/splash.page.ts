import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { IonContent } from '@ionic/angular';
import { forkJoin, interval, map, of, take, timer } from 'rxjs';
@Component({
  selector: 'app-splash',
  templateUrl: './splash.page.html',
  styleUrl: './splash.page.scss',
  imports: [IonContent],
})
<<<<<<< HEAD
export class SplashPage implements OnInit {
  private readonly lineMs = 1700;
  protected readonly taglines = [
    'Your room, rent and dorm life in one place',
    'Pay rent, invite guests, report problems',
  ];
  private readonly index = signal(0);
  protected readonly tagline = computed(() => this.taglines[this.index()]);
  protected readonly isLastLine = computed(() => this.index() === this.taglines.length - 1);

  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    // 2. Change the tagline: one tick per line change, then the stream completes
    interval(this.lineMs)
      .pipe(take(this.taglines.length - 1), takeUntilDestroyed(this.destroyRef))
      .subscribe((i) => this.index.set(i + 1));
    const minTime$ = timer(1600);

    const token$ = of(localStorage.getItem('token'));

    // forkJoin it takes them both and wait for them till they seccussed together
    // so minTime
    forkJoin([minTime$, token$])
      .pipe(
        map(([, token]) => (token ? '/tabs/home' : '/login')),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((url) => this.router.navigateByUrl(url, { replaceUrl: true }));
  }
=======
export class SplashPage {
  // TODO (you, RxJS): wait for BOTH the minimum time (animation) and the session check,
  // then navigate with replaceUrl: true. Hint: timer() + forkJoin() + takeUntilDestroyed().
>>>>>>> 3d0b6680a6055ef7d80a4b34466d53e9632de99d
}
