import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorPracticeDetailsComponent } from './doctor-practice-details.component';

describe('DoctorPracticeDetailsComponent', () => {
  let component: DoctorPracticeDetailsComponent;
  let fixture: ComponentFixture<DoctorPracticeDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DoctorPracticeDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DoctorPracticeDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
