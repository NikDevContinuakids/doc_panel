import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorPatientServiceComponent } from './doctor-patient-service.component';

describe('DoctorPatientServiceComponent', () => {
  let component: DoctorPatientServiceComponent;
  let fixture: ComponentFixture<DoctorPatientServiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DoctorPatientServiceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DoctorPatientServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
