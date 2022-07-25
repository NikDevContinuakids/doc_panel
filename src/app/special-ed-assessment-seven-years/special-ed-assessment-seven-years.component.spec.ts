import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpecialEdAssessmentSevenYearsComponent } from './special-ed-assessment-seven-years.component';

describe('SpecialEdAssessmentSevenYearsComponent', () => {
  let component: SpecialEdAssessmentSevenYearsComponent;
  let fixture: ComponentFixture<SpecialEdAssessmentSevenYearsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SpecialEdAssessmentSevenYearsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SpecialEdAssessmentSevenYearsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
