import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { PatientAppointmentService } from '../common/services/PatientAppointments.service';
@Component({
  selector: 'app-patient-appointments',
  templateUrl: './patient-appointments.component.html',
  styleUrls: ['./patient-appointments.component.scss']
})
export class PatientAppointmentsComponent implements OnInit {
  public searchflds: any[] = [];
  public form: FormGroup;
  columnData = [];
  rowData = [];
  floorData = [];

  constructor(
    private appointmentService: PatientAppointmentService,
    private toast: NgToastService,
  ) { }

  ngOnInit() {
    this.getSearchField();
    this.getPatientDetails();
  }

  getPatientDetails() {
    this.appointmentService.getAppointment().subscribe(data => {
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = data['result'];
    });
  }

  getSearchField() {
    this.appointmentService.getSearchPatientAppointmentForm().subscribe(data => {
      this.searchflds.push(data['result']);
    });
  }

  searchData(data) {
    this.appointmentService.getpatientAppointmentSearchDtls(data).subscribe(response => {
      this.columnData = Object.keys(response['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = response['result'];
    });
  }

  DeleteRow(ID) {
    if(confirm("Are you sure to delete this?")) {
    this.appointmentService.DeletePatientAppointment(ID).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
      this.getPatientDetails();
    });
  }
  }

}
