import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpressiveLanguageAssessmentComponent } from './expressive-language-assessment.component';

describe('ExpressiveLanguageAssessmentComponent', () => {
  let component: ExpressiveLanguageAssessmentComponent;
  let fixture: ComponentFixture<ExpressiveLanguageAssessmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExpressiveLanguageAssessmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExpressiveLanguageAssessmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
