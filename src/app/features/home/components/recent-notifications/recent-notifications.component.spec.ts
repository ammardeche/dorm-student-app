import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { RecentNotificationsComponent } from './recent-notifications.component';

describe('RecentNotificationsComponent', () => {
  let component: RecentNotificationsComponent;
  let fixture: ComponentFixture<RecentNotificationsComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RecentNotificationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
