import { ComponentFixture, TestBed } from '@angular/core/testing';

import { STArticulationVoiceExamComponent } from './starticulation-voice-exam.component';

describe('STArticulationVoiceExamComponent', () => {
  let component: STArticulationVoiceExamComponent;
  let fixture: ComponentFixture<STArticulationVoiceExamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ STArticulationVoiceExamComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(STArticulationVoiceExamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
