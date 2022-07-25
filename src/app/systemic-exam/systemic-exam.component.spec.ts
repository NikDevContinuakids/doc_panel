import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SystemicExamComponent } from './systemic-exam.component';

describe('SystemicExamComponent', () => {
  let component: SystemicExamComponent;
  let fixture: ComponentFixture<SystemicExamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SystemicExamComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SystemicExamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
