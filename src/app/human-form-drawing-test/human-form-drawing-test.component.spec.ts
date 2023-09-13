import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HumanFormDrawingTestComponent } from './human-form-drawing-test.component';

describe('HumanFormDrawingTestComponent', () => {
  let component: HumanFormDrawingTestComponent;
  let fixture: ComponentFixture<HumanFormDrawingTestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HumanFormDrawingTestComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HumanFormDrawingTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
