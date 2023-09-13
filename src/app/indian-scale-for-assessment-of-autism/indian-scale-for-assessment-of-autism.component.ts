import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-indian-scale-for-assessment-of-autism',
  templateUrl: './indian-scale-for-assessment-of-autism.component.html',
  styleUrls: ['./indian-scale-for-assessment-of-autism.component.scss']
})
export class IndianScaleForAssessmentOfAutismComponent implements OnInit {
  public forms: any[] = [];
  PID: string;
  title: string;
  submitButtonTitle: string;
  appointmentId;
   public columnData:any[]=[]
 public rowData:any[]=[]
 showData;
  constructor(  private histservice: historyService,    private route: ActivatedRoute,    private toast: NgToastService,) { }

  ngOnInit(): void {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    this.route.queryParams.subscribe(params => {
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
     
    });
     if(this.showData){
       this.viewData()
      
    }else{
     this.getFormFields();
        this.title = 'Add Indian Scale for Assessment of Autism';
        this.submitButtonTitle = 'Submit';
    }
  }
  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.histservice.viewIndianScaleAssessmentAutismForm(obj).subscribe((data)=>{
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
    this.histservice.getIndianScaleAssessmentAutismForm(obj).subscribe(data => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
      //alert(JSON.stringify(data['result']));
    });
  }
  SubmitData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      data["PID"] = this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId==undefined?'':this.visitId;
      this.histservice.submitIndianScaleAssessmentAutismForm(data).subscribe(response => {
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
      this.histservice.submitIndianScaleAssessmentAutismForm(data).subscribe(response => {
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
