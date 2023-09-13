import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorReferredByComponent } from './doctor-referred-by.component';

describe('DoctorReferredByComponent', () => {
  let component: DoctorReferredByComponent;
  let fixture: ComponentFixture<DoctorReferredByComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DoctorReferredByComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DoctorReferredByComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
