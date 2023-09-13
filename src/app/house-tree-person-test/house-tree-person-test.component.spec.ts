import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HouseTreePersonTestComponent } from './house-tree-person-test.component';

describe('HouseTreePersonTestComponent', () => {
  let component: HouseTreePersonTestComponent;
  let fixture: ComponentFixture<HouseTreePersonTestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HouseTreePersonTestComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HouseTreePersonTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
