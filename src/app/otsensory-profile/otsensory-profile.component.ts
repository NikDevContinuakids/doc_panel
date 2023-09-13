import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
@Component({
  selector: 'app-otsensory-profile',
  templateUrl: './otsensory-profile.component.html',
  styleUrls: ['./otsensory-profile.component.scss']
})
export class OTSensoryProfileComponent implements OnInit {
  public forms: any[] = [];
  ID: string;
  PID: string;
  title: string;
  submitButtonTitle: string;
  page5=false;
  page6=true;
  page7=false;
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
      // if (this.ID != null && this.ID != undefined && this.ID != "") {
      //   this.EditData(this.ID);
      //   this.title = 'Edit OT Sensory Profile Exam';
      //   this.submitButtonTitle = 'Update';
      // }
      // else {
        
      // }
    })
    if(this.showData){
      this.viewData()
      
    }else{
      this.getFormFields();
      this.title = 'Add OT Sensory Profile Exam';
      this.submitButtonTitle = 'Submit';
    }
  }

  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewOTSensoryProfileForm(obj).subscribe((data)=>{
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
    this.histservice.getOTSensoryProfileForm(obj).subscribe(data => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
    });
  }
  next(){
    this.page6=false
    this.page7=true
  }
  previous(){
    this.page6=false
    this.page5=true
  }

  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      data["PID"] = this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId==undefined?'':this.visitId;
      this.histservice.submitOTSensoryProfileForm(data).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        // document.getElementById('closebuttonl').click();
      });
    }
    else {
      if (this.PID != null && this.PID != undefined && this.PID != "") {
        data["PID"] = this.PID;
      }
      else {
        data["PID"] = "1";
      }
      this.histservice.submitOTSensoryProfileForm(data).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        // document.getElementById('closebuttonl').click();
      });

    }
  }
}

