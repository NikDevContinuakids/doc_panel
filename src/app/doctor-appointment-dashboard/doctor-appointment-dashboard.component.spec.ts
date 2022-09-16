import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorAppointmentDashboardComponent } from './doctor-appointment-dashboard.component';

describe('DoctorAppointmentDashboardComponent', () => {
  let component: DoctorAppointmentDashboardComponent;
  let fixture: ComponentFixture<DoctorAppointmentDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DoctorAppointmentDashboardComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DoctorAppointmentDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
