import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PresentPackageComponent } from './present-package.component';

describe('PresentPackageComponent', () => {
  let component: PresentPackageComponent;
  let fixture: ComponentFixture<PresentPackageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PresentPackageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PresentPackageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
