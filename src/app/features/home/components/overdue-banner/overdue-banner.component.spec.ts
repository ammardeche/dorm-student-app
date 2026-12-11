import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { OverdueBannerComponent } from './overdue-banner.component';

describe('OverdueBannerComponent', () => {
  let component: OverdueBannerComponent;
  let fixture: ComponentFixture<OverdueBannerComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(OverdueBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
