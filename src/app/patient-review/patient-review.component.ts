import { Component, OnInit } from '@angular/core';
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

  public forms: any[] = [];
  title: string;
  ID: string;
  PID: string;
  submitButtonTitle: string;

  constructor(
    private _patientreviewService: PatientReviewService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ) { }

  ngOnInit(): void {

    this.route.queryParams.subscribe(params => {
      this.ID = params['ID'];
      this.PID = params['PID'];
      if (this.ID != null && this.ID != undefined && this.ID != "") {
        this.EditData(this.ID);
        this.title = 'Edit PT Range Speed of Movement';
        this.submitButtonTitle = 'Update';
      }
      else {
        this.title = 'Patient Review';
        this.getFormFields();
        this.submitButtonTitle = 'Submit';
      }
    })

  }

  EditData(ID) {

  }

  getFormFields() {
    this._patientreviewService.getAddPatientreviewForm().subscribe(data => {
      this.forms.push(data['result']);
    })
  }

  SubmitData(data) {
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      data["PID"] = this.ID;
      this._patientreviewService.submitPatientReview(data).subscribe(response => {
        // alert(response.msg);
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
        // alert(response.msg);
        if (response.msg) {
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
        }
      });

    }
  }
}
