import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PTFunctionalLimitationsComponent } from './ptfunctional-limitations.component';

describe('PTFunctionalLimitationsComponent', () => {
  let component: PTFunctionalLimitationsComponent;
  let fixture: ComponentFixture<PTFunctionalLimitationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PTFunctionalLimitationsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PTFunctionalLimitationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
