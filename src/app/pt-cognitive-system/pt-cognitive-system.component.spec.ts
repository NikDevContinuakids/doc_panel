import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTCognitiveSystemComponent } from './pt-cognitive-system.component';

describe('PTCognitiveSystemComponent', () => {
  let component: PTCognitiveSystemComponent;
  let fixture: ComponentFixture<PTCognitiveSystemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PTCognitiveSystemComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PTCognitiveSystemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
