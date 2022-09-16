import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InventoryEquipmentsComponent } from './inventory-equipments.component';

describe('InventoryEquipmentsComponent', () => {
  let component: InventoryEquipmentsComponent;
  let fixture: ComponentFixture<InventoryEquipmentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InventoryEquipmentsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InventoryEquipmentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
