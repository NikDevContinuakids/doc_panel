import { Component, OnInit } from '@angular/core';
import { PatientregistrationService } from '../common/services/patient-registration.service';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { NgToastService } from 'ng-angular-popup';

@Component({
  selector: 'app-patient-files-upload',
  templateUrl: './patient-files-upload.component.html',
  styleUrls: ['./patient-files-upload.component.scss']
})
export class PatientFilesUploadComponent implements OnInit {
  
  public forms: any[] = [];
   myFiles: any[] = [];
   formData: any;
   PID: string;
  submitButtonTitle: string;
  
  constructor(
    private patientService: PatientregistrationService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.PID = params['PID'];
    });

    this.submitButtonTitle = 'Submit';
    this.getField();
  }

  getField() {
    this.patientService.getUploadForm().subscribe(data => {
      this.forms.push(data['result']);
    });
  }

  onFileChange(event: any) {  
    debugger;
    let fileFormate = '';
    let fileformat = ['csv','xls', 'xlsx','pdf','jpg','jpeg','gif'];
    for (var i = 0; i < event.target.files.length; i++) {
      fileFormate = event.target.files[i].name.split('.')[1];
      if (fileformat.includes(fileFormate)) {
        this.myFiles.push(<File>(event.target as HTMLInputElement).files[i]);
      }
    }
  }

  SubmitData(data) { 
    debugger
    //alert(JSON.stringify(data));
    //alert(this.myFiles.length);   
     this.formData = new FormData();
    this.formData.append('PID', this.PID);  
    for (var i = 0; i < this.myFiles.length; i++) {
      this.formData.append("files[]", this.myFiles[i],this.myFiles[i].name);  
    }
   // alert(this.formData);
    this.patientService.addPatientFile(this.formData).subscribe(response => {
      // alert(response.msg);
      if(response.msg){
        this.toast.success({detail:"Success",summary:response.msg,duration:ApiService.PopupTimeout});
      }else{
        this.toast.error({detail:"Error Message",summary:response.err,duration:ApiService.PopupTimeout});
      }
    });
  }

}   

  
