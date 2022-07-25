import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OTCognitionAndPerceptionSkillsComponent } from './otcognition-and-perception-skills.component';

describe('OTCognitionAndPerceptionSkillsComponent', () => {
  let component: OTCognitionAndPerceptionSkillsComponent;
  let fixture: ComponentFixture<OTCognitionAndPerceptionSkillsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OTCognitionAndPerceptionSkillsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OTCognitionAndPerceptionSkillsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
