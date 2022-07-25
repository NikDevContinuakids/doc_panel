import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecialEdAssessmentFourYearsComponent } from './special-ed-assessment-four-years.component';

describe('SpecialEdAssessmentFourYearsComponent', () => {
  let component: SpecialEdAssessmentFourYearsComponent;
  let fixture: ComponentFixture<SpecialEdAssessmentFourYearsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SpecialEdAssessmentFourYearsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SpecialEdAssessmentFourYearsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
