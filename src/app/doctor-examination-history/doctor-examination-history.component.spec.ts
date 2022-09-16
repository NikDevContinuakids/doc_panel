import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorExaminationHistoryComponent } from './doctor-examination-history.component';

describe('DoctorExaminationHistoryComponent', () => {
  let component: DoctorExaminationHistoryComponent;
  let fixture: ComponentFixture<DoctorExaminationHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DoctorExaminationHistoryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DoctorExaminationHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
