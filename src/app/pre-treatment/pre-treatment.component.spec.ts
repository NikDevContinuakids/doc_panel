import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreTreatmentComponent } from './pre-treatment.component';

describe('PreTreatmentComponent', () => {
  let component: PreTreatmentComponent;
  let fixture: ComponentFixture<PreTreatmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PreTreatmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PreTreatmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
