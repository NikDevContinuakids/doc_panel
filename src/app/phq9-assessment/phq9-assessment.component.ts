import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { PatientAssessmentsService } from '../common/services/patient-assessments.service';
import { PatientAssessmentsComponent } from '../patient-assessments/patient-assessments.component';


@Component({
  selector: 'app-phq9-assessment',
  templateUrl: './phq9-assessment.component.html',
  styleUrls: ['./phq9-assessment.component.scss']
})
export class PHQ9AssessmentComponent implements OnInit {

  public forms: any[] = [];
  title: string;
  submitButtonTitle: string;
  ID: string;
  PID: string;
  appointmentId;
  public columnData:any[]=[]
 public rowData:any[]=[]
  showData;
  showPHQ
  constructor(
    private patientAssessmentservice: PatientAssessmentsService,
    private patientAssessment:PatientAssessmentsComponent,
    private route: ActivatedRoute,
    private toast: NgToastService,
    private apiservice:ApiService
    ) { }

  ngOnInit(): void {
    debugger;
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    if(this.showData && this.showData!='1'){
      this.appointmentId=this.showData
    }
    this.route.queryParams.subscribe(params =>{
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
    //  this.ID = params['ID'];
      // this.PID = params['PID'];
      // if(this.ID != null && this.ID != undefined && this.ID != ""){
      //   this.EditData(this.ID);
      //   this.title = 'Edit PHQ9';
      //   this.submitButtonTitle = 'Update';
      // }else{
       
      // }
    });
    if(this.showData=='1'){
      this.viewData()
      this.showPHQ=false

    }else{
      this.showPHQ=true
      this.getFormFields();
      this.title = 'PHQ9';
      this.submitButtonTitle = 'Submit';    }
  }
  viewParticular(id){
    document.getElementById('closebuttonl').click();
    this.patientAssessment.particularIdValue(id)
    // let obj = {};
    // obj['PID']=this.PID;
    // obj['Aid']=id;
    // this.patientAssessmentservice.getAddPHQAssessmentForm(obj).subscribe(response =>{
      // this.patientAssessment.particularIdValue(response['result'],"PHQ9")
    // })
    
  }

 viewData(){
    let obj={}
    obj['pid']=this.PID
    this.patientAssessmentservice.viewPHQAssessmentForm(obj).subscribe((data)=>{
      this.columnData=Object.keys(data['result'][0])
      this.columnData.splice(0,1)
      this.rowData=data['result']
    })
  }

  visitId;
  getFormFields(){
    let obj = {};
    obj['PID']=this.PID;
    obj['Aid']=this.appointmentId;
    this.patientAssessmentservice.getAddPHQAssessmentForm(obj).subscribe(data =>{
      this.visitId = data['Id'];
      this.forms.push(data['result']);
    })
  }
  SubmitData(data): void {
    debugger;
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      data['PID'] = this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId==undefined ? '' : this.visitId;
      this.patientAssessmentservice.submitPHQAssessmentForm(data).subscribe(response => {
        if(response.msg){
          this.toast.success({detail:"Success",summary:response.msg,duration:ApiService.PopupTimeout});
        }else{
          this.toast.error({detail:"Error Message",summary:response.err,duration:ApiService.PopupTimeout});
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
      this.patientAssessmentservice.submitPHQAssessmentForm(data).subscribe(response => {
        if(response.msg){
          this.toast.success({detail:"Success",summary:response.msg,duration:ApiService.PopupTimeout});
        }else{
          this.toast.error({detail:"Error Message",summary:response.err,duration:ApiService.PopupTimeout});
        }
        document.getElementById('closebuttonl').click();

      });

    }
  }
}
