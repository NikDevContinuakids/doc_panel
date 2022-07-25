import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientpasthistoryComponent } from './patientpasthistory.component';

describe('PatientpasthistoryComponent', () => {
  let component: PatientpasthistoryComponent;
  let fixture: ComponentFixture<PatientpasthistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientpasthistoryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientpasthistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
