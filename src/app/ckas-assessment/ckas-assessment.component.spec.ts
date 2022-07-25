import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CKASAssessmentComponent } from './ckas-assessment.component';

describe('CKASAssessmentComponent', () => {
  let component: CKASAssessmentComponent;
  let fixture: ComponentFixture<CKASAssessmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CKASAssessmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CKASAssessmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
