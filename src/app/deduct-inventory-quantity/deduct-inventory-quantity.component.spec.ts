import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeductInventoryQuantityComponent } from './deduct-inventory-quantity.component';

describe('DeductInventoryQuantityComponent', () => {
  let component: DeductInventoryQuantityComponent;
  let fixture: ComponentFixture<DeductInventoryQuantityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DeductInventoryQuantityComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeductInventoryQuantityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
