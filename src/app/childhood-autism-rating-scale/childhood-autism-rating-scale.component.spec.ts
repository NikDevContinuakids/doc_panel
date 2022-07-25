import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChildhoodAutismRatingScaleComponent } from './childhood-autism-rating-scale.component';

describe('ChildhoodAutismRatingScaleComponent', () => {
  let component: ChildhoodAutismRatingScaleComponent;
  let fixture: ComponentFixture<ChildhoodAutismRatingScaleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ChildhoodAutismRatingScaleComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChildhoodAutismRatingScaleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
