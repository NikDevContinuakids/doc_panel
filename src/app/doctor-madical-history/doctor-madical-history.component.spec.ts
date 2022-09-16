import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorMadicalHistoryComponent } from './doctor-madical-history.component';

describe('DoctorMadicalHistoryComponent', () => {
  let component: DoctorMadicalHistoryComponent;
  let fixture: ComponentFixture<DoctorMadicalHistoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DoctorMadicalHistoryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DoctorMadicalHistoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
