import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackageUsageComponent } from './package-usage.component';

describe('PackageUsageComponent', () => {
  let component: PackageUsageComponent;
  let fixture: ComponentFixture<PackageUsageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PackageUsageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackageUsageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
