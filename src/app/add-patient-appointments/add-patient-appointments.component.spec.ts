import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddPatientAppointmentsComponent } from './add-patient-appointments.component';

describe('AddPatientAppointmentsComponent', () => {
  let component: AddPatientAppointmentsComponent;
  let fixture: ComponentFixture<AddPatientAppointmentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddPatientAppointmentsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddPatientAppointmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
