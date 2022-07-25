import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReceptiveLanguageAssessmentComponent } from './receptive-language-assessment.component';

describe('ReceptiveLanguageAssessmentComponent', () => {
  let component: ReceptiveLanguageAssessmentComponent;
  let fixture: ComponentFixture<ReceptiveLanguageAssessmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReceptiveLanguageAssessmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReceptiveLanguageAssessmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
