import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DSMVCriteriaForADHDComponent } from './dsm-v-criteria-for-adhd.component';

describe('DSMVCriteriaForADHDComponent', () => {
  let component: DSMVCriteriaForADHDComponent;
  let fixture: ComponentFixture<DSMVCriteriaForADHDComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DSMVCriteriaForADHDComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DSMVCriteriaForADHDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
