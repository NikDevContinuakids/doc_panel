import { ComponentFixture, TestBed } from '@angular/core/testing';

import { STNonVerbalCommunicationComponent } from './stnon-verbal-communication.component';

describe('STNonVerbalCommunicationComponent', () => {
  let component: STNonVerbalCommunicationComponent;
  let fixture: ComponentFixture<STNonVerbalCommunicationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ STNonVerbalCommunicationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(STNonVerbalCommunicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
