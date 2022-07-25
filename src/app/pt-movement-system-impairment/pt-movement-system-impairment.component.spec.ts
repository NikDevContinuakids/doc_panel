import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PtMovementSystemImpairmentComponent } from './pt-movement-system-impairment.component';

describe('PtMovementSystemImpairmentComponent', () => {
  let component: PtMovementSystemImpairmentComponent;
  let fixture: ComponentFixture<PtMovementSystemImpairmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PtMovementSystemImpairmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PtMovementSystemImpairmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
