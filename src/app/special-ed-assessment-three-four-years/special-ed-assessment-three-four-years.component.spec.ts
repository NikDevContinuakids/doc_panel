import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecialEdAssessmentThreeFourYearsComponent } from './special-ed-assessment-three-four-years.component';

describe('SpecialEdAssessmentThreeFourYearsComponent', () => {
  let component: SpecialEdAssessmentThreeFourYearsComponent;
  let fixture: ComponentFixture<SpecialEdAssessmentThreeFourYearsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SpecialEdAssessmentThreeFourYearsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SpecialEdAssessmentThreeFourYearsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
