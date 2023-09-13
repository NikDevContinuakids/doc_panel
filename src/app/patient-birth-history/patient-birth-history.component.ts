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
  title: string;
  PID :string;
  page3=false;
  page4=true;
  page5=false;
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
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
     // this.ID = params['ID'];
      // if (this.ID != null && this.ID != undefined && this.ID != "") {
      //   this.EditData();
      //   this.title = 'Edit Birth History';
      //   this.submitButtonTitle = 'Update';
      // }
      // else {
       
     // }
    })
    if(this.showData){
      this.viewData()
      
    }else{
      this.getFormFields();
      this.title = 'Add Birth History';
      this.submitButtonTitle = 'Submit';
    }
  }
  next(){
    this.page4=false;
    this.page5=true;
  }
  previous(){
    this.page4=false;
    this.page3=true;
  }
  viewData() {
    
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewPatientBirthHistoryForm(obj).subscribe((data)=>{
      this.columnData=Object.keys(data['result'][0])
      this.columnData.splice(0,1)
      this.rowData=data['result']
    })
  }

  visitId;
  getFormFields() {
    let obj = {};
    obj['PID']=this.PID;
    obj['Aid']=this.appointmentId;
    this.histservice.getPatientBirthHistoryForm(obj).subscribe(data => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
    });
  }


  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      data["PID"] =this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId== undefined?'':this.visitId;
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
