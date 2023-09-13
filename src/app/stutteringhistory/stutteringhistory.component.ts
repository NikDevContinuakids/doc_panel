import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
@Component({
  selector: 'app-stutteringhistory',
  templateUrl: './stutteringhistory.component.html',
  styleUrls: ['./stutteringhistory.component.scss'],
})
export class StutteringhistoryComponent implements OnInit {
  public forms: any[] = [];
  public columnData: any[] = [];
  public rowData: any[] = [];
  ID: string;
  title: string;
  submitButtonTitle: string;
  appointmentId;
  page11=true;
  page10=false;
  showData;
  PID;
  constructor(
    private histservice: historyService,
    private route: ActivatedRoute,
    private toast: NgToastService
  ) {}

  ngOnInit() {
     ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    this.route.queryParams.subscribe((params) => {
      // this.ID = params['ID'];
      this.PID  = JSON.parse(localStorage.getItem('patientPid'));
      // if (this.ID != null && this.ID != undefined && this.ID != '') {
      //   this.EditData(this.ID);
      //   this.title = 'Edit Stuttering History';
      //   this.submitButtonTitle = 'Update';
      // } else {
        
        this.title = 'Add Stuttering History';
        this.submitButtonTitle = 'Submit';
     // }
    });
     if(this.showData){
      this.viewData()
      
    }else{
      this.submitButtonTitle = 'Submit';

        this.getFormFields(this.ID);
    }
  }
   viewData(){
    let obj={}
    obj['PID']=this.PID
    this.histservice.stutteringhistoryReport(obj).subscribe((data)=>{
      this.columnData=Object.keys(data['result'][0])
      this.columnData.splice(0,1)
      this.rowData=data['result']
    })
  }

  EditData(ID) {
    //   this.histservice.getRoomEditForm(ID).subscribe(response => {
    //   this.forms.push(response['result']);
    // });
  }

  previous(){
    this.page11=false;
    this.page10=true
  }
  visitId;
  getFormFields(Id) {
    let obj = {};
    obj['PID']=Id;
    obj['Aid']=this.appointmentId;
    this.histservice.getstutteringhistoryForm(obj).subscribe((data) => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
      //alert(JSON.stringify(data['result']));
    });
  }

  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != '') {
      data['PID'] = this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId==undefined?'':this.visitId;
      this.histservice.submitStutteringHistoryForm(data).subscribe((response) => {
        if (response.hasOwnProperty('msg')) {
          this.toast.success({
            detail: 'Success',
            summary: response['msg'],
            duration: ApiService.PopupTimeout,
          });
        } else if (response.hasOwnProperty('err')) {
          this.toast.error({
            detail: 'Error Message',
            summary: response['err'],
            duration: ApiService.PopupTimeout,
          });
        }
        document.getElementById('closebuttonl').click();
      });
    }
  }
}
