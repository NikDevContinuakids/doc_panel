import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { NgToastService } from 'ng-angular-popup';

@Component({
  selector: 'app-pt-musculoskeletal-system',
  templateUrl: './pt-musculoskeletal-system.component.html',
  styleUrls: ['./pt-musculoskeletal-system.component.scss']
})
export class PTMusculoskeletalSystemComponent implements OnInit {
  public forms: any[] = [];
  PID: string;
  title: string;
  submitButtonTitle: string;
  page15=false;
  page16=true;
  page17=false;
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
      //   this.title = 'Edit PT Musculoskeletal System';
      //   this.submitButtonTitle = 'Update';
      // }
      // else {
      
      // }
    })
    if(this.showData){
       this.viewData()
      
    }else{
      this.getFormFields();
      this.title = 'Add PT Musculoskeletal System';
      this.submitButtonTitle = 'Submit';
    }
  }
  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewPTMusculoskeletalSystemForm(obj).subscribe((data)=>{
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
    this.histservice.getPTMusculoskeletalSystemForm(obj).subscribe(data => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
    });
  }
  next(){
    this.page16=false
    this.page17=true
  }
  previous(){
    this.page16=false
    this.page15=true
  }
  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      data["PID"] = this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId==undefined?'':this.visitId;
      this.histservice.submitPTMusculoskeletalSystemForm(data).subscribe(response => {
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
      this.histservice.submitPTMusculoskeletalSystemForm(data).subscribe(response => {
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
