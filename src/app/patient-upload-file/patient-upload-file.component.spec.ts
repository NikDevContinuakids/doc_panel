import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientUploadFileComponent } from './patient-upload-file.component';

describe('PatientUploadFileComponent', () => {
  let component: PatientUploadFileComponent;
  let fixture: ComponentFixture<PatientUploadFileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientUploadFileComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientUploadFileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
