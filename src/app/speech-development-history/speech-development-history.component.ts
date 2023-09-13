import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { NgToastService } from 'ng-angular-popup';
@Component({
  selector: 'app-speech-development-history',
  templateUrl: './speech-development-history.component.html',
  styleUrls: ['./speech-development-history.component.scss']
})

export class SpeechDevelopmentHistoryComponent implements OnInit {
  public forms: any[] = [];
  PID :string;
  title: string;
  submitButtonTitle: string;
  appointmentId;
  public columnData:any[]=[]
  public rowData:any[]=[]
  showData;
  page5=false;
  page6=true;
  page7=false;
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
      //  // this.EditData(this.ID);
      //   this.title = 'Edit Speech Development History';
      //   this.submitButtonTitle = 'Update';
      // }
      // else {
        // this.getFormFields(this.ID);
        // this.title = 'Add Speech Development History';
        // this.submitButtonTitle = 'Submit';
    // }
    })
    if(this.showData){
      this.viewData()
      
    }else{
      this.getFormFields();
      this.title = 'Add Speech Development History';
      this.submitButtonTitle = 'Submit';
    }
  }
  next(){
    this.page6=false;
    this.page7=true;
  }
  previous(){
    this.page6=false;
    this.page5=true;
  }
  viewData() {
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewSpeechDevelopmentHistoryForm(obj).subscribe((data)=>{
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
    this.histservice.getSpeechDevelopmentHistoryForm(obj).subscribe(data => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
      //alert(JSON.stringify(data['result']));
    });
  }

  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      data["PID"] =this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId == undefined ? '': this.visitId;
      this.histservice.submitSpeechDevelopmentHistoryForm(data).subscribe(response => {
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
      this.histservice.submitSpeechDevelopmentHistoryForm(data).subscribe(response => {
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
