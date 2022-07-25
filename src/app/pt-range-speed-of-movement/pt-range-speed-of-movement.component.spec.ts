import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTRangeSpeedOfMovementComponent } from './pt-range-speed-of-movement.component';

describe('PTRangeSpeedOfMovementComponent', () => {
  let component: PTRangeSpeedOfMovementComponent;
  let fixture: ComponentFixture<PTRangeSpeedOfMovementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PTRangeSpeedOfMovementComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PTRangeSpeedOfMovementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
