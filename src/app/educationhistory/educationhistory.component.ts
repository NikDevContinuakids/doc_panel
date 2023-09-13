import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { NgToastService } from 'ng-angular-popup';
@Component({
  selector: 'app-educationhistory',
  templateUrl: './educationhistory.component.html',
  styleUrls: ['./educationhistory.component.scss']
})

export class EducationhistoryComponent implements OnInit {
  public forms: any[] = [];
  ID: string;
  PID: string;
  title: string;
  page9=false;
  page10=true;
  page11=false;
  submitButtonTitle: string;
  appointmentId;
  public columnData:any[]=[]
  public rowData:any[]=[]
  showData;
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ) { }

  ngOnInit() {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    this.route.queryParams.subscribe(params => {
     // this.ID = params['ID'];
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
      // if (this.ID != null && this.ID != undefined && this.ID != "") {
      //   this.EditData(this.ID);
      //   this.title = 'Edit Education History';
      //   this.submitButtonTitle = 'Update';
      // }
      // else {
       
      // }
    })
    if(this.showData){
      this.viewData()
      
    }else{
      this.getFormFields();
      this.title = 'Add Education History';
      this.submitButtonTitle = 'Submit';
    }
  }
  next(){
    this.page10=false;
    this.page11=true;
  }
  previous(){
    this.page10=false;
    this.page9=true;
  }

  viewData() {
    let obj={}
    obj['pid']=this.PID
    this.histservice.vieweducationhistoryForm(obj).subscribe((data)=>{
      this.columnData=Object.keys(data['result'][0])
      this.columnData.splice(0,1)
      this.rowData=data['result']
    })
  }

  visitId
  getFormFields() {
    let obj = {};
    obj['PID']=this.PID;
    obj['Aid']=this.appointmentId;
    this.histservice.geteducationhistoryForm(obj).subscribe(data => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
    });
  }

  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      data["PID"] =this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId==undefined?'':this.visitId;
      this.histservice.submiteducationhistoryForm(data).subscribe(response => {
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
      this.histservice.submiteducationhistoryForm(data).subscribe(response => {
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
