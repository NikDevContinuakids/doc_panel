import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OTSensoryExamComponent } from './otsensory-exam.component';

describe('OTSensoryExamComponent', () => {
  let component: OTSensoryExamComponent;
  let fixture: ComponentFixture<OTSensoryExamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OTSensoryExamComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OTSensoryExamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
