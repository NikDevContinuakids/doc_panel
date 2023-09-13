import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScreenForChildAnxietyRelatedDisordersComponent } from './screen-for-child-anxiety-related-disorders.component';

describe('ScreenForChildAnxietyRelatedDisordersComponent', () => {
  let component: ScreenForChildAnxietyRelatedDisordersComponent;
  let fixture: ComponentFixture<ScreenForChildAnxietyRelatedDisordersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ScreenForChildAnxietyRelatedDisordersComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ScreenForChildAnxietyRelatedDisordersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
