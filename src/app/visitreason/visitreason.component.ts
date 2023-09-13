import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { NgToastService } from 'ng-angular-popup';
@Component({
  selector: 'app-visitreason',
  templateUrl: './visitreason.component.html',
  styleUrls: ['./visitreason.component.scss'],
})
export class VisitreasonComponent implements OnInit {
  public forms: any[] = [];
  Id: string;
  PID: string;
  title: string;
  submitButtonTitle: string;
  appointmentId;
  page1=true;
  page2=false;
 public columnData:any[]=[]
 public rowData:any[]=[]
 showData;

  constructor(
    private histservice: historyService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ) {}
  ngOnInit() {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    this.route.queryParams.subscribe((params) => {
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
      // this.PID = params['PID'];
      // if (this.Id != null && this.Id != undefined && this.Id != '') {
        // this.EditData(this.Id);
        // this.title = 'Edit Reason';
        // this.submitButtonTitle = 'Update';
      // } else {
        // this.getFormFields();
        // this.title = 'Add Reason';
      // }
    });
    if(this.showData){
      this.viewData()
      
    }else{
      this.submitButtonTitle = 'Submit';

      this.EditData();
    }
  }
  next(){
    this.page1=false
    this.page2=true
  }
  visitId;
  EditData() {
    let obj = {};
    obj['PID']=this.PID;
    obj['Aid']=this.appointmentId;
    this.histservice.editVisitReasonForm(obj).subscribe((data) => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
    });
  }
  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewVisitReasonForm(obj).subscribe((data)=>{
      this.columnData=Object.keys(data['result'][0])
      this.columnData.splice(0,1)
      this.rowData=data['result']
    })
  }

  // getFormFields() {
  //   this.histservice.getVisitReasonForm().subscribe((data) => {
  //     this.forms.push(data['result']);
  //   });
  // }

  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != '') {
      data['PID'] = this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId;
      this.histservice.submitVisitReasonForm(data).subscribe((response) => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        document.getElementById('closebuttonl').click();
      });
    } else {
      if (this.PID != null && this.PID != undefined && this.PID != '') {
        data['PID'] = this.PID;
      } else {
        data['PID'] = '1';
      }
      this.histservice.submitVisitReasonForm(data).subscribe((response) => {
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
