import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';

@Component({
  selector: 'app-pt-neurometer-system',
  templateUrl: './pt-neurometer-system.component.html',
  styleUrls: ['./pt-neurometer-system.component.scss']
})
export class PTNeurometerSystemComponent implements OnInit {
  public forms: any[] = [];
  PID: string;
  title: string;
  submitButtonTitle: string;
  page14=false;
  page15=true;
  page16=false;
  appointmentId;
  public columnData:any[]=[]
 public rowData:any[]=[]
 showData;
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ) { }

  ngOnInit(): void {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
      this.route.queryParams.subscribe(params => {
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
      // if (this.ID != null && this.ID != undefined && this.ID != "") {
      //   this.EditData(this.ID);
      //   this.title = 'Edit PT Neurometer System';
      //   this.submitButtonTitle = 'Update';
      // }
      // else {
        
     // }
    })
    if(this.showData){
       this.viewData()
      
    }else{
      this.getFormFields();
      this.title = 'Add PT Neurometer System';
      this.submitButtonTitle = 'Submit';
    }
  }

  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewPTNeurometerSystemForm(obj).subscribe((data)=>{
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
    this.histservice.getPTNeurometerSystemForm(obj).subscribe(data => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
    });
  }
  next(){
    this.page15=false
    this.page16=true
  }
  previous(){
    this.page15=false
    this.page14=true
  }
  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      data["PID"] = this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId==undefined?'':this.visitId;
      this.histservice.submitPTNeurometerSystemForm(data).subscribe(response => {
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
      this.histservice.submitPTNeurometerSystemForm(data).subscribe(response => {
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
