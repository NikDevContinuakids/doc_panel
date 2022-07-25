import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OTEquilibriumCoOrdinationExamComponent } from './otequilibrium-co-ordination-exam.component';

describe('OTEquilibriumCoOrdinationExamComponent', () => {
  let component: OTEquilibriumCoOrdinationExamComponent;
  let fixture: ComponentFixture<OTEquilibriumCoOrdinationExamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OTEquilibriumCoOrdinationExamComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OTEquilibriumCoOrdinationExamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
