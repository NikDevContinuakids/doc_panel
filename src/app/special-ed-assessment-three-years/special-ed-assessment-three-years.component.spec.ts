import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecialEdAssessmentThreeYearsComponent } from './special-ed-assessment-three-years.component';

describe('SpecialEdAssessmentThreeYearsComponent', () => {
  let component: SpecialEdAssessmentThreeYearsComponent;
  let fixture: ComponentFixture<SpecialEdAssessmentThreeYearsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SpecialEdAssessmentThreeYearsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SpecialEdAssessmentThreeYearsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
