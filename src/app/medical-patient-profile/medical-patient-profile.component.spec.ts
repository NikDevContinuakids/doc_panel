import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicalPatientProfileComponent } from './medical-patient-profile.component';

describe('MedicalPatientProfileComponent', () => {
  let component: MedicalPatientProfileComponent;
  let fixture: ComponentFixture<MedicalPatientProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MedicalPatientProfileComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MedicalPatientProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
