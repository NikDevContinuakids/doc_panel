import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { PatientAssessmentsService } from '../common/services/patient-assessments.service';
import { PatientAssessmentsComponent } from '../patient-assessments/patient-assessments.component';


@Component({
  selector: 'app-hamilton-anxienty-rating-scale-assessment',
  templateUrl: './hamilton-anxienty-rating-scale-assessment.component.html',
  styleUrls: ['./hamilton-anxienty-rating-scale-assessment.component.scss']
})
export class HamiltonAnxientyRatingScaleAssessmentComponent implements OnInit {
  public forms: any[] = [];
  PID: string;
  title: string;
  submitButtonTitle: string;
  appointmentId;
  public columnData:any[]=[]
  public rowData:any[]=[]
  showData;
  showHARS;
  constructor(
    private patientAssessmentservice: PatientAssessmentsService,
    private route: ActivatedRoute,
    private toast: NgToastService,
    private patientAssessment:PatientAssessmentsComponent
  ) { }

  ngOnInit(): void {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    if(this.showData && this.showData!='1'){
      this.appointmentId=this.showData
    }
    this.route.queryParams.subscribe(params => {
      this.PID = JSON.parse(localStorage.getItem('patientPid'));
      // if (this.ID != null && this.ID != undefined && this.ID != '') {
      //   this.EditData(this.ID);
      //   this.title = 'Edit Hamilton Anxienty Rating Scale';
      //   this.submitButtonTitle = 'Update';
      // } else {
      
     // }
    })
    if(this.showData=='1'){
       this.viewData()
       this.showHARS=false

    }else{
      this.getFormFields();
      this.showHARS=true
        this.title = 'Hamilton Anxienty Rating Scale';
        this.submitButtonTitle = 'Submit';
    }
  }
  viewParticular(id){
    document.getElementById('closebuttonl').click();
    this.patientAssessment.particularIdValue(id)

    // debugger;
    // let obj = {};
    // obj['PID']=this.PID;
    // obj['Aid']=id;
    // this.patientAssessmentservice.getAddHARSAssessmentForm(obj).subscribe(response =>{
    //   this.patientAssessment.particularIdValue(response['result'],"Hamilton Anxiety Rating Scale (HAM-A)")
    // })
    
  }
  viewData(){
    let obj={}
    obj['pid']=this.PID
    this.patientAssessmentservice.viewHARSAssessmentForm(obj).subscribe((data)=>{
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
    this.patientAssessmentservice.getAddHARSAssessmentForm(obj).subscribe(data => {
      this.visitId = data['Id'];
      this.forms.push(data['result']);
    })
  }
  SubmitData(data): void {
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      data["PID"] = this.PID;
      data['Aid'] = this.appointmentId;
      data['Id'] = this.visitId==undefined?'':this.visitId;
      this.patientAssessmentservice.submitHARSAssessmentForm(data).subscribe(response => {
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
      this.patientAssessmentservice.submitHARSAssessmentForm(data).subscribe(response => {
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
