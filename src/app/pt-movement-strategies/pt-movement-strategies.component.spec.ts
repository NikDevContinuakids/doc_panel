import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTMovementStrategiesComponent } from './pt-movement-strategies.component';

describe('PTMovementStrategiesComponent', () => {
  let component: PTMovementStrategiesComponent;
  let fixture: ComponentFixture<PTMovementStrategiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PTMovementStrategiesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PTMovementStrategiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
