import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddDoctorPatientServiceComponent } from './add-doctor-patient-service.component';

describe('AddDoctorPatientServiceComponent', () => {
  let component: AddDoctorPatientServiceComponent;
  let fixture: ComponentFixture<AddDoctorPatientServiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddDoctorPatientServiceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddDoctorPatientServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
