import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { PatientregistrationService } from '../common/services/patient-registration.service';
@Component({
  selector: 'app-patient',
  templateUrl: './patient.component.html',
  styleUrls: ['./patient.component.scss']
})
export class PatientComponent implements OnInit {
  public searchflds: any[] = [];
  public form: FormGroup;
  columnData = [];
  rowData = [];
  floorData = [];

  constructor(
    private patientService: PatientregistrationService,
    private toast: NgToastService,
  ) { }

  ngOnInit() {
    this.getSearchField();
    this.getPatientDetails();
  }

  getPatientDetails() {
    this.patientService.getPatient().subscribe(data => {
      debugger;
      this.columnData = Object.keys(data['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = data['result'];
    });
  }

  getSearchField() {
    this.patientService.searchPatientForm().subscribe(data => {
      this.searchflds.push(data['result']);
    });
  }

  searchData(data) {
    this.patientService.searchPatientDtl(data).subscribe(response => {
      this.columnData = Object.keys(response['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = response['result'];
    });
  }

  DeleteRow(ID) {
    if(confirm("Are you sure to delete this?")) {
    this.patientService.DeletePatient(ID).subscribe(response => {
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
