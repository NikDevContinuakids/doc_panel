import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpeechDevelopmentHistoryComponent } from './speech-development-history.component';

describe('SpeechDevelopmentHistoryComponent', () => {
  let component: SpeechDevelopmentHistoryComponent;
  let fixture: ComponentFixture<SpeechDevelopmentHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SpeechDevelopmentHistoryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SpeechDevelopmentHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
