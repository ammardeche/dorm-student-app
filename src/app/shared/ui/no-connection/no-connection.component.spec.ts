import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { NoConnectionComponent } from './no-connection.component';

describe('NoConnectionComponent', () => {
  let fixture: ComponentFixture<NoConnectionComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(NoConnectionComponent);
    fixture.componentRef.setInput('title', 'Couldn’t load your payments');
    fixture.detectChanges();
  });

  it('shows the title the page gave', () => {
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Couldn’t load your payments');
  });

  it('emits retry when the user taps "Try again"', () => {
    let taps = 0;
    fixture.componentInstance.retry.subscribe(() => taps++);

    (fixture.nativeElement as HTMLElement).querySelector<HTMLElement>('ion-button')?.click();

    expect(taps).toBe(1);
  });
});
