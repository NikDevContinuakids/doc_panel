import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DoctorService } from '../common/services/doctor.service';

@Component({
  selector: 'app-doctor-registration',
  templateUrl: './doctor-registration.component.html',
  styleUrls: ['./doctor-registration.component.scss']
})

export class DoctorRegistrationComponent implements OnInit {
  public forms: any[] = [];
  submitButtonTitle = 'Submit';
  title: string;
  id: any;
  status: boolean = true;

  constructor( private doctorService: DoctorService,
              private route: ActivatedRoute,) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['ID'] != null && params['ID'] != undefined && params['ID'] != "") {
        this.title = 'Edit Doctor Details';
        this.submitButtonTitle = 'Update';
        this.id = params['ID'];
        this.editDoctorDetails(params['ID']);
      }
      else {
        this.getFields();
        this.title = 'Add Doctor Details';
        this.submitButtonTitle = 'Submit';
      }
    });
  }

  getFields() {
    this.doctorService.getFormfields().subscribe(data => {
      this.forms.push(data['result']);
    });

    // this.forms.push(
    //   [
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
    //           name: 'FirstName',
    //           label: 'First Name',
    //           value: '',
    //           validations: [
    //             {
    //               name: 'required',
    //               pattern: '',
    //               message: 'Name Required',
    //             },
    //           ],
    //           align: null,
    //           formControlName:'FirstName',
    //           multiline: false,
    //           className: 'col-sm-6',
    //         },
    //         {
    //           type: 'text',
    //           name: 'LastName',
    //           label: 'Last Name',
    //           value: '',
    //           validations: [
    //             {
    //               name: 'required',
    //               pattern: '',
    //               message: 'Name Required',
    //             },
    //           ],
    //           align: null,
    //           formControlName:'LastName',
    //           multiline: false,
    //           className: 'col-sm-6'
    //         }
    //       ]
    //     },
    //     // {
    //     //   type: 'text',
    //     //   name: 'fullName',
    //     //   label: 'Full Name',
    //     //   value: '',
    //     //   validations: [
    //     //     {
    //     //       name: 'required',
    //     //       pattern: '',
    //     //       message: 'Name Required',
    //     //     },
    //     //   ],
    //     //   align: null,
    //     //   formControlName:'fullName',
    //     //   multiline: false
    //     // },
    //     // {
    //     //   type: 'radiobutton',
    //     //   name: 'status',
    //     //   label: 'Status',
    //     //   value: '',
    //     //   validations: [
    //     //     {
    //     //       name: 'required',
    //     //       pattern: '',
    //     //       message: 'Name Required',
    //     //     },
    //     //   ],
    //     //   formControlName:'status',
    //     //   className: 'col-sm-3',
    //     //   options: [
    //     //     {
    //     //       "key": 1,
    //     //       "label": "Active"
    //     //     },
    //     //     {
    //     //       "key": 2,
    //     //       "label": "Inactive"
    //     //     }
    //     //   ],
    //     //   multiline: false
    //     // },
    //     {
    //       type: 'text',
    //       name: 'consultfeeinr',
    //       label: 'Online Consult Fee (INR)',
    //       value: '',
    //       validations: [
    //         {
    //           name: 'required',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //       ],
    //       align: null,
    //       formControlName:'consultfeeinr',
    //       multiline: false
    //     },
    //     {
    //       type: 'text',
    //       name: 'consultfeeusd',
    //       label: 'Online Consult Fee (USD)',
    //       value: '',
    //       validations: [
    //         {
    //           name: 'required',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //       ],
    //       align: null,
    //       formControlName:'consultfeeusd',
    //       multiline: false
    //     },
    //     {
    //       type: 'text',
    //       name: 'visitfeeinr',
    //       label: 'Clinic Visit Fee (INR)',
    //       value: '',
    //       validations: [
    //         {
    //           name: 'required',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //       ],
    //       align: null,
    //       formControlName:'visitfeeinr',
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
    //     }
    //   ]
    // );

    // this.forms.push(
    //   [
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
    //           name: 'FirstName',
    //           label: 'First Name',
    //           value: '',
    //           validations: [
    //             {
    //               name: 'required',
    //               pattern: '',
    //               message: 'Name Required',
    //             },
    //           ],
    //           align: null,
    //           formControlName:'FirstName',
    //           multiline: false,
    //           className: 'col-sm-6',
    //         },
    //         {
    //           type: 'text',
    //           name: 'LastName',
    //           label: 'Last Name',
    //           value: '',
    //           validations: [
    //             {
    //               name: 'required',
    //               pattern: '',
    //               message: 'Name Required',
    //             },
    //           ],
    //           align: null,
    //           formControlName:'LastName',
    //           multiline: false,
    //           className: 'col-sm-6'
    //         }
    //       ]
    //     },
    //     // {
    //     //   type: 'text',
    //     //   name: 'fullName',
    //     //   label: 'Full Name',
    //     //   value: '',
    //     //   validations: [
    //     //     {
    //     //       name: 'required',
    //     //       pattern: '',
    //     //       message: 'Name Required',
    //     //     },
    //     //   ],
    //     //   align: null,
    //     //   formControlName:'fullName',
    //     //   multiline: false
    //     // },
    //     // {
    //     //   type: 'radiobutton',
    //     //   name: 'status',
    //     //   label: 'Status',
    //     //   value: '',
    //     //   validations: [
    //     //     {
    //     //       name: 'required',
    //     //       pattern: '',
    //     //       message: 'Name Required',
    //     //     },
    //     //   ],
    //     //   formControlName:'status',
    //     //   className: 'col-sm-3',
    //     //   options: [
    //     //     {
    //     //       "key": 1,
    //     //       "label": "Active"
    //     //     },
    //     //     {
    //     //       "key": 2,
    //     //       "label": "Inactive"
    //     //     }
    //     //   ],
    //     //   multiline: false
    //     // },
    //     {
    //       type: 'text',
    //       name: 'consultfeeinr',
    //       label: 'Online Consult Fee (INR)',
    //       value: '',
    //       validations: [
    //         {
    //           name: 'required',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //       ],
    //       align: null,
    //       formControlName:'consultfeeinr',
    //       multiline: false
    //     },
    //     {
    //       type: 'text',
    //       name: 'consultfeeusd',
    //       label: 'Online Consult Fee (USD)',
    //       value: '',
    //       validations: [
    //         {
    //           name: 'required',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //       ],
    //       align: null,
    //       formControlName:'consultfeeusd',
    //       multiline: false
    //     },
    //     {
    //       type: 'text',
    //       name: 'visitfeeinr',
    //       label: 'Clinic Visit Fee (INR)',
    //       value: '',
    //       validations: [
    //         {
    //           name: 'required',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //       ],
    //       align: null,
    //       formControlName:'visitfeeinr',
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
    //     }
    //   ]
    // );
  }

  SubmitData(data) {
    if(this.submitButtonTitle == 'Update')
      data['ID'] = this.id;

    data['status'] = this.status;
    this.doctorService.submitData(data).subscribe(data => {
      alert(data.msg);
    });
  }

  editDoctorDetails(doctorId: any) {
    try {
      this.doctorService.editDoctorDetails(doctorId).subscribe(data => {
        this.forms.push(data['result']);
      });
    } catch(e){}
  }
}
