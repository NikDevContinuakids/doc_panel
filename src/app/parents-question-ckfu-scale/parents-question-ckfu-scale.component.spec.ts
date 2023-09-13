import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParentsQuestionCkfuScaleComponent } from './parents-question-ckfu-scale.component';

describe('ParentsQuestionCkfuScaleComponent', () => {
  let component: ParentsQuestionCkfuScaleComponent;
  let fixture: ComponentFixture<ParentsQuestionCkfuScaleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ParentsQuestionCkfuScaleComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ParentsQuestionCkfuScaleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
