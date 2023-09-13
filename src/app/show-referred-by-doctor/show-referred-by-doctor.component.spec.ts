import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowReferredByDoctorComponent } from './show-referred-by-doctor.component';

describe('ShowReferredByDoctorComponent', () => {
  let component: ShowReferredByDoctorComponent;
  let fixture: ComponentFixture<ShowReferredByDoctorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ShowReferredByDoctorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ShowReferredByDoctorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
