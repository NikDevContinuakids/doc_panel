import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DoctorService } from '../common/services/doctor.service';

@Component({
  selector: 'app-doctor-practice-details',
  templateUrl: './doctor-practice-details.component.html',
  styleUrls: ['./doctor-practice-details.component.scss']
})
export class DoctorPracticeDetailsComponent implements OnInit {
  public forms: any[] = [];
  submitButtonTitle = 'Submit';
  myFiles: any[] = [];
  formData: any;
  id: any;


  constructor(private doctorService: DoctorService,
    private route: ActivatedRoute,
    private router: Router) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['ID'] != null && params['ID'] != undefined && params['ID'] != "") {
        this.id = params['ID'];
      } else {
        this.router.navigate(['/doctor-details']);
      }
    });
    this.getFields();
  }

  getFields() {
    this.doctorService.getDoctorPracticeForm(this.id).subscribe(data => {
      debugger;
      this.forms.push(data['result']);
    });
    // this.forms.push([
    //   {
    //     type: 'datalist',
    //     name: 'OrganisationName',
    //     label: 'Organisation Name',
    //     value: '',
    //     validations: [
    //       {
    //         name: 'required',
    //         pattern: '',
    //         message: 'Name Required',
    //       },
    //     ],
    //     align: null,
    //     formControlName: 'OrganisationName',
    //     multiline: false,
    //     options: [
    //       {
    //         ID: 1,
    //         Name: 'India',
    //       },
    //       {
    //         ID: 2,
    //         Name: 'Russia',
    //       },
    //       {
    //         ID: 3,
    //         Name: 'Australia',
    //       },
    //       {
    //         ID: 4,
    //         Name: 'USA',
    //       },
    //     ],
    //   },
    //   {
    //     type: 'datalist',
    //     name: 'clinicname',
    //     label: 'Practice/Clinic Name',
    //     value: '',
    //     validations: [
    //       {
    //         name: 'required',
    //         pattern: '',
    //         message: 'Name Required',
    //       },
    //     ],
    //     formControlName: 'clinicname',
    //     className: 'col-sm-3',
    //     options: [
    //       {
    //         ID: 1,
    //         Name: 'Clinic 1',
    //       },
    //       {
    //         ID: 2,
    //         Name: 'Clinic 2',
    //       },
    //       {
    //         ID: 3,
    //         Name: 'Clinic 3',
    //       },
    //       {
    //         ID: 4,
    //         Name: 'Clinic 4',
    //       },
    //     ],
    //     multiline: false,
    //   },
    //   {
    //     type: 'text',
    //     name: 'Address',
    //     label: 'Address',
    //     value: '',
    //     validations: [
    //       {
    //         name: 'required',
    //         pattern: '',
    //         message: 'Name Required',
    //       },
    //     ],
    //     align: null,
    //     formControlName: 'Address',
    //     multiline: false,
    //   },
    //   {
    //     type: 'row',
    //     name: '',
    //     label: '',
    //     value: '',
    //     validations: [],
    //     align: '1h',
    //     formControlName: '',
    //     multiline: false,
    //     childControl: [
    //       {
    //         type: 'text',
    //         name: 'Pincode',
    //         label: 'Pin Code',
    //         value: '',
    //         validations: [
    //           {
    //             name: 'required',
    //             pattern: '',
    //             message: 'Name Required',
    //           },
    //         ],
    //         align: null,
    //         formControlName: 'Pincode',
    //         multiline: false,
    //         className: 'col-sm-3',
    //       },
    //       {
    //         type: 'datalist',
    //         name: 'country',
    //         label: 'Country',
    //         value: '',
    //         validations: [
    //           {
    //             name: 'required',
    //             pattern: '',
    //             message: 'Name Required',
    //           },
    //         ],
    //         formControlName: 'country',
    //         className: 'col-sm-3',
    //         options: [
    //           {
    //             ID: 1,
    //             Name: 'India',
    //           },
    //           {
    //             ID: 2,
    //             Name: 'Russia',
    //           },
    //           {
    //             ID: 3,
    //             Name: 'Australia',
    //           },
    //           {
    //             ID: 4,
    //             Name: 'USA',
    //           },
    //         ],
    //         multiline: false,
    //       },
    //       {
    //         type: 'datalist',
    //         name: 'state',
    //         label: 'State',
    //         value: '',
    //         validations: [
    //           {
    //             name: 'required',
    //             pattern: '',
    //             message: 'Name Required',
    //           },
    //         ],
    //         className: 'col-sm-3',
    //         options: [
    //           {
    //             ID: 1,
    //             Name: 'India',
    //           },
    //           {
    //             ID: 2,
    //             Name: 'Russia',
    //           },
    //           {
    //             ID: 3,
    //             Name: 'Australia',
    //           },
    //           {
    //             ID: 4,
    //             Name: 'USA',
    //           },
    //         ],
    //         formControlName: 'state',
    //         multiline: false,
    //       },
    //       {
    //         type: 'datalist',
    //         name: 'city',
    //         label: 'City',
    //         value: '',
    //         validations: [
    //           {
    //             name: 'required',
    //             pattern: '',
    //             message: 'Name Required',
    //           },
    //         ],
    //         formControlName: 'city',
    //         className: 'col-sm-3',
    //         options: [
    //           {
    //             ID: 1,
    //             Name: 'India',
    //           },
    //           {
    //             ID: 2,
    //             Name: 'Russia',
    //           },
    //           {
    //             ID: 3,
    //             Name: 'Australia',
    //           },
    //           {
    //             ID: 4,
    //             Name: 'USA',
    //           },
    //         ],
    //         multiline: false,
    //       },
    //     ],
    //   },
    //   {
    //     type: 'text',
    //     name: 'landline',
    //     label: 'LandLine',
    //     value: '',
    //     validations: [
    //       {
    //         name: 'required',
    //         pattern: '',
    //         message: 'Name Required',
    //       },
    //     ],
    //     align: null,
    //     formControlName: 'landline',
    //     multiline: false,
    //   },
    //   {
    //     type: 'row',
    //     name: '',
    //     label: '',
    //     value: '',
    //     validations: [],
    //     align: '1h',
    //     formControlName: '',
    //     multiline: false,
    //     childControl: [
    //       {
    //         type: 'text',
    //         name: 'Mobile1',
    //         label: 'Mobile Number 1',
    //         value: '',
    //         validations: [
    //           {
    //             name: 'required',
    //             pattern: '',
    //             message: 'Name Required',
    //           },
    //         ],
    //         align: null,
    //         formControlName: 'Mobile1',
    //         multiline: false,
    //         className: 'col-sm-6',
    //         showToggle: {
    //           type: 'togglebutton',
    //           name: 'Mobile1toggle',
    //           label: 'Do not display anywhere',
    //           value: false,
    //           formControlName: 'Mobile1toggle',
    //           validations: [],
    //         },
    //       },
    //       {
    //         type: 'text',
    //         name: 'Mobile2',
    //         label: 'Mobile Number 2',
    //         value: '',
    //         validations: [
    //           {
    //             name: 'required',
    //             pattern: '',
    //             message: 'Required',
    //           },
    //         ],
    //         align: null,
    //         formControlName: 'Mobile2',
    //         multiline: false,
    //         className: 'col-sm-6',
    //         showToggle: {
    //           type: 'togglebutton',
    //           name: 'Mobile2toggle',
    //           label: 'Do not display anywhere',
    //           value: true,
    //           formControlName: 'Mobile2toggle',
    //           validations: [],
    //         },
    //       },
    //     ],
    //   },
    //   {
    //     type: 'text',
    //     name: 'cliniccponsultfee',
    //     label: 'Clinic Consultation Fee (INR)',
    //     value: '',
    //     validations: [
    //       {
    //         name: 'required',
    //         pattern: '',
    //         message: 'Name Required',
    //       },
    //     ],
    //     align: null,
    //     formControlName: 'cliniccponsultfee',
    //     multiline: false,
    //   },
    //   {
    //     type: 'text',
    //     name: 'visitfeeusd',
    //     label: 'Clinic Visit Fee (USD)',
    //     value: '',
    //     validations: [
    //       {
    //         name: 'required',
    //         pattern: '',
    //         message: 'Name Required',
    //       },
    //     ],
    //     align: null,
    //     formControlName: 'visitfeeusd',
    //     multiline: false,
    //   },
    //   {
    //     type: 'table',
    //     name: 'onlineAvailability',
    //     label: 'Online Availability – Select Time Slot',
    //     value: '',
    //     validations: [
    //       {
    //         name: 'required',
    //         pattern: '',
    //         message: 'Name Required',
    //       },
    //     ],
    //     columnData: ['Day', 'Slot'],
    //     rowData: [
    //       {
    //         type:'multiSlot',
    //         Day: 'Sunday',
    //         Slot_0: [1],
    //       },
    //       {
    //         type:'multiSlot',
    //         Day: 'Monday',
    //         Slot_1: [1],
    //       },
    //       {
    //         type:'multiSlot',
    //         Day: 'Tuesday',
    //         Slot_2: [1],
    //       },
    //       {
    //         type:'multiSlot',
    //         Day: 'Wednesday',
    //         Slot_3: [1],
    //       },
    //       {
    //         type:'multiSlot',
    //         Day: 'Thursday',
    //         Slot_4: [1],
    //       },
    //       {
    //         type:'multiSlot',
    //         Day: 'Friday',
    //         Slot_5: [1],
    //       },
    //       {
    //         type:'multiSlot',
    //         Day: 'Saturday',
    //         Slot_6: [1],
    //       },
    //     ],
    //     align: null,
    //     formControlName: 'onlineAvailability',
    //     multiline: false,
    //   },
    //   {
    //     type: 'text',
    //     name: 'onlinefeeinr',
    //     label: 'Online Consultation Fee (INR)',
    //     value: '',
    //     validations: [
    //       {
    //         name: 'required',
    //         pattern: '',
    //         message: 'Name Required',
    //       },
    //     ],
    //     align: null,
    //     formControlName: 'onlinefeeinr',
    //     multiline: false,
    //   },
    //   {
    //     type: 'text',
    //     name: 'onlinefeeusd',
    //     label: 'Online Consultation Fee (USD)',
    //     value: '',
    //     validations: [
    //       {
    //         name: 'required',
    //         pattern: '',
    //         message: 'Name Required',
    //       },
    //     ],
    //     align: null,
    //     formControlName: 'onlinefeeusd',
    //     multiline: false,
    //   },
    //   {
    //     type: 'file',
    //     name: 'digitalSign',
    //     label: 'Digital Signature for e-Prescriptions',
    //     value: '',
    //     validations: [
    //       {
    //         name: 'required',
    //         pattern: '',
    //         message: 'Name Required',
    //       },
    //     ],
    //     align: null,
    //     formControlName: 'digitalSign',
    //     multiline: false,
    //   },
    // ]);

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

  onFileChange(event: any) {
    let fileFormate = '';
    let fileformat = ['csv', 'xls', 'xlsx', 'pdf', 'jpg', 'jpeg', 'gif'];
    for (var i = 0; i < event.target.files.length; i++) {
      fileFormate = event.target.files[i].name.split('.')[1];
      if (fileformat.includes(fileFormate)) {
        this.myFiles.push(<File>(event.target as HTMLInputElement).files[i]);
      }
    }
  }

  SubmitData(data) {
    if (this.id) {
      this.formData = new FormData();
      // doctor id for prectice details
      this.formData.append('DoctorID', this.id);
      this.formData.append("data", JSON.stringify(data));
      for (var i = 0; i < this.myFiles.length; i++) {
        this.formData.append("files[]", this.myFiles[i], this.myFiles[i].name);
      }
      this.doctorService.submitPracticeData(this.formData).subscribe((data) => {
        alert(data.msg);
      });
    } else {
      alert('Incorrect Route');
    }
  }
}

