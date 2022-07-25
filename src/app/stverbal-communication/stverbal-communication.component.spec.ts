import { ComponentFixture, TestBed } from '@angular/core/testing';

import { STVerbalCommunicationComponent } from './stverbal-communication.component';

describe('STVerbalCommunicationComponent', () => {
  let component: STVerbalCommunicationComponent;
  let fixture: ComponentFixture<STVerbalCommunicationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ STVerbalCommunicationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(STVerbalCommunicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
