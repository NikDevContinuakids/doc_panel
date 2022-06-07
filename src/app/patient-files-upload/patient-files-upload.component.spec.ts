import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PatientFilesUploadComponent } from './patient-files-upload.component';

describe('PatientFilesUploadComponent', () => {
  let component: PatientFilesUploadComponent;
  let fixture: ComponentFixture<PatientFilesUploadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PatientFilesUploadComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PatientFilesUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
