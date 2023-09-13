import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorBankDetailsComponent } from './doctor-bank-details.component';

describe('DoctorBankDetailsComponent', () => {
  let component: DoctorBankDetailsComponent;
  let fixture: ComponentFixture<DoctorBankDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DoctorBankDetailsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DoctorBankDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
