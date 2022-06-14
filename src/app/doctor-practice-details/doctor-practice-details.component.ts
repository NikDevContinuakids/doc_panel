import { Component, OnInit } from '@angular/core';
import { DoctorService } from '../common/services/doctor.service';

@Component({
  selector: 'app-doctor-practice-details',
  templateUrl: './doctor-practice-details.component.html',
  styleUrls: ['./doctor-practice-details.component.scss']
})
export class DoctorPracticeDetailsComponent implements OnInit {
  public forms: any[] = [];
  submitButtonTitle = 'Submit';

  constructor( private doctorService: DoctorService) { }

  ngOnInit(): void {
    this.getFields();
  }

  getFields() {

    this.forms.push([
      {
        type: 'datalist',
        name: 'OrganisationName',
        label: 'Organisation Name',
        value: '',
        validations: [
          {
            name: 'required',
            pattern: '',
            message: 'Name Required',
          },
        ],
        align: null,
        formControlName: 'OrganisationName',
        multiline: false,
        options: [
          {
            ID: 1,
            Name: 'India',
          },
          {
            ID: 2,
            Name: 'Russia',
          },
          {
            ID: 3,
            Name: 'Australia',
          },
          {
            ID: 4,
            Name: 'USA',
          },
        ],
      },
      {
        type: 'datalist',
        name: 'clinicname',
        label: 'Practice/Clinic Name',
        value: '',
        validations: [
          {
            name: 'required',
            pattern: '',
            message: 'Name Required',
          },
        ],
        formControlName: 'clinicname',
        className: 'col-sm-3',
        options: [
          {
            ID: 1,
            Name: 'Clinic 1',
          },
          {
            ID: 2,
            Name: 'Clinic 2',
          },
          {
            ID: 3,
            Name: 'Clinic 3',
          },
          {
            ID: 4,
            Name: 'Clinic 4',
          },
        ],
        multiline: false,
      },
      {
        type: 'text',
        name: 'Address',
        label: 'Address',
        value: '',
        validations: [
          {
            name: 'required',
            pattern: '',
            message: 'Name Required',
          },
        ],
        align: null,
        formControlName: 'Address',
        multiline: false,
      },
      {
        type: 'row',
        name: '',
        label: '',
        value: '',
        validations: [],
        align: '1h',
        formControlName: '',
        multiline: false,
        childControl: [
          {
            type: 'text',
            name: 'Pincode',
            label: 'Pin Code',
            value: '',
            validations: [
              {
                name: 'required',
                pattern: '',
                message: 'Name Required',
              },
            ],
            align: null,
            formControlName: 'Pincode',
            multiline: false,
            className: 'col-sm-3',
          },
          {
            type: 'datalist',
            name: 'country',
            label: 'Country',
            value: '',
            validations: [
              {
                name: 'required',
                pattern: '',
                message: 'Name Required',
              },
            ],
            formControlName: 'country',
            className: 'col-sm-3',
            options: [
              {
                ID: 1,
                Name: 'India',
              },
              {
                ID: 2,
                Name: 'Russia',
              },
              {
                ID: 3,
                Name: 'Australia',
              },
              {
                ID: 4,
                Name: 'USA',
              },
            ],
            multiline: false,
          },
          {
            type: 'datalist',
            name: 'state',
            label: 'State',
            value: '',
            validations: [
              {
                name: 'required',
                pattern: '',
                message: 'Name Required',
              },
            ],
            className: 'col-sm-3',
            options: [
              {
                ID: 1,
                Name: 'India',
              },
              {
                ID: 2,
                Name: 'Russia',
              },
              {
                ID: 3,
                Name: 'Australia',
              },
              {
                ID: 4,
                Name: 'USA',
              },
            ],
            formControlName: 'state',
            multiline: false,
          },
          {
            type: 'datalist',
            name: 'city',
            label: 'City',
            value: '',
            validations: [
              {
                name: 'required',
                pattern: '',
                message: 'Name Required',
              },
            ],
            formControlName: 'city',
            className: 'col-sm-3',
            options: [
              {
                ID: 1,
                Name: 'India',
              },
              {
                ID: 2,
                Name: 'Russia',
              },
              {
                ID: 3,
                Name: 'Australia',
              },
              {
                ID: 4,
                Name: 'USA',
              },
            ],
            multiline: false,
          },
        ],
      },
      {
        type: 'text',
        name: 'landline',
        label: 'LandLine',
        value: '',
        validations: [
          {
            name: 'required',
            pattern: '',
            message: 'Name Required',
          },
        ],
        align: null,
        formControlName: 'landline',
        multiline: false,
      },
      {
        type: 'row',
        name: '',
        label: '',
        value: '',
        validations: [],
        align: '1h',
        formControlName: '',
        multiline: false,
        childControl: [
          {
            type: 'text',
            name: 'Mobile1',
            label: 'Mobile Number 1',
            value: '',
            validations: [
              {
                name: 'required',
                pattern: '',
                message: 'Name Required',
              },
            ],
            align: null,
            formControlName: 'Mobile1',
            multiline: false,
            className: 'col-sm-6',
            showToggle: {
              type: 'togglebutton',
              name: 'Mobile1toggle',
              label: 'Do not display anywhere',
              value: false,
              formControlName: 'Mobile1toggle',
              validations: [],
            },
          },
          {
            type: 'text',
            name: 'Mobile2',
            label: 'Mobile Number 2',
            value: '',
            validations: [
              {
                name: 'required',
                pattern: '',
                message: 'Required',
              },
            ],
            align: null,
            formControlName: 'Mobile2',
            multiline: false,
            className: 'col-sm-6',
            showToggle: {
              type: 'togglebutton',
              name: 'Mobile2toggle',
              label: 'Do not display anywhere',
              value: false,
              formControlName: 'Mobile2toggle',
              validations: [],
            },
          },
        ],
      },
      // {
      //   type: 'text',
      //   name: 'Mobile',
      //   label: 'Mobile',
      //   value: '',
      //   validations: [
      //     {
      //       name: 'required',
      //       pattern: '',
      //       message: 'Name Required',
      //     },
      //   ],
      //   align: null,
      //   formControlName:'Mobile',
      //   multiline: false
      // },
      {
        type: 'text',
        name: 'cliniccponsultfee',
        label: 'Clinic Consultation Fee (INR)',
        value: '',
        validations: [
          {
            name: 'required',
            pattern: '',
            message: 'Name Required',
          },
        ],
        align: null,
        formControlName: 'cliniccponsultfee',
        multiline: false,
      },
      {
        type: 'text',
        name: 'visitfeeusd',
        label: 'Clinic Visit Fee (USD)',
        value: '',
        validations: [
          {
            name: 'required',
            pattern: '',
            message: 'Name Required',
          },
        ],
        align: null,
        formControlName: 'visitfeeusd',
        multiline: false,
      },
      {
        type: 'table',
        name: 'onlineAvailability',
        label: 'Online Availability – Select Time Slot',
        value: '',
        validations: [
          {
            name: 'required',
            pattern: '',
            message: 'Name Required',
          },
        ],
        columnData: ['Day', 'Slot'],
        rowData: [
          {
            Day: 'Sunday',
            Slot_0: [1],
          },
          {
            Day: 'Monday',
            Slot_1: [1],
          },
          {
            Day: 'Tuesday',
            Slot_2: [1],
          },
          {
            Day: 'Wednesday',
            Slot_3: [1],
          },
          {
            Day: 'Thursday',
            Slot_4: [1],
          },
          {
            Day: 'Friday',
            Slot_5: [1],
          },
          {
            Day: 'Saturday',
            Slot_6: [1],
          },
        ],
        align: null,
        formControlName: 'onlineAvailability',
        multiline: false,
      },
      {
        type: 'text',
        name: 'onlinefeeinr',
        label: 'Online Consultation Fee (INR)',
        value: '',
        validations: [
          {
            name: 'required',
            pattern: '',
            message: 'Name Required',
          },
        ],
        align: null,
        formControlName: 'onlinefeeinr',
        multiline: false,
      },
      {
        type: 'text',
        name: 'onlinefeeusd',
        label: 'Online Consultation Fee (USD)',
        value: '',
        validations: [
          {
            name: 'required',
            pattern: '',
            message: 'Name Required',
          },
        ],
        align: null,
        formControlName: 'onlinefeeusd',
        multiline: false,
      },
      {
        type: 'text',
        name: 'digitalSign',
        label: 'Digital Signature for e-Prescriptions',
        value: '',
        validations: [
          {
            name: 'required',
            pattern: '',
            message: 'Name Required',
          },
        ],
        align: null,
        formControlName: 'digitalSign',
        multiline: false,
      },
    ]);

    // this.forms.push(
    //   [
    //     {
    //       type: 'datalist',
    //       name: 'clinicname',
    //       label: 'Practice/Clinic Name',
    //       value: '',
    //       validations: [
    //         {
    //           name: 'required',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //       ],
    //       formControlName:'clinicname',
    //       className: 'col-sm-3',
    //       options: [
    //         {
    //           "ID": 1,
    //           "Name": "Clinic 1"
    //         },
    //         {
    //           "ID": 2,
    //           "Name": "Clinic 2"
    //         },
    //         {
    //           "ID": 3,
    //           "Name": "Clinic 3"
    //         },
    //         {
    //           "ID": 4,
    //           "Name": "Clinic 4"
    //         }
    //       ],
    //       multiline: false
    //     },
    //     {
    //       type: 'text',
    //       name: 'Address',
    //       label: 'Address',
    //       value: '',
    //       validations: [
    //         {
    //           name: 'required',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //       ],
    //       align: null,
    //       formControlName:'Address',
    //       multiline: false
    //     },
    //     {
    //       type: 'row',
    //       name: '',
    //       label: '',
    //       value: '',
    //       validations: [],
    //       align: '1h',
    //       formControlName:'',
    //       multiline: false,
    //       childControl: [
    //         {
    //           type: 'text',
    //           name: 'Pincode',
    //           label: 'Pin Code',
    //           value: '',
    //           validations: [
    //             {
    //               name: 'required',
    //               pattern: '',
    //               message: 'Name Required',
    //             },
    //           ],
    //           align: null,
    //           formControlName:'Pincode',
    //           multiline: false,
    //           className: 'col-sm-3',
    //         },
    //         {
    //           type: 'datalist',
    //           name: 'country',
    //           label: 'Country',
    //           value: '',
    //           validations: [
    //             {
    //               name: 'required',
    //               pattern: '',
    //               message: 'Name Required',
    //             },
    //           ],
    //           formControlName:'country',
    //           className: 'col-sm-3',
    //           options: [
    //             {
    //               "ID": 1,
    //               "Name": "India"
    //             },
    //             {
    //               "ID": 2,
    //               "Name": "Russia"
    //             },
    //             {
    //               "ID": 3,
    //               "Name": "Australia"
    //             },
    //             {
    //               "ID": 4,
    //               "Name": "USA"
    //             }
    //           ],
    //           multiline: false
    //         },
    //         {
    //           type: 'datalist',
    //           name: 'state',
    //           label: 'State',
    //           value: '',
    //           validations: [
    //             {
    //               name: 'required',
    //               pattern: '',
    //               message: 'Name Required',
    //             },
    //           ],
    //           className: 'col-sm-3',
    //           options: [
    //             {
    //               "ID": 1,
    //               "Name": "India"
    //             },
    //             {
    //               "ID": 2,
    //               "Name": "Russia"
    //             },
    //             {
    //               "ID": 3,
    //               "Name": "Australia"
    //             },
    //             {
    //               "ID": 4,
    //               "Name": "USA"
    //             }
    //           ],
    //           formControlName:'state',
    //           multiline: false
    //         },
    //         {
    //           type: 'datalist',
    //           name: 'city',
    //           label: 'City',
    //           value: '',
    //           validations: [
    //             {
    //               name: 'required',
    //               pattern: '',
    //               message: 'Name Required',
    //             },
    //           ],
    //           formControlName:'city',
    //           className: 'col-sm-3',
    //           options: [
    //             {
    //               "ID": 1,
    //               "Name": "India"
    //             },
    //             {
    //               "ID": 2,
    //               "Name": "Russia"
    //             },
    //             {
    //               "ID": 3,
    //               "Name": "Australia"
    //             },
    //             {
    //               "ID": 4,
    //               "Name": "USA"
    //             }
    //           ],
    //           multiline: false
    //         }
    //       ]
    //     },
    //     {
    //       type: 'text',
    //       name: 'landline',
    //       label: 'LandLine',
    //       value: '',
    //       validations: [
    //         {
    //           name: 'required',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //       ],
    //       align: null,
    //       formControlName:'landline',
    //       multiline: false
    //     },
    //     {
    //       type: 'row',
    //       name: '',
    //       label: '',
    //       value: '',
    //       validations: [],
    //       align: '1h',
    //       formControlName:'',
    //       multiline: false,
    //       childControl: [
    //         {
    //           type: 'text',
    //           name: 'Mobile1',
    //           label: 'Mobile Number 1',
    //           value: '',
    //           validations: [
    //             {
    //               name: 'required',
    //               pattern: '',
    //               message: 'Name Required',
    //             },
    //           ],
    //           align: null,
    //           formControlName:'Mobile1',
    //           multiline: false,
    //           className: 'col-sm-6',
    //           showToggle: {
    //             type: 'togglebutton',
    //             name: 'Mobile1toggle',
    //             label: 'Do not display anywhere',
    //             value: false,
    //             formControlName:'Mobile1toggle',
    //             validations: [],
    //           }
    //         },
    //         {
    //           type: 'text',
    //           name: 'Mobile2',
    //           label: 'Mobile Number 2',
    //           value: '',
    //           validations: [
    //             {
    //               name: 'required',
    //               pattern: '',
    //               message: 'Required',
    //             }
    //           ],
    //           align: null,
    //           formControlName:'Mobile2',
    //           multiline: false,
    //           className: 'col-sm-6',
    //           showToggle: {
    //             type: 'togglebutton',
    //             name: 'Mobile2toggle',
    //             label: 'Do not display anywhere',
    //             value: false,
    //             formControlName:'Mobile2toggle',
    //             validations: [],
    //           }
    //         },
    //       ]
    //     },
    //     // {
    //     //   type: 'text',
    //     //   name: 'Mobile',
    //     //   label: 'Mobile',
    //     //   value: '',
    //     //   validations: [
    //     //     {
    //     //       name: 'required',
    //     //       pattern: '',
    //     //       message: 'Name Required',
    //     //     },
    //     //   ],
    //     //   align: null,
    //     //   formControlName:'Mobile',
    //     //   multiline: false
    //     // },
    //     {
    //       type: 'text',
    //       name: 'cliniccponsultfee',
    //       label: 'Clinic Consultation Fee (INR)',
    //       value: '',
    //       validations: [
    //         {
    //           name: 'required',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //       ],
    //       align: null,
    //       formControlName:'cliniccponsultfee',
    //       multiline: false
    //     },
    //     {
    //       type: 'text',
    //       name: 'visitfeeusd',
    //       label: 'Clinic Visit Fee (USD)',
    //       value: '',
    //       validations: [
    //         {
    //           name: 'required',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //       ],
    //       align: null,
    //       formControlName:'visitfeeusd',
    //       multiline: false
    //     },
    //     {
    //       type: 'table',
    //       name: 'onlineAvailability',
    //       label: 'Online Availability – Select Weekdays and Time Slot',
    //       value: '',
    //       validations: [
    //         {
    //           name: 'required',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //       ],
    //       columnData: ['Day', 'Slot'],
    //       rowData: [
    //         {
    //           Day: 'Sunday',
    //           Slot_0: [1]
    //         },
    //         {
    //           Day: 'Monday',
    //           Slot_1: [1]
    //         },
    //         {
    //           Day: 'Tuesday',
    //           Slot_2: [1]
    //         },
    //         {
    //           Day: 'Wednesday',
    //           Slot_3: [1]
    //         },
    //         {
    //           Day: 'Thursday',
    //           Slot_4: [1]
    //         },
    //         {
    //           Day: 'Friday',
    //           Slot_5: [1]
    //         },
    //         {
    //           Day: 'Saturday',
    //           Slot_6: [1]
    //         },
    //       ],
    //       align: null,
    //       formControlName:'onlineAvailability',
    //       multiline: false
    //     },
    //     {
    //       type: 'text',
    //       name: 'onlinefee',
    //       label: 'Online Consultation Fees',
    //       value: '',
    //       validations: [
    //         {
    //           name: 'required',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //       ],
    //       align: null,
    //       formControlName:'onlinefee',
    //       multiline: false
    //     },
    //     {
    //       type: 'text',
    //       name: 'digitalSign',
    //       label: 'Digital Signature for e-Prescriptions',
    //       value: '',
    //       validations: [
    //         {
    //           name: 'required',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //       ],
    //       align: null,
    //       formControlName:'digitalSign',
    //       multiline: false
    //     }
    //   ]
    // );
  }

  SubmitData(data) {
    // this.doctorService.submitPraticeData(data).subscribe((data) => {
    //   alert(data.msg);
    // });
  }

}
