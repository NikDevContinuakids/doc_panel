import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DoctorService } from '../common/services/doctor.service';
import { PatientAppointmentService } from '../common/services/PatientAppointments.service';
@Component({
  selector: 'app-patient-appointments',
  templateUrl: './patient-appointments.component.html',
  styleUrls: ['./patient-appointments.component.scss']
})
export class PatientAppointmentsComponent implements OnInit {
  public searchflds: any[] = [];
  public form: FormGroup;
  columnData :any[]= [];
  columnData2 :any= [];
  rowData = [];
  floorData = [];
  showSpinner = false;
  rowData2: any;
  constructor(
    private appointmentService: PatientAppointmentService,
    private toast: NgToastService,
    private obj_DoctorService: DoctorService,
    private router: Router,
  ) { }

  ngOnInit() {
    this.showSpinner = true;
    this.getSearchField();
    this.getPatientDetails();
    this.userRightsData();
  }

  rightsData;
  rightsDataView;
  rightsDataAdd;
  rightsDataDelete;
  rightsDataActive;
  rightsDataEdit;
  notRights;
  userRightsData() {
    let pageUrl;
    pageUrl = this.router.url.split('/');
    pageUrl = pageUrl[2];
    let obj = {};
    obj['pageUrl'] = pageUrl;
    this.obj_DoctorService.userRightsData(obj).subscribe((response) => {
      this.rightsData = response['result'];
      this.rightsDataView = response['result'][0]['Assign'];
      this.rightsDataAdd = response['result'][1]['Assign'];
      this.rightsDataEdit = response['result'][2]['Assign'];
      this.rightsDataDelete = response['result'][3]['Assign'];
      this.rightsDataActive = response['result'][4]['Assign'];

      if(this.rightsDataView==false && this.rightsDataAdd==false
        && this.rightsDataDelete==false && this.rightsDataActive==false && this.rightsDataEdit==false){
          this.notRights = 'You are not allowed to this page';
      }
    });
  }

  getPatientDetails() {
    this.appointmentService.getAppointment().subscribe(data => {
      this.showSpinner = false;
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData2 = data['result'];
    });
  }

  getSearchField() {
    this.appointmentService.getSearchPatientAppointmentForm().subscribe(data => {
      this.searchflds.push(data['result']);
    });
  }

  searchData(data) {
    this.appointmentService.getpatientAppointmentSearchDtls(data).subscribe(data=> {
      // this.columnData = Object(response['result'][0]);
      this.columnData = Object.keys(data['result'][0]);

            this.columnData.splice(0, 1);
      this.rowData2 = data['result'];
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
