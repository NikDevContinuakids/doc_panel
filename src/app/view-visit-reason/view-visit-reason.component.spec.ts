import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewVisitReasonComponent } from './view-visit-reason.component';

describe('ViewVisitReasonComponent', () => {
  let component: ViewVisitReasonComponent;
  let fixture: ComponentFixture<ViewVisitReasonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewVisitReasonComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewVisitReasonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
