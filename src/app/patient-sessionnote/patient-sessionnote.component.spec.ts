import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientSessionnoteComponent } from './patient-sessionnote.component';

describe('PatientSessionnoteComponent', () => {
  let component: PatientSessionnoteComponent;
  let fixture: ComponentFixture<PatientSessionnoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientSessionnoteComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientSessionnoteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
