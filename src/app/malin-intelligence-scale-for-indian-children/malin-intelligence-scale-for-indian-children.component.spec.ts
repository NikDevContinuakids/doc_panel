import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MalinIntelligenceScaleForIndianChildrenComponent } from './malin-intelligence-scale-for-indian-children.component';

describe('MalinIntelligenceScaleForIndianChildrenComponent', () => {
  let component: MalinIntelligenceScaleForIndianChildrenComponent;
  let fixture: ComponentFixture<MalinIntelligenceScaleForIndianChildrenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MalinIntelligenceScaleForIndianChildrenComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MalinIntelligenceScaleForIndianChildrenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
