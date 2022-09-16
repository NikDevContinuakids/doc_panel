import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { NgToastService } from 'ng-angular-popup';
@Component({
  selector: 'app-patientpasthistory',
  templateUrl: './patientpasthistory.component.html',
  styleUrls: ['./patientpasthistory.component.scss']
})
export class PatientpasthistoryComponent implements OnInit {
  public forms: any[] = [];
  myFiles: any[] = [];
  PID: string;
  ID: string;
  title: string;
  formData: any;
  submitButtonTitle: string;
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.ID = params['ID'];
      this.PID = params['PID'];
      if (this.ID != null && this.ID != undefined && this.ID != "") {
        this.EditData(this.ID);
        this.title = 'Edit Patient Past History';
        this.submitButtonTitle = 'Update';
      }
      else {
        this.getFormFields();
        this.title = 'Add Patient Past History';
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
    this.histservice.getPastHistoryForm().subscribe(data => {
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
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      this.formData.append('ID',this.ID);
      this.formData.append('pastinvestigations',data.pastinvestigations);
      this.formData.append('pasttreatments',data.pasttreatments);
      this.formData.append('pastmedications',data.pastmedications);
      for (var i = 0; i < this.myFiles.length; i++) {
        this.formData.append("files[]", this.myFiles[i],this.myFiles[i].name);
      }
      this.histservice.submitPastHistoryForm(this.formData).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
      });
    }
    else{
      if (this.PID != null && this.PID != undefined && this.PID != "") {
        this.formData.append('PID',this.PID);
      }
      else {
        this.formData.append('PID',"1");
      }

      this.formData.append('pastinvestigations',data.pastinvestigations);
      this.formData.append('pasttreatments',data.pasttreatments);
      this.formData.append('pastmedications',data.pastmedications);
      for (var i = 0; i < this.myFiles.length; i++) {
        this.formData.append("files[]", this.myFiles[i],this.myFiles[i].name);
      }
      this.histservice.submitPastHistoryForm(this.formData).subscribe(response => {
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
