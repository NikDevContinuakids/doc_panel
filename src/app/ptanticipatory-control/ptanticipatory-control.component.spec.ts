import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTAnticipatoryControlComponent } from './ptanticipatory-control.component';

describe('PTAnticipatoryControlComponent', () => {
  let component: PTAnticipatoryControlComponent;
  let fixture: ComponentFixture<PTAnticipatoryControlComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PTAnticipatoryControlComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PTAnticipatoryControlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
