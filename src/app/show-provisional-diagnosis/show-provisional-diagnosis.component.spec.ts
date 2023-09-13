import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShowProvisionalDiagnosisComponent } from './show-provisional-diagnosis.component';

describe('ShowProvisionalDiagnosisComponent', () => {
  let component: ShowProvisionalDiagnosisComponent;
  let fixture: ComponentFixture<ShowProvisionalDiagnosisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ShowProvisionalDiagnosisComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ShowProvisionalDiagnosisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
