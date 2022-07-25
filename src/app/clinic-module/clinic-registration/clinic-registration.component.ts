import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ClinicService } from 'src/app/common/services/clinic.service';
import { OrganisationService } from 'src/app/common/services/organisation.service';

export class TimePeriod {
  ID: number;
  Name: string;
}

@Component({
  selector: 'app-clinic-registration',
  templateUrl: './clinic-registration.component.html',
  styleUrls: ['./clinic-registration.component.scss']
})

export class ClinicRegistrationComponent implements OnInit {
  submitted = false;
  clinicForm: FormGroup;
  clinicFormOldValue: any;
  clinicFormChangeValue = [];
  orgData = [];
  countryData = [];
  stateData = [];
  cityData = [];
  TimingHour = [1,2,3,4,5,6,7,8,9,10,11,12];
  TimingPeriod: TimePeriod[];
  public forms: any[] = [];
  submitButtonTitle = 'Submit';
  orgId;
  countryId;
  stateId;
  cityId;
  openTimeId;
  openTimePeriodId;
  closeTimeId;
  closeTimePeriodId;
  title: string;
  id: any;

  constructor(
    private formBuilder: FormBuilder,
    private orgService: OrganisationService,
    private clinicService: ClinicService,
    private route: ActivatedRoute,
  ){}

  ngDistroy() {
    // this.events.unsubscribe();
  }

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['ID'] != null && params['ID'] != undefined && params['ID'] != "") {
        this.title = 'Edit Organisation';
        this.submitButtonTitle = 'Update';
        this.id = params['ID'];
        this.editClinicDetails(params['ID']);
      }
      else {
        this.getFields();
        this.title = 'Add Organisation';
        this.submitButtonTitle = 'Submit';
      }
    });
  }

  getFields() {
    this.clinicService.getfields('').subscribe(data => {
      this.forms.push(data['result']);
    });

    // this.forms.push(
    //   [
    //     {
    //       type: 'datalist',
    //       name: 'OrganisationName',
    //       label: 'Organisation Name',
    //       value: '',
    //       validations: [
    //         {
    //           name: 'required',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //       ],
    //       align: null,
    //       formControlName:'OrganisationName',
    //       multiline: false,
    //       options: [
    //         {
    //           "ID": 1,
    //           "Name": "India"
    //         },
    //         {
    //           "ID": 2,
    //           "Name": "Russia"
    //         },
    //         {
    //           "ID": 3,
    //           "Name": "Australia"
    //         },
    //         {
    //           "ID": 4,
    //           "Name": "USA"
    //         }
    //       ],
    //     },
    //     {
    //       type: 'text',
    //       name: 'Name',
    //       label: 'Name',
    //       value: '',
    //       validations: [
    //         {
    //           name: 'required',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //         {
    //           name: 'pattern',
    //           pattern: '^[a-zA-Z\s]*$',
    //           message: 'Name Required',
    //         },
    //       ],
    //       align: null,
    //       formControlName:'Name',
    //       multiline: false
    //     },
    //     {
    //       type: 'text',
    //       name: 'Email',
    //       label: 'Email',
    //       value: '',
    //       validations: [
    //         {
    //           name: 'required',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //         {
    //           name: 'email',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //       ],
    //       align: null,
    //       formControlName:'Email',
    //       multiline: false
    //     },
    //     {
    //       type: 'text',
    //       name: 'Mobile',
    //       label: 'Mobile',
    //       value: '',
    //       validations: [
    //         {
    //           name: 'required',
    //           pattern: '',
    //           message: 'Name Required',
    //         },
    //         {
    //           name: 'pattern',
    //           pattern: '^((\\+91-?)|0)?[0-9]{10}$',
    //           message: 'Mobile Required',
    //         },
    //       ],
    //       align: null,
    //       formControlName:'Mobile',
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
    //           style: '',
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
    //           style: '',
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
    //           style: '',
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
    //           style: '',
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
    //       type: 'row',
    //       name: '',
    //       label: 'Clinic Timing',
    //       value: '',
    //       validations: [],
    //       align: '1h',
    //       formControlName:'',
    //       multiline: false,
    //       childControl: [
    //         {
    //           type: 'time',
    //           name: 'clinicTimeOpen',
    //           label: 'Open Timing',
    //           value: '',
    //           validations: [
    //             {
    //               name: 'required',
    //               pattern: '',
    //               message: 'Name Required',
    //             },
    //           ],
    //           formControlName:'clinicTimeOpen',
    //           className: 'col mb-1',
    //           time: {hour: 13, minute: 30},
    //           options: [],
    //           multiline: false,
    //           style: ''
    //         },
    //         {
    //           type: 'label',
    //           name: 'clinicTimingLabel',
    //           label: 'To',
    //           value: '',
    //           validations: [],
    //           style: 'text-align: center;padding-top: 10px;margin-left: 120px;',
    //           formControlName:'clinicTimingLabel',
    //           className: 'col mb-1',
    //           options: [],
    //           multiline: false
    //         },
    //         {
    //           type: 'time',
    //           name: 'clinicTimeClose',
    //           label: 'Close Timing',
    //           value: '',
    //           validations: [
    //             {
    //               name: 'required',
    //               pattern: '',
    //               message: 'Name Required',
    //             },
    //           ],
    //           className: 'col mb-1',
    //           options: [],
    //           formControlName:'clinicTimeClose',
    //           multiline: false,
    //           style: ''
    //         }
    //       ]
    //     },
    //   ]
    // );
  }

  SubmitData(data) {
    if(this.submitButtonTitle == 'Update')
      data['ID'] = this.id;

    this.clinicService.submitData(data).subscribe(response => {
      alert(response.msg);
    });
    // if(this.clinicForm.valid)
    // {
    //   data['OrgName'] = this.orgId;
    //   data['City'] = this.cityId;
    //   data['Country'] = this.countryId;
    //   data['State'] = this.stateId;
    //   data['openTimePeriod'] = this.openTimePeriodId;
    //   data['closeimePeriod'] = this.closeTimePeriodId;
    //   this.clinicService.submitData(data).subscribe(response => {
    //     alert(response.data.ClinicId + ' : ' + response.msg);
    //   });
    // }
  }

  editClinicDetails(clinicId: any) {
    try {
      this.clinicService.editClinic(clinicId).subscribe(data => {
        this.forms.push(data['result']);
      });
    } catch(e){}
  }

}
