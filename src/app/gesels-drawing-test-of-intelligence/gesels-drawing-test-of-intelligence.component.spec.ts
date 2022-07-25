import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeselsDrawingTestOfIntelligenceComponent } from './gesels-drawing-test-of-intelligence.component';

describe('GeselsDrawingTestOfIntelligenceComponent', () => {
  let component: GeselsDrawingTestOfIntelligenceComponent;
  let fixture: ComponentFixture<GeselsDrawingTestOfIntelligenceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GeselsDrawingTestOfIntelligenceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GeselsDrawingTestOfIntelligenceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
