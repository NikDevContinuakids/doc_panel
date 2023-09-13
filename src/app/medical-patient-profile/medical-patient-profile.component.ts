import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-medical-patient-profile',
  templateUrl: './medical-patient-profile.component.html',
  styleUrls: ['./medical-patient-profile.component.scss'],
})

export class MedicalPatientProfileComponent implements OnInit {
  forms: any[] = [];
  title: string = "Profile";
  submitButtonTitle = "Submit";
  Pid: any;
  ID: string;
  constructor(private patientService: PatientService,
    private histservice: historyService,
    private route:ActivatedRoute,
    private toast: NgToastService,) {}

  ngOnInit(): void {
    debugger;
    // this.Pid = JSON.parse(localStorage.getItem('patientPid'));
      this.route.queryParams.subscribe(params=>{
        this.Pid=params['PID']
      })
    this.getField(this.Pid);
  }

  getField(PID) {
    this.patientService.getMedProfileField(PID).subscribe(response => {
      this.forms.push(response['result']);
    });
  }

  SubmitData(data) {
    if (this.Pid != null && this.Pid != undefined && this.Pid != "") {
      data["ID"] = this.Pid;
      this.histservice.medicalProfileSubmit(data).subscribe(response => {
        if (response.msg) {
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
        }
      });
    }
    else {
      data["PID"] = this.Pid;
      this.histservice.medicalProfileSubmit(data).subscribe(response => {
        if (response.msg) {
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
        }
      });
    }
  }
}
