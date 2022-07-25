import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HamiltonDepressionRatingScaleAssessmentComponent } from './hamilton-depression-rating-scale-assessment.component';

describe('HamiltonDepressionRatingScaleAssessmentComponent', () => {
  let component: HamiltonDepressionRatingScaleAssessmentComponent;
  let fixture: ComponentFixture<HamiltonDepressionRatingScaleAssessmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HamiltonDepressionRatingScaleAssessmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HamiltonDepressionRatingScaleAssessmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
