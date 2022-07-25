import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContinuaKidsDevelopmentScreeningAssessmentComponent } from './continua-kids-development-screening-assessment.component';

describe('ContinuaKidsDevelopmentScreeningAssessmentComponent', () => {
  let component: ContinuaKidsDevelopmentScreeningAssessmentComponent;
  let fixture: ComponentFixture<ContinuaKidsDevelopmentScreeningAssessmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ContinuaKidsDevelopmentScreeningAssessmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ContinuaKidsDevelopmentScreeningAssessmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
