import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicCategoryformBuilderComponent } from './dynamic-categoryform-builder.component';

describe('DynamicCategoryformBuilderComponent', () => {
  let component: DynamicCategoryformBuilderComponent;
  let fixture: ComponentFixture<DynamicCategoryformBuilderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DynamicCategoryformBuilderComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicCategoryformBuilderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
