import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientBirthHistoryComponent } from './patient-birth-history.component';

describe('PatientBirthHistoryComponent', () => {
  let component: PatientBirthHistoryComponent;
  let fixture: ComponentFixture<PatientBirthHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientBirthHistoryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientBirthHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
