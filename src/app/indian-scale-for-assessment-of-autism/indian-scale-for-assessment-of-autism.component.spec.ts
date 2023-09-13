import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndianScaleForAssessmentOfAutismComponent } from './indian-scale-for-assessment-of-autism.component';

describe('IndianScaleForAssessmentOfAutismComponent', () => {
  let component: IndianScaleForAssessmentOfAutismComponent;
  let fixture: ComponentFixture<IndianScaleForAssessmentOfAutismComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IndianScaleForAssessmentOfAutismComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IndianScaleForAssessmentOfAutismComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
