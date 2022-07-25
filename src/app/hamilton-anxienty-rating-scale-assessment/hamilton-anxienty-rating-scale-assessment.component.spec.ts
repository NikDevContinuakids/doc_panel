import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HamiltonAnxientyRatingScaleAssessmentComponent } from './hamilton-anxienty-rating-scale-assessment.component';

describe('HamiltonAnxientyRatingScaleAssessmentComponent', () => {
  let component: HamiltonAnxientyRatingScaleAssessmentComponent;
  let fixture: ComponentFixture<HamiltonAnxientyRatingScaleAssessmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HamiltonAnxientyRatingScaleAssessmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HamiltonAnxientyRatingScaleAssessmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
