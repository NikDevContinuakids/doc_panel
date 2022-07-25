import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OTNonEquilibriumCoordinationExamComponent } from './otnon-equilibrium-coordination-exam.component';

describe('OTNonEquilibriumCoordinationExamComponent', () => {
  let component: OTNonEquilibriumCoordinationExamComponent;
  let fixture: ComponentFixture<OTNonEquilibriumCoordinationExamComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OTNonEquilibriumCoordinationExamComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OTNonEquilibriumCoordinationExamComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
