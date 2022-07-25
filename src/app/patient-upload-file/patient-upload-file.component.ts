import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { PatientUploadFilesService } from '../common/services/patient-upload-files.service';

@Component({
  selector: 'app-patient-upload-file',
  templateUrl: './patient-upload-file.component.html',
  styleUrls: ['./patient-upload-file.component.scss']
})
export class PatientUploadFileComponent implements OnInit {

  public forms: any[] = [];
  title: string;
  submitButtonTitle: string;
  ID: string;
  PID: string;
  myFiles: any[] = [];
  formData: any;
  
  constructor(
    private PatientUploadFilesboxService: PatientUploadFilesService,
    private route: ActivatedRoute,
    private toast: NgToastService,

  ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.PID = params['PID'];
    });

    this.submitButtonTitle = 'Submit';
    this.getField();
  }

  getField() {
    this.PatientUploadFilesboxService.getPatientUploadFilesbox().subscribe(data => {
      this.forms.push(data['result']);
    });

  }

  onFileChange(event: any) {
    debugger;
    let fileFormate = '';
    let fileformat = ['csv', 'xls', 'xlsx', 'pdf', 'jpg', 'jpeg', 'gif'];
    for (var i = 0; i < event.target.files.length; i++) {
      fileFormate = event.target.files[i].name.split('.')[1];
      if (fileformat.includes(fileFormate)) {
        this.myFiles.push(<File>(event.target as HTMLInputElement).files[i]);
      }
    }
  }

  SubmitData(data) {
    debugger;
    //alert(JSON.stringify(data));
    //alert(this.myFiles.length);   
    this.formData = new FormData();
    this.formData.append('PID', this.PID);
    for (var i = 0; i < this.myFiles.length; i++) {
      this.formData.append("files[]", this.myFiles[i], this.myFiles[i].name);
    }
    // alert(this.formData);
    this.PatientUploadFilesboxService.submitPatientUploadFiles(this.formData).subscribe(response => {
      // alert(response.msg);
      if (response.msg) {
        this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
      } else {
        this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
      }
    });
  }
}
