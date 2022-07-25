import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VitalsExamComponent } from './vitals-exam.component';

describe('VitalsExamComponent', () => {
  let component: VitalsExamComponent;
  let fixture: ComponentFixture<VitalsExamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VitalsExamComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VitalsExamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
