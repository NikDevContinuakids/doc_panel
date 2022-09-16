import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorSessionProgressComponent } from './doctor-session-progress.component';

describe('DoctorSessionProgressComponent', () => {
  let component: DoctorSessionProgressComponent;
  let fixture: ComponentFixture<DoctorSessionProgressComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DoctorSessionProgressComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DoctorSessionProgressComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
