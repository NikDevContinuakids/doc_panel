import { ComponentFixture, TestBed } from '@angular/core/testing';

import { STArticulationSpeechIntelligibilityExamComponent } from './starticulation-speech-intelligibility-exam.component';

describe('STArticulationSpeechIntelligibilityExamComponent', () => {
  let component: STArticulationSpeechIntelligibilityExamComponent;
  let fixture: ComponentFixture<STArticulationSpeechIntelligibilityExamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ STArticulationSpeechIntelligibilityExamComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(STArticulationSpeechIntelligibilityExamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
