import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientDevelopmentalHistoryComponent } from './patient-developmental-history.component';

describe('PatientDevelopmentalHistoryComponent', () => {
  let component: PatientDevelopmentalHistoryComponent;
  let fixture: ComponentFixture<PatientDevelopmentalHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientDevelopmentalHistoryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientDevelopmentalHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
