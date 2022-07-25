import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisitreasonComponent } from './visitreason.component';

describe('VisitreasonComponent', () => {
  let component: VisitreasonComponent;
  let fixture: ComponentFixture<VisitreasonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VisitreasonComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VisitreasonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
