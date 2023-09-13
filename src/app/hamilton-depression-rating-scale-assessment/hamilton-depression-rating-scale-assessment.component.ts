import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { PatientAssessmentsService } from '../common/services/patient-assessments.service';


@Component({
  selector: 'app-hamilton-depression-rating-scale-assessment',
  templateUrl: './hamilton-depression-rating-scale-assessment.component.html',
  styleUrls: ['./hamilton-depression-rating-scale-assessment.component.scss']
})
export class HamiltonDepressionRatingScaleAssessmentComponent implements OnInit {

  public forms: any[] = [];
  ID:string;
  PID:string;
  title: string;
  submitButtonTitle: string;
  AID;
  constructor(
    private patientAssessmentservice: PatientAssessmentsService,
    private route: ActivatedRoute,
    private toast: NgToastService,
    ) { }

  ngOnInit(): void {
    this.AID = JSON.parse(localStorage.getItem('appointmentId'));

      this.route.queryParams.subscribe(params =>{
        this.PID = params['PID'];
        // if(this.ID != null && this.ID != undefined && this.ID != ''){
        //   this.EditData(this.ID);
        //   this.title = 'Edit Hamilton Depression Rating Scale';
        //   this.submitButtonTitle = 'Update'
        // }else{
        this.getFormFields();
        this.title = 'Hamilton Depression Rating Scale';
        this.submitButtonTitle = 'Submit';
       // }
      })
  }

  EditData(ID){
    //   this.histservice.getRoomEditForm(ID).subscribe(response => {
  //   this.forms.push(response['result']);
  // });
}


  getFormFields(){
    let obj = {};
    obj['PID']=this.PID;
    obj['Aid']=this.AID;
    this.patientAssessmentservice.getAddHRDSAssessmentForm(obj).subscribe(data =>{
      this.forms.push(data['result']);
    })
  }
  SubmitData(data): void {
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      data["PID"] = this.ID;
      this.patientAssessmentservice.submitHRDSAssessmentForm(data).subscribe(response => {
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
      this.patientAssessmentservice.submitHRDSAssessmentForm(data).subscribe(response => {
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
