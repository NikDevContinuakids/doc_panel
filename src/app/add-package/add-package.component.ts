import { Component, OnInit } from '@angular/core';
import { PatientregistrationService } from '../common/services/patient-registration.service';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';

@Component({
  selector: 'app-add-package',
  templateUrl: './add-package.component.html',
  styleUrls: ['./add-package.component.scss']
})

export class AddPackageComponent implements OnInit {
  public forms: any[] = [];
  title: string;
  submitButtonTitle: string;
  ID: string;
  PID: string;
  myFiles: any[] = [];
  formData: any;
  id: any;

  constructor(
    private patientService: PatientregistrationService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ) { }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.ID = params['ID'];
      this.PID = params['PID'];
      if (this.ID != null && this.ID != undefined && this.ID != "") {
        this.title = 'Edit Package';
        this.submitButtonTitle = 'Update';
        this.EditData(this.ID);
      }
      else {
        this.getFormFields();
        this.title = 'Add Package';
        this.submitButtonTitle = 'Submit';
      }
    })
  }

  EditData(ID) {
    this.patientService.getCreditEditForm(ID).subscribe(response => {
      this.forms.push(response['result']);
    });
  }

  SubmitData(data) {
    debugger;
    if (this.ID != null && this.ID != undefined && this.ID != "") {
      data["ID"] = this.ID;
      this.patientService.AddPatientCredit(data).subscribe(response => {
        if (response.msg) {
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
        }
      });
    }
    else {
      data["PID"] = this.PID;
      this.patientService.AddPatientCredit(data).subscribe(response => {
        if (response.msg) {
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
        }
      });
    }
  }

  getFormFields() {
    this.forms.push([
      {
        "type": "difCtrlsWithAddFunc",
        "name": "PaymentModeRow",
        "formControlName": "PaymentModeRow",
        "label": "",
        "align": null,
        "value": "",
        "className": "",
        "controlType": "",
        "multiline": true,
        "childControls": [
          {
            "type": "dropdown",
            "name": "PaymentMode",
            "className": "col-sm-2 fw-bolder",
            "label": "Payment Mode",
            "align": null,
            "options": [
              {label:'option 1', key : 1},
              {label:'option 2', key : 2},
              {label:'option 3', key : 3},
              {label:'option 4', key : 4}
            ]
          },
          {
            "type": "text",
            "name": "Amount",
            "className": "col-sm-2 fw-bolder",
            "label": "Amount",
            "align": null,
          },
          {
            "type": "text",
            "name": "TransactionID",
            "className": "col-sm-2 fw-bolder",
            "label": "Transaction ID ",
            "align": null,
          },
        ],
      },
    ])
  }

}
