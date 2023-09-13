import { Component, OnInit } from '@angular/core';
import { historyService } from '../common/services/history.service';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { NgToastService } from 'ng-angular-popup';

@Component({
  selector: 'app-special-ed-assessment-three-years',
  templateUrl: './special-ed-assessment-three-years.component.html',
  styleUrls: ['./special-ed-assessment-three-years.component.scss']
})
export class SpecialEdAssessmentThreeYearsComponent implements OnInit {
  public forms: any[] = [];
  PID: string;
  title: string;
  submitButtonTitle: string;
  appointmentId;
  public columnData:any[]=[]
  public rowData:any[]=[]
  showData;
  constructor(
    private histservice: historyService,
    private toast: NgToastService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    this.route.queryParams.subscribe(params => {
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
      // this.PID = params['PID'];
      // if (this.ID != null && this.ID != undefined && this.ID != "") {
      //   this.EditData(this.ID);
      //   this.title = 'Edit Special Ed assessment three years';
      //   this.submitButtonTitle = 'Update';
      // }
      // else {
        
      // }
    })
    if(this.showData){
       this.viewData()
      
    }else{
      this.getFormFields();
      this.title = 'Add Special Ed assessment three years';
      this.submitButtonTitle = 'Submit';
    }
  }

  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewSpecialEdassessmentthreeyearsForm(obj).subscribe((data)=>{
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
    this.histservice.getSpecialEdassessmentthreeyearsForm(obj).subscribe(data => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
      //alert(JSON.stringify(data['result']));
    });
  }

  // SubmitData(data) {
  //   if (this.ID != null && this.ID != undefined && this.ID != "") {
  //     data["PID"] = this.ID;
  //     this.histservice.submitSpecialEdassessmentthreeyearsForm(data).subscribe(response => {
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
  //     this.histservice.submitSpecialEdassessmentthreeyearsForm(data).subscribe(response => {
  //       alert(response.msg);
  //       document.getElementById('closebuttonl').click();
  //     });
  //   }
  // }
  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      data["PID"] = this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId==undefined?'':this.visitId;
      this.histservice.submitSpecialEdassessmentthreeyearsForm(data).subscribe(response => {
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
      this.histservice.submitSpecialEdassessmentthreeyearsForm(data).subscribe(response => {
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
