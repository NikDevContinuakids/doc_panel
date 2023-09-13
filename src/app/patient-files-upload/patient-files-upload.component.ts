import { Component, OnInit } from '@angular/core';
import { PatientregistrationService } from '../common/services/patient-registration.service';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { NgToastService } from 'ng-angular-popup';
import { FormControl, FormGroup } from '@angular/forms';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-patient-files-upload',
  templateUrl: './patient-files-upload.component.html',
  styleUrls: ['./patient-files-upload.component.scss']
})
export class PatientFilesUploadComponent implements OnInit {

  public forms: any[] = [];
   myFiles: any[] = [];
   myFiles2: any[] = [];
   formData: any;
   formData2: any;
   PID: string;
   AID;
   form2:FormGroup
  submitButtonTitle: string;

  constructor(
    private patientService: PatientregistrationService,
    private histService:historyService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ) {
    this.form2=new FormGroup({
      file:new FormControl('')
    })
   }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.PID = params['PID'];
      this.AID = params['AID'];
    });

    this.submitButtonTitle = 'Submit';
    this.getField();
  }
  secondFileChange(event:any){
    let fileFormate = '';
    let fileformat = ['csv','xls', 'xlsx','pdf','jpg','jpeg','gif'];
    for (var i = 0; i < event.target.files.length; i++) {
      fileFormate = event.target.files[i].name.split('.')[1];
      if (fileformat.includes(fileFormate)) {
        this.myFiles2.push(<File>(event.target as HTMLInputElement).files[i]);
      }
    }
  }

  getField() {
    debugger;
    this.patientService.getUploadForm().subscribe(data => {
      this.forms.push(data['result']);
    });
  }

  onFileChange(event: any) {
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
    
     this.formData = new FormData();
    this.formData.append('PID', this.PID);
    this.formData.append('Aid', this.AID);
    this.formData.append('docname', data.docname);

    for (var i = 0; i < this.myFiles.length; i++) {
      this.formData.append("files[]", this.myFiles[i],this.myFiles[i].name);
    }
    this.patientService.addPatientFile(this.formData).subscribe(response => {
      if(response.msg){
        this.toast.success({detail:"Success",summary:response.msg,duration:ApiService.PopupTimeout});
      } else{
        this.toast.error({detail:"Error Message",summary:response.err,duration:ApiService.PopupTimeout});
      }
      ApiService.closeModal11.next('1')

    });
  }
  // submit(data){
  //   this.formData2 = new FormData();
  //   for (var i = 0; i < this.myFiles2.length; i++) {
  //     this.formData2.append("files[]", this.myFiles2[i],this.myFiles2[i].name);
  //   }
  //   this.histService.submitDSMVASDCriteriass(this.formData2).subscribe(response => {
  //     if(response.msg){
  //       this.toast.success({detail:"Success",summary:response.msg,duration:ApiService.PopupTimeout});
  //     } else{
  //       this.toast.error({detail:"Error Message",summary:response.err,duration:ApiService.PopupTimeout});
  //     }
  //     ApiService.closeModal11.next('1')

  //   });
  // }
}


