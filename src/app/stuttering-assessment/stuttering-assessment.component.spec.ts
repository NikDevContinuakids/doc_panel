import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StutteringAssessmentComponent } from './stuttering-assessment.component';

describe('StutteringAssessmentComponent', () => {
  let component: StutteringAssessmentComponent;
  let fixture: ComponentFixture<StutteringAssessmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StutteringAssessmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(StutteringAssessmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
