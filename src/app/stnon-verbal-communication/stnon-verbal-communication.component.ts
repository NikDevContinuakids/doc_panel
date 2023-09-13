
import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
@Component({
  selector: 'app-stnon-verbal-communication',
  templateUrl: './stnon-verbal-communication.component.html',
  styleUrls: ['./stnon-verbal-communication.component.scss']
})
export class STNonVerbalCommunicationComponent implements OnInit {
  public forms: any[] = [];
  PID: string;
  title: string;
  submitButtonTitle: string;
  page4=false;
  page5=true;
  appointmentId;
  public columnData:any[]=[]
  public rowData:any[]=[]
  showData;
  constructor(
    private histservice: historyService,
    private toast: NgToastService,
    private route: ActivatedRoute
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
      //   this.title = 'Edit ST-Non Verbal Communication';
      //   this.submitButtonTitle = 'Update';
      // }
      // else {
       
      // }
    })
    if(this.showData){
      this.viewData()
      
    }else{
      this.getFormFields();
        this.title = 'Add ST-Non Verbal Communication';
        this.submitButtonTitle = 'Submit';
    }
  }

  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewSTNonVerbalCommunicationForm(obj).subscribe((data)=>{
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
    this.histservice.getSTNonVerbalCommunicationForm(obj).subscribe(data => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
      //alert(JSON.stringify(data['result']));
    });
  }
  previous(){
    this.page5=false;
    this.page4=true;
  }

  // SubmitData(data) {
  //   if (this.ID != null && this.ID != undefined && this.ID != "") {
  //     data["ID"] = this.ID;
  //     this.histservice.submitVisitReasonForm(data).subscribe(response => {
  //       alert(response.msg);
  //     });
  //   }
  //   else {
  //     if (this.PID != null && this.PID != undefined && this.PID != "") {
  //       data["PID"] = this.PID;
  //     }
  //     else {
  //       data["PID"] = "1";
  //     }
  //     this.histservice.submitVisitReasonForm(data).subscribe(response => {
  //       alert(response.msg);
  //     });

  //   }
  // }

  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      data["PID"] = this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId == undefined ? '': this.visitId;
      this.histservice.submitSTNonVerbalCommunicationForm(data).subscribe(response => {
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
      this.histservice.submitSTNonVerbalCommunicationForm(data).subscribe(response => {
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

