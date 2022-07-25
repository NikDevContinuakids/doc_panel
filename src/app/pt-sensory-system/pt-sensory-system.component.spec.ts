import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTSensorySystemComponent } from './pt-sensory-system.component';

describe('PTSensorySystemComponent', () => {
  let component: PTSensorySystemComponent;
  let fixture: ComponentFixture<PTSensorySystemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PTSensorySystemComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PTSensorySystemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
