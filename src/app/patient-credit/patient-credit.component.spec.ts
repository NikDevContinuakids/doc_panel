import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientCreditComponent } from './patient-credit.component';

describe('PatientCreditComponent', () => {
  let component: PatientCreditComponent;
  let fixture: ComponentFixture<PatientCreditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientCreditComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientCreditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
