import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProvisionalDiagnosisFormComponent } from './provisional-diagnosis-form.component';

describe('ProvisionalDiagnosisFormComponent', () => {
  let component: ProvisionalDiagnosisFormComponent;
  let fixture: ComponentFixture<ProvisionalDiagnosisFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProvisionalDiagnosisFormComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ProvisionalDiagnosisFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
