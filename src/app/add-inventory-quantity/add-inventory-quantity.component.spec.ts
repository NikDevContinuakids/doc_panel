import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddInventoryQuantityComponent } from './add-inventory-quantity.component';

describe('AddInventoryQuantityComponent', () => {
  let component: AddInventoryQuantityComponent;
  let fixture: ComponentFixture<AddInventoryQuantityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddInventoryQuantityComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddInventoryQuantityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
