import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTStabilityMobilityComponent } from './pt-stability-mobility.component';

describe('PTStabilityMobilityComponent', () => {
  let component: PTStabilityMobilityComponent;
  let fixture: ComponentFixture<PTStabilityMobilityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PTStabilityMobilityComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PTStabilityMobilityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
