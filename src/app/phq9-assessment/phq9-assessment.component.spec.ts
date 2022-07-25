import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PHQ9AssessmentComponent } from './phq9-assessment.component';

describe('PHQ9AssessmentComponent', () => {
  let component: PHQ9AssessmentComponent;
  let fixture: ComponentFixture<PHQ9AssessmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PHQ9AssessmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PHQ9AssessmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
