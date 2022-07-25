import { ComponentFixture, TestBed } from '@angular/core/testing';

import { STOroperipheralExamComponent } from './st-oroperipheral-exam.component';

describe('STOroperipheralExamComponent', () => {
  let component: STOroperipheralExamComponent;
  let fixture: ComponentFixture<STOroperipheralExamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ STOroperipheralExamComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(STOroperipheralExamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
