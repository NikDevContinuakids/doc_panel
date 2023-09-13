import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CenterForEpidemiologicalStudiesDepressionScaleForChildrenComponent } from './center-for-epidemiological-studies-depression-scale-for-children.component';

describe('CenterForEpidemiologicalStudiesDepressionScaleForChildrenComponent', () => {
  let component: CenterForEpidemiologicalStudiesDepressionScaleForChildrenComponent;
  let fixture: ComponentFixture<CenterForEpidemiologicalStudiesDepressionScaleForChildrenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CenterForEpidemiologicalStudiesDepressionScaleForChildrenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CenterForEpidemiologicalStudiesDepressionScaleForChildrenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
