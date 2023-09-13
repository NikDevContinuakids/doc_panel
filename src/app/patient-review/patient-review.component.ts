import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { PatientReviewService } from '../common/services/patient-review.service';

@Component({
  selector: 'app-patient-review',
  templateUrl: './patient-review.component.html',
  styleUrls: ['./patient-review.component.scss']
})
export class PatientReviewComponent implements OnInit {
  appointmentId;
  public forms: any[] = [];
  public form:FormGroup
  title: string;
  AID: string;
  PID: string;
  submitButtonTitle: string;
  public currentDate;
public today = new Date();
afterOneMonth=new Date(this.today)
afterThreeMonth=new Date(this.today)
afterSixMonth=new Date(this.today)
afterOneYear=new Date(this.today)
  constructor(
    private _patientreviewService: PatientReviewService,
    private route: ActivatedRoute,
    private toast: NgToastService,
    private fb:FormBuilder
  ) { 
    this.form=new FormGroup({
      followUpAfter: new FormControl(''),
      followUpDate: new FormControl(''),
      comments: new FormControl('')
    })
  }

  ngOnInit(): void {
    this.appointmentId = JSON.parse(localStorage.getItem('appointmentId'));
    this.PID=localStorage.getItem('patientPid')

    this.currentDate=new Date().toISOString().substring(0,10)

    this.route.queryParams.subscribe(params => {
      this.AID = params['AID'];
       
    
        this.title = 'Patient Review';
        this.getFormFields();
        this.EditData(this.AID);
        this.submitButtonTitle = 'Submit';

    })

  }
  onChange(event){
    

   this.afterOneMonth.setMonth(this.today.getMonth()+1)
  let afterOneMonthDate=this.afterOneMonth.toISOString().substring(0,10)
   this.afterThreeMonth.setMonth(this.today.getMonth()+3)
  let afterThreeMonthDate=this.afterThreeMonth.toISOString().substring(0,10)
    this.afterSixMonth.setMonth(this.today.getMonth()+6)
  let afterSixMonthDate= this.afterSixMonth.toISOString().substring(0,10)

    this.afterOneYear.setFullYear(this.today.getFullYear()+1)
    let afterOneYearDate= this.afterOneYear.toISOString().substring(0,10)

    let followUpDate=this.form.get('followUpAfter').value
    if(followUpDate=='1month'){
      this.form.patchValue({
        followUpDate:afterOneMonthDate
      })
    }else if(followUpDate=='3month'){
      this.form.patchValue({
        followUpDate:afterThreeMonthDate
      })
    }else if(followUpDate=='6month'){
      this.form.patchValue({
        followUpDate:afterSixMonthDate
      })
    }else if(followUpDate=='1year'){
      this.form.patchValue({
        followUpDate:afterOneYearDate
      })
    }
  }
  changeDate($event)
  {
    
    this.currentDate=new Date().toISOString().substring(0,10)

  }
followUpAfter;
followUpDate;
comments;
  EditData(AID) {
    this._patientreviewService.getAddPatientreviewForm().subscribe(data => {
      this.forms.push(data['result']);
    })
    this.form.patchValue({
      // followUpAfter:this.followUpAfter,
      // followUpDate:this.followUpDate,
      // comments:this.comments
    })
  }

  getFormFields() {
    this._patientreviewService.getAddPatientreviewForm().subscribe(data => {
      this.forms.push(data['result']);
    })
  }

  SubmitData(data) {


    if (this.appointmentId != null && this.appointmentId != undefined && this.appointmentId != "") {
     let  obj={}
      obj["AID"] = this.appointmentId;
      obj["PID"] = this.PID;
      obj["FollowAfter"]=data.followUpAfter
      obj["FollowDate"]=data.followUpDate
      obj["Comments"]=data.comments
      this._patientreviewService.submitPatientReview(obj).subscribe(response => {
        if (response.msg) {
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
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
      this._patientreviewService.submitPatientReview(data).subscribe(response => {
        if (response.msg) {
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
        }
      });

    }
  }
}
