import { Component, OnInit } from '@angular/core';
import { PatientAppointmentService } from '../common/services/PatientAppointments.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { NgToastService } from 'ng-angular-popup';
import { Location } from '@angular/common';

@Component({
  selector: 'app-add-patient-appointments',
  templateUrl: './add-patient-appointments.component.html',
  styleUrls: ['./add-patient-appointments.component.scss'],
})
export class AddPatientAppointmentsComponent implements OnInit {
  public forms: any[] = [];
  ID: string;
  PID: string;
  title: string;
  submitButtonTitle: string;
  navigateUrl;
  routingID: string;
  navigateUrl2: any;
  navigation = false;
  copy: any;
  constructor(
    private patientAppointmentService: PatientAppointmentService,
    private router: Router,
    private location: Location,
    private toast: NgToastService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.ID = params['ID'];
      this.PID = params['PID'];
      this.copy = params['copy'];
      if (this.ID != null && this.ID != undefined && this.ID != '') {
        if (!this.copy) {
          this.EditData(this.ID);
          this.title = 'Edit Patient Appointment';
          this.submitButtonTitle = 'Update';
        } else {
          this.EditData(this.ID);
          this.title = 'Copy Patient Appointment';
          this.submitButtonTitle = 'Submit';
        }
      } else {
        if (this.PID != null && this.PID != undefined && this.PID != '') {
          this.getFormFields(this.PID);
        } else {
          this.patientAppointmentService
            .getAppointmentFormGet()
            .subscribe((data) => {
              this.forms.push(data['result']);
            });
        }
        this.title = 'Add Patient Appointment';
        this.submitButtonTitle = 'Submit';
      }
    });

    this.navigateUrl = this.router.url;
    this.navigateUrl2 = this.navigateUrl.split('=');
    this.navigateUrl2 = this.navigateUrl2[0];
    this.navigateUrl = this.navigateUrl.split('?');
    this.navigateUrl = this.navigateUrl[0];
    if (this.navigateUrl == '/doctor-appointment/add-patient-appointments') {
      this.routingID = 'Doctor Appointment';
      // this.showconsultId = 'Patient ID';
    } else if (this.navigateUrl == '/doctor/add-patient-appointments') {
      this.routingID = 'Doctor Appointment';
      // this.showconsultId = 'Consult ID';
    } else if (this.navigateUrl == '/doctor/add-patient-appointments?PID') {
      this.routingID = 'Show Patient Profile';
      this.navigation = true;
    } else {
      this.routingID = 'Patient';
    }
  }
  goBack() {
    this.location.back();
  }

  EditData(ID) {
    
    this.patientAppointmentService
      .getPatientAppointmentEditForm(ID)
      .subscribe((response) => {
        this.forms.push(response['result']);
      });
  }

  getFormFields(PID) {
    this.patientAppointmentService.getAppointmentForm(PID).subscribe((data) => {
      this.forms.push(data['result']);
    });
  }

  SubmitData(data) {
    if (this.ID != null && this.ID != undefined && this.ID != '') {
      data['ID'] = this.ID;
      if(!this.copy){
        this.patientAppointmentService.submitData(data).subscribe((response) => {
          if (response.hasOwnProperty('msg')) {
            this.toast.success({
              detail: 'Success',
              summary: response['msg'],
              duration: ApiService.PopupTimeout,
            });

            if (
              this.navigateUrl == '/doctor-appointment/add-patient-appointments'
            ) {
              this.router.navigate(['/doctor-appointment']);
            } else if (this.navigateUrl == '/doctor/add-patient-appointments') {
              this.router.navigate(['/doctor/doctor-appointment-dashboard']);
            } else {
              this.router.navigate(['/master/patient-appointments']);
            }
          } else if (response.hasOwnProperty('err')) {
            this.toast.error({
              detail: 'Error Message',
              summary: response['err'],
              duration: ApiService.PopupTimeout,
            });
          }
        });
      }
        else{
          this.patientAppointmentService.copyAppointment(data).subscribe((response) => {
            if (response.hasOwnProperty('msg')) {
              this.toast.success({
                detail: 'Success',
                summary: response['msg'],
                duration: ApiService.PopupTimeout,
              });

              if (
                this.navigateUrl == '/doctor-appointment/add-patient-appointments'
              ) {
                this.router.navigate(['/doctor-appointment']);
              } else if (this.navigateUrl == '/doctor/add-patient-appointments') {
                this.router.navigate(['/doctor/doctor-appointment-dashboard']);
              } else {
                this.router.navigate(['/master/patient-appointments']);
              }
            } else if (response.hasOwnProperty('err')) {
              this.toast.error({
                detail: 'Error Message',
                summary: response['err'],
                duration: ApiService.PopupTimeout,
              });
            }
          });
        }

    } else {
      if (this.PID != null && this.PID != undefined && this.PID != '') {
        data['pname'] = this.PID;
      }
      this.patientAppointmentService.submitData(data).subscribe((response) => {
        if (response.hasOwnProperty('msg')) {
          this.toast.success({
            detail: 'Success',
            summary: response['msg'],
            duration: ApiService.PopupTimeout,
          });
          if (
            this.navigateUrl == '/doctor-appointment/add-patient-appointments'
          ) {
            this.router.navigate(['/doctor-appointment']);
          } else if (
            this.navigateUrl2 == '/patient/add-patient-appointments?PID'
          ) {
            this.router.navigate(['patient/show-patient-profile'], {
              queryParams: { PID: this.PID },
            });
          } else {
            this.router.navigate(['master/patient-appointments']);
          }
        } else if (response.hasOwnProperty('err')) {
          this.toast.error({
            detail: 'Error Message',
            summary: response['err'],
            duration: ApiService.PopupTimeout,
          });
        }
      });
    }
  }
}
