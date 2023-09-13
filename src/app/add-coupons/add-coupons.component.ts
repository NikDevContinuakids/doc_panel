import { Component, OnInit } from '@angular/core';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-add-coupons',
  templateUrl: './add-coupons.component.html',
  styleUrls: ['./add-coupons.component.scss']
})
export class AddCouponsComponent implements OnInit {
  forms: any[];
  submitButtonTitle: string;
  ID: any;
  PID
  constructor(    private histservice: historyService ,
    private toast: NgToastService
    ) { }

  ngOnInit(): void {
    
    this.PID=localStorage.getItem('routingPID');

    this.submitButtonTitle = 'Submit';
    this.getFormFields();

  }

  getFormFields() {
    this.histservice.getAddNewCouponForm().subscribe(data =>{
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
      } else if (data.hasOwnProperty('err')) {

      }
    })
  }
  SubmitData(data) {
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      data["ID"] = this.ID;
      this.histservice.submitNewCoupon(data).subscribe(response => {
        if (response.msg) {
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
        }
      });
    }
    else {
      data["PID"] = this.ID;
      this.histservice.submitNewCoupon(data).subscribe(response => {
        if (response.msg) {
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
        }
      });
    }
}
}
