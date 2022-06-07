import { Component, OnInit } from '@angular/core';
import { PatientregistrationService } from '../common/services/patient-registration.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-patient-files-upload',
  templateUrl: './patient-files-upload.component.html',
  styleUrls: ['./patient-files-upload.component.scss']
})
export class PatientFilesUploadComponent implements OnInit {
  public forms: any[] = [];
  myFiles: string[] = [];
  submitButtonTitle: string;
  constructor(
    private patientService: PatientregistrationService,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.submitButtonTitle = 'Submit';
    this.getField();
  }

  getField() {
    this.patientService.getUploadForm().subscribe(data => {
      this.forms.push(data['result']);
    });
  }

  onFileChange(event: any) {  
    for (var i = 0; i < event.target.files.length; i++) {
      this.myFiles.push(event.target.files[i]);
      //alert(event.target.files[i]);
    }
  }

  SubmitData(data) {
    const formData = new FormData();
    for (var i = 0; i < this.myFiles.length; i++) {
      formData.append("file[]", this.myFiles[i]);
    }
    //alert(formData);
    this.patientService.addPatientFile(formData).subscribe(response => {
      alert(response.msg);
    });
  }
}

  