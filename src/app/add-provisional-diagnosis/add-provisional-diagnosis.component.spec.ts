import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddProvisionalDiagnosisComponent } from './add-provisional-diagnosis.component';

describe('AddProvisionalDiagnosisComponent', () => {
  let component: AddProvisionalDiagnosisComponent;
  let fixture: ComponentFixture<AddProvisionalDiagnosisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AddProvisionalDiagnosisComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddProvisionalDiagnosisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
