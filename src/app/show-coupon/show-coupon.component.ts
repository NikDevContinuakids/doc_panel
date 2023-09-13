import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { PatientregistrationService } from '../common/services/patient-registration.service';

@Component({
  selector: 'app-show-coupon',
  templateUrl: './show-coupon.component.html',
  styleUrls: ['./show-coupon.component.scss']
})
export class ShowCouponComponent implements OnInit {
  PID: string;
  public searchflds: any[] = [];
  public form: FormGroup;
  columnData = [];
  rowData = [];
  // showSpinner = false;
  filterString= "";

  constructor(
    private patientService: PatientregistrationService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ) { }

  ngOnInit(): void {
    // this.showSpinner = true;

    this.route.queryParams.subscribe(params => {
      this.PID = params['PID'];
    });
    // this.getSearchField();
    // this.getPatientCredit(this.PID);
    this.columnData = [
      {
        "headername": "S.No."
      },
      {
        "headername": "Code"
      },
      {
        "headername": "Type"
      },
      {
        "headername": "Discount (%)"
      },
      {
        "headername": "Validity"
      },
      {
        "headername": "HCP"
      },
    ]
    this.rowData = [
      {
        "slno": 1,
        "code": 232333,
        "type": "Casual",
        "discount": 500,
        "validity": 2,
        "hcp": "Deepak",
      },
      {
        "slno": 2,
        "code": 112212,
        "type": "Formal",
        "discount": 1000,
        "validity": 3,
        "hcp": "Himanshu",
      }
    ]
    // this.getCouponDetails();
  }

  // getCouponDetails() {
  //   this.patientService.getPatient().subscribe(data => {
  //     this.showSpinner = false;
  //     this.columnData = Object.keys(data['result'][0]);
  //     this.columnData.splice(0, 1);
  //     this.rowData = data['result'];
  //   });
  // }


  // getSearchField() {
  //   this.patientService.searchCreditForm().subscribe(data => {
  //     this.searchflds.push(data['result']);
  //   });
  // }
  // getPatientCredit(PID) {
  //   this.patientService.getPatientCredit(PID).subscribe(data => {
  //     this.columnData = Object.keys(data['result'][0]);
  //     this.columnData.splice(0, 1);
  //     this.rowData = data['result'];
  //   });
  // }

  // searchData(data) {
  //   if (this.PID != null && this.PID != undefined && this.PID != "") {
  //     data["PID"] = this.PID;
  //   }
  //   this.patientService.searchCreditDtl(data).subscribe(response => {
  //     this.columnData = Object.keys(response['result'][0]);
  //     this.columnData.splice(0, 1);
  //     this.rowData = response['result'];
  //   });
  // }

  // DeleteRow(ID) {
  //   if (confirm("Are you sure to delete this?")) {
  //     this.patientService.DeletePatientCredit(ID).subscribe(response => {
  //       if(response.hasOwnProperty('msg')){
  //         this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
  //       } else if(response.hasOwnProperty('err')){
  //         this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
  //       }
  //       this.getPatientCredit(this.PID);
  //     });
  //   }
  // }

}
