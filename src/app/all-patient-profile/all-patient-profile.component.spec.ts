import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AllPatientProfileComponent } from './all-patient-profile.component';

describe('AllPatientProfileComponent', () => {
  let component: AllPatientProfileComponent;
  let fixture: ComponentFixture<AllPatientProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AllPatientProfileComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AllPatientProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
