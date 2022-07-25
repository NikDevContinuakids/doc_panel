import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecialEdAssessmentTwoYearsComponent } from './special-ed-assessment-two-years.component';

describe('SpecialEdAssessmentTwoYearsComponent', () => {
  let component: SpecialEdAssessmentTwoYearsComponent;
  let fixture: ComponentFixture<SpecialEdAssessmentTwoYearsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SpecialEdAssessmentTwoYearsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SpecialEdAssessmentTwoYearsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
