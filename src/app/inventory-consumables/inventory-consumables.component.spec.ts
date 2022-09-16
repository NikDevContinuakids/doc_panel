import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InventoryConsumablesComponent } from './inventory-consumables.component';

describe('InventoryConsumablesComponent', () => {
  let component: InventoryConsumablesComponent;
  let fixture: ComponentFixture<InventoryConsumablesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InventoryConsumablesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InventoryConsumablesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
