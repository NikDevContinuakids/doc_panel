import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiagnosticFormulationsComponent } from './diagnostic-formulations.component';

describe('DiagnosticFormulationsComponent', () => {
  let component: DiagnosticFormulationsComponent;
  let fixture: ComponentFixture<DiagnosticFormulationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DiagnosticFormulationsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DiagnosticFormulationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
