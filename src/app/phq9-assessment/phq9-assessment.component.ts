import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { PatientAssessmentsService } from '../common/services/patient-assessments.service';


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
  
  
  constructor(
    private patientAssessmentservice: PatientAssessmentsService,
    private route: ActivatedRoute,
    private toast: NgToastService,
    ) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params =>{
      this.ID = params['ID'];
      this.PID = params['PID'];
      if(this.ID != null && this.ID != undefined && this.ID != ""){
        this.EditData(this.ID);
        this.title = 'Edit PHQ9';
        this.submitButtonTitle = 'Update';
      }else{
        this.getFormFields();
        this.title = 'PHQ9';
        this.submitButtonTitle = 'Submit';
      }
    })
  }
  EditData(ID){
      //   this.histservice.getRoomEditForm(ID).subscribe(response => { 
    //   this.forms.push(response['result']);  
    // });
  }

  getFormFields(){
    this.patientAssessmentservice.getAddPHQAssessmentForm().subscribe(data =>{
      this.forms.push(data['result']);
    })
  }
  SubmitData(data): void {
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      data["PID"] = this.ID;
      this.patientAssessmentservice.submitPHQAssessmentForm(data).subscribe(response => {
        // alert(response.msg);
        if(response.msg){
          this.toast.success({detail:"Success",summary:response.msg,duration:ApiService.PopupTimeout});
        }else{
          this.toast.error({detail:"Error Message",summary:response.err,duration:ApiService.PopupTimeout});
        }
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
        // alert(response.msg);
        if(response.msg){
          this.toast.success({detail:"Success",summary:response.msg,duration:ApiService.PopupTimeout});
        }else{
          this.toast.error({detail:"Error Message",summary:response.err,duration:ApiService.PopupTimeout});
        }
      });

    }
  }
}
