import { Component, OnInit } from '@angular/core';
import { PatientAppointmentService } from '../common/services/PatientAppointments.service';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { NgToastService } from 'ng-angular-popup';

@Component({
  selector: 'app-add-patient-appointments',
  templateUrl: './add-patient-appointments.component.html',
  styleUrls: ['./add-patient-appointments.component.scss']
})

export class AddPatientAppointmentsComponent implements OnInit {
  public forms: any[] = [];
  ID: string;
  PID: string;
  title: string;
  submitButtonTitle: string;
  constructor(
    private patientAppointmentService: PatientAppointmentService,
    private toast: NgToastService,
    private route: ActivatedRoute
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.ID = params['ID'];
      this.PID = params['PID'];
      if (this.ID != null && this.ID != undefined && this.ID != "") {
        this.EditData(this.ID);
        this.title = 'Edit Patient Appointment';
        this.submitButtonTitle = 'Update';
      }
      else {
        if (this.PID != null && this.PID != undefined && this.PID != "") {
          this.getFormFields(this.PID);
        }
        else {
          this.patientAppointmentService.getAppointmentFormGet().subscribe(data => {
            this.forms.push(data['result']);
          });
        }
        this.title = 'Add Patient Appointment';
        this.submitButtonTitle = 'Submit';
      }
    })
  }

  EditData(ID) {
      this.patientAppointmentService.getPatientAppointmentEditForm(ID).subscribe(response => {
      this.forms.push(response['result']);
    });
  }

  getFormFields(PID) {
    this.patientAppointmentService.getAppointmentForm(PID).subscribe(data => {
      this.forms.push(data['result']);
    });
  }

  SubmitData(data) {
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      data["ID"] =this.ID;
      this.patientAppointmentService.submitData(data).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
      });
    }
    else{
      if (this.PID != null && this.PID != undefined && this.PID != "") {
         data["pname"] =this.PID;
      }
      this.patientAppointmentService.submitData(data).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
      });
    }
  }
}
