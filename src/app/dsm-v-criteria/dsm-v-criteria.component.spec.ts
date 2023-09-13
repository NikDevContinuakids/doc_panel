import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DSMVCriteriaComponent } from './dsm-v-criteria.component';

describe('DSMVCriteriaComponent', () => {
  let component: DSMVCriteriaComponent;
  let fixture: ComponentFixture<DSMVCriteriaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DSMVCriteriaComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DSMVCriteriaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
