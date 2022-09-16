import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { NgToastService } from 'ng-angular-popup';
@Component({
  selector: 'app-patient-birth-history',
  templateUrl: './patient-birth-history.component.html',
  styleUrls: ['./patient-birth-history.component.scss']
})

export class PatientBirthHistoryComponent implements OnInit {
  public forms: any[] = [];
  ID: string;
  title: string;
  PID :string;
  submitButtonTitle: string;
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.ID = params['ID'];
      if (this.ID != null && this.ID != undefined && this.ID != "") {
        this.EditData(this.ID);
        this.title = 'Edit Birth History';
        this.submitButtonTitle = 'Update';
      }
      else {
        this.getFormFields();
        this.title = 'Add Birth History';
        this.submitButtonTitle = 'Submit';
      }
    })
  }

  EditData(ID) {
    //   this.histservice.getRoomEditForm(ID).subscribe(response => {
    //   this.forms.push(response['result']);
    // });
  }

  getFormFields() {
    this.histservice.getPatientBirthHistoryForm().subscribe(data => {
      this.forms.push(data['result']);
    });
  }


  SubmitData(data) {
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      data["ID"] =this.ID;
      this.histservice.submitPatientBirthHistoryForm(data).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        document.getElementById('closebuttonl').click();
      });
    }
    else{
      if (this.PID != null && this.PID != undefined && this.PID != "") {
        data["PID"] =this.PID;
      }
      else {
        data["PID"] ="1";
      }
      this.histservice.submitPatientBirthHistoryForm(data).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        document.getElementById('closebuttonl').click();
      });
    }
  }
}
