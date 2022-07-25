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
        // alert(response.msg);
        console.log(response);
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
        // alert(response.msg);
        console.log(response);
        if (response.msg) {
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
        }
      });
    }
  }

  getFormFields() {
    // this.patientService.AddPackageForm().subscribe(data => {
    // this.forms.push(data['result']);
    //alert(JSON.stringify(data['result']));   
    this.forms.push(

      [

        {
          "type": "row",
          "name": "",
          "formControlName": "",
          "label": "",
          "align": "1h",
          "value": "",
          "className": "",
          "controlType": "",
          "multiline": true,
          "childControl": [

            {
              "type": "text",
              "name": "Name",
              "className": "col-sm-3",
              "formControlName": "Name",
              "label": "Package Name",
              "align": null,
              "value": ""
            },
            {
              "type": "dropdown",
              "name": "packagetype",
              "className": "col-sm-2",
              "formControlName": "packagetype",
              "label": "Package Type",
              "align": null,
              "value": "",
              "options": [
                {
                  "key": 47,
                  "label": "Limited"
                },
                {
                  "key": 46,
                  "label": "Unlimited"
                }
              ]
            },
            {
              "type": "dropdown",
              "name": "OrganisationName",
              "className": "col-sm-2",
              "formControlName": "OrganisationName",
              "label": "Organisation",
              "align": null,
              "value": "52",
              "options": [
                {
                  "key": 52,
                  "label": "Continua Kids"
                },
              ]
            },
            {
              "type": "dropdown",
              "name": "Clinic",
              "className": "col-sm-2",
              "formControlName": "Clinic",
              "label": "Clinic",
              "align": null,
              "value": "",
              "options": [
                {
                  "key": 11,
                  "label": "E.K Clinic"
                },
              ]
            },
            {
              "type": "datetime-local",
              "name": "effectdate",
              "className": "col-sm-3",
              "formControlName": "effectdate",
              "label": "Effective Date",
              "align": null,
              "value": ""
            },
          ],
        },

        {
          type: 'table1',
          name: 'AddPackageService',
          value: '',
          validations: [
            {
              name: 'required',
              pattern: '',
              message: 'Name Required',
            },
          ],

          rowData: [
            {
              type: 'multiSlot1',
              Day: 'Package_Servies',
              Slot_0: [{
                "type": "text",
                "name": "packageservices",
                "className": "col-sm-3",
                "formControlName": "packageservices",
                "label": "Transaction ID",
                "align": null,
                "value": ""
              }],
            },

          ],
          align: null,
          formControlName: 'AddPackageService',
          multiline: false,
        },

        // {
        //   "type": "row",
        //   "name": "",
        //   "formControlName": "",
        //   "label": "",
        //   "align": "1h",
        //   "value": "",
        //   "className": "",
        //   "controlType": "",
        //   "multiline": true,
        //   "childControl": [

        //     {
        //       "type": "text",
        //       "name": "MP_ServiceName",
        //       "className": "col-sm-3",
        //       "formControlName": "MP_ServiceName",
        //       "label": "Service Name",
        //       "align": null,
        //       "value": ""
        //     },
        //     {
        //       "type": "text",
        //       "name": "Name",
        //       "className": "col-sm-2",
        //       "formControlName": "Name",
        //       "label": "Price",
        //       "align": null,
        //       "value": ""
        //     },
        //     {
        //       "type": "text",
        //       "name": "Name",
        //       "className": "col-sm-2",
        //       "formControlName": "Name",
        //       "label": "Session",
        //       "align": null,
        //       "value": ""
        //     },
        //     {
        //       "type": "text",
        //       "name": "Name",
        //       "className": "col-sm-2",
        //       "formControlName": "Name",
        //       "label": "Total Cost",
        //       "align": null,
        //       "value": ""
        //     },
        //     {
        //       "type": "text",
        //       "name": "Name",
        //       "className": "col-sm-3",
        //       "formControlName": "Name",
        //       "label": "Valid {months}",
        //       "align": null,
        //       "value": ""
        //     },
        //     // Remove Button
        //     //Add Button
        //   ]
        // },


        {
          "type": "row",
          "name": "",
          "formControlName": "",
          "label": "",
          "align": "1h",
          "value": "",
          "className": "",
          "controlType": "",
          "multiline": true,
          "childControl": [

            {
              "type": "label",
              "name": "",
              "className": "col-sm-3 fw-bolder",
              "label": "Package Price",
              "align": null,

            },

            {
              "type": "text",
              "name": "Tax",
              "className": "col-sm-4",
              "formControlName": "Tax",
              "label": "Tax",
              "align": null,
              "value": ""
            },
            {
              "type": "text",
              "name": "Amount",
              "className": "col-sm-5",
              "formControlName": "Amount",
              "label": "Amount",
              "align": null,
              "value": ""
            },



          ]
        },
        {
          "type": "row",
          "name": "",
          "formControlName": "",
          "label": "",
          "align": "1h",
          "value": "",
          "className": "",
          "controlType": "",
          "multiline": true,
          "childControl": [

            {
              "type": "label",
              "name": "",
              "className": "col-sm-3 fw-bolder",
              "label": "Discount",
              "align": null,

            },

            {
              "type": "dropdown",
              "name": "discounttype",
              "className": "col-sm-3",
              "formControlName": "discounttype",
              "label": "Discount Type",
              "align": null,
              "value": "",
              "options": [
                {
                  "key": 10,
                  "label": "Amount"
                },
                {
                  "key": 20,
                  "label": "Percentage"
                }
              ]
            },
            {
              "type": "text",
              "name": "Discount",
              "formControlName": "Discount",
              "label": "Discount",
              "className": "col-sm-3",
              "align": null,
              "value": ""
            },
            {
              "type": "text",
              "name": "Discountreason",
              "className": "col-sm-3",
              "formControlName": "Discountreason",
              "label": "Discount Reason",
              "align": null,
              "value": ""
            },
          ]
        },
        {
          "type": "row",
          "name": "",
          "formControlName": "",
          "label": "",
          "align": "1h",
          "value": "",
          "className": "",
          "controlType": "",
          "multiline": true,
          "childControl": [

            {
              "type": "label",
              "name": "",
              "className": "col-sm-3 fw-bolder",
              "label": "Amount Payable",
              "align": null,

            },

            {
              "type": "text",
              "name": "totalpayamt",
              "className": "col-sm-9",
              "formControlName": "totalpayamt",
              "label": "Total Payable Amount",
              "align": null,
              "value": ""
            },
          ]
        },
        {
          "type": "row",
          "name": "",
          "formControlName": "",
          "label": "",
          "align": "1h",
          "value": "",
          "className": "",
          "controlType": "",
          "multiline": true,
          "childControl": [

            {
              "type": "label",
              "name": "",
              "className": "col-sm-3 fw-bold",
              "label": "Amount Paid",
              "align": null,

            },
            {
              "type": "text",
              "name": "amountpaid",
              "className": "col-sm-3",
              "formControlName": "amountpaid",
              "label": "Amount Paid",
              "align": null,
              "value": ""
            },
            {
              "type": "label",
              "name": "",
              "className": "col-sm-3 fw-bold",
              "label": "Amount Balance",
              "align": null,

            },
            {
              "type": "text",
              "name": "amountbalance",
              "className": "col-sm-3",
              "formControlName": "amountbalance",
              "label": "Amount Balance",
              "align": null,
              "value": ""
            },
          ]
        },

        {
          type: 'table2',
          name: 'AddPackagePayment',
          value: '',
          validations: [
            {
              name: 'required',
              pattern: '',
              message: 'Name Required',
            },
          ],
          // columnData: ['Day', 'Slot'],
          rowData: [
            {
              type: 'multiSlot2',
              Day: 'Package_Payment',
              Slot_0: [{
                "type": "text",
                "name": "packagepayment",
                "className": "col-sm-3",
                "formControlName": "packagepayment",
                "label": "Transaction ID",
                "align": null,
                "value": ""
              },
              ],
            },

          ],
          align: null,
          formControlName: 'AddPackagePayment',
          multiline: false,
        },

        // {
        //   "type": "row",
        //   "name": "",
        //   "formControlName": "",
        //   "label": "",
        //   "align": "1h",
        //   "value": "",
        //   "className": "",
        //   "controlType": "",
        //   "multiline": true,
        //   "childControl": [

        //     {
        //       "type": "label",
        //       "name": "",
        //       "className": "col-sm-3 fw-bold",
        //       "label": "Payment Modes",
        //       "align": null,

        //     },
        //     {
        //       "type": "dropdown",
        //       "name": "paymode",
        //       "className": "col-sm-3",
        //       "formControlName": "paymode",
        //       "label": "Payment Mode",
        //       "align": null,
        //       "value": "",
        //       "options": [
        //         {
        //           "key": 1,
        //           "label": "Cash"
        //         },
        //         {
        //           "key": 2,
        //           "label": "Card"
        //         },
        //         {
        //           "key": 3,
        //           "label": "Cheque"
        //         },
        //         {
        //           "key": 4,
        //           "label": "Online"
        //         },
        //         {
        //           "key": 5,
        //           "label": "UPI"
        //         },
        //         {
        //           "key": 6,
        //           "label": "Prepaid (0)"
        //         }
        //       ]
        //     },
        //     {
        //       "type": "text",
        //       "name": "amount",
        //       "className": "col-sm-3",
        //       "formControlName": "amount",
        //       "label": "Amount",
        //       "align": null,
        //       "value": ""
        //     },
        //     {
        //       "type": "text",
        //       "name": "transaction",
        //       "className": "col-sm-3",
        //       "formControlName": "transaction",
        //       "label": "Transaction ID",
        //       "align": null,
        //       "value": ""
        //     }

        //   ]
        // },



      ]


      // [ 
      //   {

      //     "type": "text",
      //     "name": "Name",
      //     "formControlName": "Name",
      //     "label": "Name",
      //     "align": null,
      //     "value": ""
      //   },
      //   {
      //     "type": "dropdown",
      //     "name": "packagetype",
      //     "formControlName": "packagetype",
      //     "label": "Package Type",
      //     "align": null,
      //     "value": "",
      //     "options": [
      //       {
      //         "key": 47,
      //         "label": "Limited"
      //       },
      //       {
      //         "key": 46,
      //         "label": "Unlimited"
      //       }
      //     ]
      //   },
      //   {
      //     "type": "dropdown",
      //     "name": "OrganisationName",
      //     "formControlName": "OrganisationName",
      //     "label": "Organisation",
      //     "align": null,
      //     "value": "52",
      //     "options": [
      //       {
      //         "key": 52,
      //         "label": "Continua Kids"
      //       },
      //     ]
      //   },
      //   {
      //     "type": "dropdown",
      //     "name": "Clinic",
      //     "formControlName": "Clinic",
      //     "label": "Clinic",
      //     "align": null,
      //     "value": "",
      //     "options": [
      //       {
      //         "key": 20,
      //         "label": "da"
      //       },
      //     ]
      //   },
      //   {
      //     "type": "datetime-local",
      //     "name": "effectdate",
      //     "formControlName": "effectdate",
      //     "label": "Effective Date",
      //     "align": null,
      //     "value": ""
      //   },
      //   {
      //     "type": "text",
      //     "name": "MP_ServiceName",
      //     "formControlName": "MP_ServiceName",
      //     "label": "Service Name",
      //     "align": null,
      //     "value": ""
      //   },
      //   {
      //     "type": "text",
      //     "name": "Amount",
      //     "formControlName": "Amount",
      //     "label": "Amount",
      //     "align": null,
      //     "value": ""
      //   },
      //   {
      //     "type": "text",
      //     "name": "Tax",
      //     "formControlName": "Tax",
      //     "label": "Tax",
      //     "align": null,
      //     "value": ""
      //   },
      //   {
      //     "type": "dropdown",
      //     "name": "discounttype",
      //     "formControlName": "discounttype",
      //     "label": "Discount Type",
      //     "align": null,
      //     "value": "",
      //     "options": [
      //       {
      //         "key": 49,
      //         "label": "Amount"
      //       },
      //       {
      //         "key": 48,
      //         "label": "Percentage"
      //       }
      //     ]
      //   },
      //   {
      //     "type": "text",
      //     "name": "Discount",
      //     "formControlName": "Discount",
      //     "label": "Discount",
      //     "align": null,
      //     "value": ""
      //   },
      //   {
      //     "type": "text",
      //     "name": "Discountreason",
      //     "formControlName": "Discountreason",
      //     "label": "Discount Reason",
      //     "align": null,
      //     "value": ""
      //   },
      //   {
      //     "type": "text",
      //     "name": "totalpayamt",
      //     "formControlName": "totalpayamt",
      //     "label": "Total Payable Amount",
      //     "align": null,
      //     "value": ""
      //   },
      //   {
      //     "type": "text",
      //     "name": "amountpaid",
      //     "formControlName": "amountpaid",
      //     "label": "Amount Paid",
      //     "align": null,
      //     "value": ""
      //   },
      //   {
      //     "type": "text",
      //     "name": "amountbalance",
      //     "formControlName": "amountbalance",
      //     "label": "Amount Balance",
      //     "align": null,
      //     "value": ""
      //   },
      //   {
      //     "type": "dropdown",
      //     "name": "paymode",
      //     "formControlName": "paymode",
      //     "label": "Payment Mode",
      //     "align": null,
      //     "value": ""
      //   },
      //   {
      //     "type": "text",
      //     "name": "transaction",
      //     "formControlName": "transaction",
      //     "label": "Transaction ID",
      //     "align": null,
      //     "value": ""
      //   }
      // ],


    );
    // });
  }

}
