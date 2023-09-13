import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { PatientregistrationService } from '../common/services/patient-registration.service';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
@Component({
  selector: 'app-patient-credit',
  templateUrl: './patient-credit.component.html',
  styleUrls: ['./patient-credit.component.scss']
})
export class PatientCreditComponent implements OnInit {
  public searchflds: any[] = [];
  public form: FormGroup;
  columnData = [];
  rowData = [];
  PID: string;
  patientId: any;
  prepaidAmount
  constructor(
    private patientService: PatientregistrationService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.PID = params['PID'];
    });
    // this.patientId = JSON.parse(localStorage.getItem('PID'));

    this.getSearchField();
    this.getPatientCredit(this.PID);
  }

  getPatientCredit(PID) {
    
    // localStorage.setItem('patientID',JSON.stringify(PID));

    this.patientService.getPatientCredit(PID).subscribe(data => {
      this.columnData = Object.keys(data['result'][0].Tabdata[0]);
      this.columnData.splice(0, 1);
      this.rowData = data['result'][0].Tabdata;
      this.prepaidAmount=data['result'][0].Prepaid
    });
  }

  getSearchField() {
    this.patientService.searchCreditForm().subscribe(data => {
      this.searchflds.push(data['result']);
    });
  }

  searchData(data) {
    if (this.PID != null && this.PID != undefined && this.PID != "") {
      data["PID"] = this.PID;
    }
    this.patientService.searchCreditDtl(data).subscribe(response => {
      this.columnData = Object.keys(response['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = response['result'];
    });
  }

  DeleteRow(ID) {
    if (confirm("Do you want to cancel receipt?")) {
      this.patientService.DeletePatientCredit(ID).subscribe(response => {
        if(response.hasOwnProperty('msg')){
          this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        } else if(response.hasOwnProperty('err')){
          this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
        }
        this.getPatientCredit(this.PID);
      });
    }
  }

}
