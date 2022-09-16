import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductPackageViewComponent } from './product-package-view.component';

describe('ProductPackageViewComponent', () => {
  let component: ProductPackageViewComponent;
  let fixture: ComponentFixture<ProductPackageViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProductPackageViewComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProductPackageViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
