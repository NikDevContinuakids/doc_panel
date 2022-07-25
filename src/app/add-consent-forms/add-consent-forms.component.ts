import { Component, OnInit } from '@angular/core';
import { PatientregistrationService } from '../common/services/patient-registration.service';
import { ActivatedRoute } from '@angular/router';
 
@Component({
  selector: 'app-add-consent-forms',
  templateUrl: './add-consent-forms.component.html',
  styleUrls: ['./add-consent-forms.component.scss']
})
export class AddConsentFormsComponent implements OnInit {
  public forms: any[] = [];
   myFiles: any[] = [];
   formData: any;
   ID: string;
  submitButtonTitle: string;
  constructor(
    private patientService: PatientregistrationService,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.ID = params['PID'];
    });

    this.submitButtonTitle = 'Submit';
    this.getField();
  }

  getField() {
    this.patientService.getConcentForm().subscribe(data => {
      this.forms.push(data['result']);
    });
  }

  onFileChange(event: any) {  
    let fileFormate = '';
    let fileformat = ['pdf'];
    for (var i = 0; i < event.target.files.length; i++) {
      fileFormate = event.target.files[i].name.split('.')[1];
      if (fileformat.includes(fileFormate)) {
        this.myFiles.push(<File>(event.target as HTMLInputElement).files[i]);
      }
    }
  }

  SubmitData(data) { 
     this.formData = new FormData();
    this.formData.append('PID', this.ID);  
    for (var i = 0; i < this.myFiles.length; i++) {
      this.formData.append("files[]", this.myFiles[i],this.myFiles[i].name);  
    }
    this.patientService.addConsentForm(this.formData).subscribe(response => {
      alert(response.msg);
    });
  }
}   

  
 