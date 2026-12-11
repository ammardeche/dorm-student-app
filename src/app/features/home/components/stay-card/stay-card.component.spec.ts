import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { StayCardComponent } from './stay-card.component';

describe('StayCardComponent', () => {
  let component: StayCardComponent;
  let fixture: ComponentFixture<StayCardComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(StayCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
