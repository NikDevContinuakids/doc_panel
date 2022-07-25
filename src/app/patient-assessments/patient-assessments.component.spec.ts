import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientAssessmentsComponent } from './patient-assessments.component';

describe('PatientAssessmentsComponent', () => {
  let component: PatientAssessmentsComponent;
  let fixture: ComponentFixture<PatientAssessmentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientAssessmentsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientAssessmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
