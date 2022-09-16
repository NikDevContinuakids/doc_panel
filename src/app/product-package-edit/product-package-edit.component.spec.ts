import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductPackageEditComponent } from './product-package-edit.component';

describe('ProductPackageEditComponent', () => {
  let component: ProductPackageEditComponent;
  let fixture: ComponentFixture<ProductPackageEditComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductPackageEditComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductPackageEditComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
