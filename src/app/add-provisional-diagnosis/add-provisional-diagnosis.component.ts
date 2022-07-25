import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { ProvisionalDiagnosisService } from '../common/services/provisional-diagnosis.service';

@Component({
  selector: 'app-add-provisional-diagnosis',
  templateUrl: './add-provisional-diagnosis.component.html',
  styleUrls: ['./add-provisional-diagnosis.component.scss']
})
export class AddProvisionalDiagnosisComponent implements OnInit {

  public forms: any[] = [];
  submitButtonTitle: string;
  title: string;
  ID: string;
  PID: string;

  constructor(
     private ProvisionalDiagnosisServies:ProvisionalDiagnosisService,
     private toast: NgToastService,
     private route: ActivatedRoute,
     
     ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => { 
      this.ID = params['ID']; 
      this.PID = params['PID']; 
      if (this.ID != null && this.ID != undefined && this.ID != "") { 
        this.EditData(this.ID); 
        this.title = 'Edit Add Provisional Diagnosis'; 
        this.submitButtonTitle = 'Update'; 
      } 
      else { 
        this.getFormFields(); 
        this.title = 'Add Provisional Diagnosis'; 
        this.submitButtonTitle = 'Submit'; 
      } 
    })
  }
  EditData(ID){

  }
  getFormFields(){
    this.ProvisionalDiagnosisServies.getAddProvisionalDiagnosis().subscribe(data =>{
      this.forms.push(data['result']);
    })
  }
  
  SubmitData(data) {
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      data["PID"] = this.ID;
      this.ProvisionalDiagnosisServies.submitProvisionalDiagnosis(data).subscribe(response => {
        // alert(response.msg);
        if (response.msg) {
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
        }
      });
    }
    else {
      if (this.PID != null && this.PID != undefined && this.PID != "") {
        data["PID"] = this.PID;
      }
      else {
        data["PID"] = "1";
      }
      this.ProvisionalDiagnosisServies.submitProvisionalDiagnosis(data).subscribe(response => {
        // alert(response.msg);
        if (response.msg) {
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
        }
      });

    }
  }
}
