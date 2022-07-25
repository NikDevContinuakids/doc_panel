import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTNeurometerSystemComponent } from './pt-neurometer-system.component';

describe('PTNeurometerSystemComponent', () => {
  let component: PTNeurometerSystemComponent;
  let fixture: ComponentFixture<PTNeurometerSystemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PTNeurometerSystemComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PTNeurometerSystemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
