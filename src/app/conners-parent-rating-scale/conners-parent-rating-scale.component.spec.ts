import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConnersParentRatingScaleComponent } from './conners-parent-rating-scale.component';

describe('ConnersParentRatingScaleComponent', () => {
  let component: ConnersParentRatingScaleComponent;
  let fixture: ComponentFixture<ConnersParentRatingScaleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConnersParentRatingScaleComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConnersParentRatingScaleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
