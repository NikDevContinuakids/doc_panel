import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DSMVCriteriaForASDComponent } from './dsm-v-criteria-for-asd.component';

describe('DSMVCriteriaForASDComponent', () => {
  let component: DSMVCriteriaForASDComponent;
  let fixture: ComponentFixture<DSMVCriteriaForASDComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DSMVCriteriaForASDComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DSMVCriteriaForASDComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
