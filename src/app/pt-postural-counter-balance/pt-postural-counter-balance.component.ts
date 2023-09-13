import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';

@Component({
  selector: 'app-pt-postural-counter-balance',
  templateUrl: './pt-postural-counter-balance.component.html',
  styleUrls: ['./pt-postural-counter-balance.component.scss']
})
export class PTPosturalCounterBalanceComponent implements OnInit {
  public forms: any[] = [];
  ID: string;
  PID: string;
  title: string;
  submitButtonTitle: string;
  appointmentId;
  public columnData:any[]=[]
  public rowData:any[]=[]
  showData;
  page6=false;
  page7=true;
  page8=false
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ) {}

  ngOnInit(): void {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    this.route.queryParams.subscribe(params => {
    this.PID = JSON.parse(localStorage.getItem('patientPid'));
      // if (this.ID != null && this.ID != undefined && this.ID != "") {
      //   this.EditData(this.ID);
      //   this.title = 'Edit PT Postural Counterbalance';
      //   this.submitButtonTitle = 'Update';
      // }
      // else {
        
     // }
    })
    if(this.showData){
      this.viewData()
      
    }else{
      this.getFormFields();
        this.title = 'Add PT Postural Counterbalance';
        this.submitButtonTitle = 'Submit';
  }
  }
  next(){
    this.page7=false
    this.page8=true
  }
  previous(){
    this.page7=false
    this.page6=true
  }

  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewPTPosturalCounterbalanceForm(obj).subscribe((data)=>{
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
    this.histservice.getPTPosturalCounterbalance(obj).subscribe(data => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
    });
  }


  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      data["PID"] = this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId==undefined?'':this.visitId;
      this.histservice.submitPTPosturalCounterbalanceForm(data).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        document.getElementById('closebuttonl').click();
      });
    }
    else {
      if (this.PID != null && this.PID != undefined && this.PID != "") {
        data["PID"] = this.PID;
      }
      else {
        data["PID"] = "1";
      }
      this.histservice.submitPTPosturalCounterbalanceForm(data).subscribe(response => {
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
