import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ClinicService } from '../common/services/clinic.service';
import { OrganisationService } from '../common/services/organisation.service';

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
  // public fields: any[] = [
  //   {
  //     type: 'text',
  //     name: 'firstName',
  //     label: 'First Name',
  //     value: '',
  //     required: true,
  //     align: null,
  //     options: []
  //   },
  //   {
  //     type: 'text',
  //     name: 'LastName',
  //     label: 'Last Name',
  //     value: '',
  //     required: true,
  //     align: '1h',
  //     options: [],
  //     childControl: [
  //       {
  //         type: 'text',
  //         name: 'country',
  //         label: 'Country',
  //         value: '',
  //         required: true,
  //         className: 'col-sm-3',
  //         options: []
  //       },
  //       {
  //         type: 'text',
  //         name: 'city',
  //         label: 'City',
  //         value: '',
  //         required: true,
  //         className: 'col-sm-3',
  //         options: []
  //       }
  //     ]
  //   },
  //   {
  //     type: 'text',
  //     name: 'Country',
  //     label: 'country',
  //     value: '',
  //     required: true,
  //     align: '1h',
  //     options: [],
  //     childControl: [
  //       {
  //         type: 'text',
  //         name: 'country',
  //         label: 'Country',
  //         value: '',
  //         required: true,
  //         className: 'col-sm-3',
  //         options: []
  //       },
  //       {
  //         type: 'text',
  //         name: 'city',
  //         label: 'City',
  //         value: '',
  //         required: true,
  //         className: 'col-sm-3',
  //         options: []
  //       },
  //       {
  //         type: 'text',
  //         name: 'state',
  //         label: 'State',
  //         value: '',
  //         required: true,
  //         className: 'col-sm-3',
  //         options: []
  //       }
  //     ]
  //   },
  //   {
  //     type: 'text',
  //     name: 'state',
  //     label: 'State',
  //     value: '',
  //     required: true,
  //     align: null,
  //     options: []
  //   }
  // ];
  orgId;
  countryId;
  stateId;
  cityId;
  openTimeId;
  openTimePeriodId;
  closeTimeId;
  closeTimePeriodId;

  // public controlJson = [
  //   {
  //     type: 'text',
  //     name: 'firstName',
  //     label: 'First Name',
  //     value: '',
  //     required: true,
  //     align: null,
  //     options: []
  //   },
  //   {
  //     type: 'text',
  //     name: 'firstName',
  //     label: 'First Name',
  //     value: '',
  //     required: true,
  //     align: '1h',
  //     options: [],
  //     childControl: [
  //       {
  //         type: 'text',
  //         name: 'country',
  //         label: 'Country',
  //         value: '',
  //         required: true,
  //         className: 'col-sm-3',
  //         options: []
  //       },
  //       {
  //         type: 'text',
  //         name: 'city',
  //         label: 'City',
  //         value: '',
  //         required: true,
  //         className: 'col-sm-3',
  //         options: []
  //       }
  //     ]
  //   },
  //   {
  //     type: 'text',
  //     name: 'firstName',
  //     label: 'First Name',
  //     value: '',
  //     required: true,
  //     align: '1h',
  //     options: [],
  //     childControl: [
  //       {
  //         type: 'text',
  //         name: 'country',
  //         label: 'Country',
  //         value: '',
  //         required: true,
  //         className: 'col-sm-3',
  //         options: []
  //       },
  //       {
  //         type: 'text',
  //         name: 'city',
  //         label: 'City',
  //         value: '',
  //         required: true,
  //         className: 'col-sm-3',
  //         options: []
  //       },
  //       {
  //         type: 'text',
  //         name: 'state',
  //         label: 'State',
  //         value: '',
  //         required: true,
  //         className: 'col-sm-3',
  //         options: []
  //       }
  //     ]
  //   },
  //   {
  //     type: 'text',
  //     name: 'firstName',
  //     label: 'First Name',
  //     value: '',
  //     required: true,
  //     align: null,
  //     options: []
  //   },
  // ]

  constructor(
    private formBuilder: FormBuilder,
    private orgService: OrganisationService,
    private clinicService: ClinicService
  ){}

  ngDistroy() {
    // this.events.unsubscribe();
  }

  ngOnInit() {
    this.clinicForm = this.formBuilder.group({
      OrgName: ['', Validators.required],
      Name: ['', Validators.required],
      Email: ['', [Validators.required, Validators.email]],
      Mobile: ['', Validators.required],
      Address: ['', Validators.required],
      Country: ['', Validators.required],
      State: ['', Validators.required],
      City: ['', Validators.required],
      openTime: ['', Validators.required],
      openTimePeriod: ['', Validators.required],
      closeTime: ['', Validators.required],
      closeimePeriod: ['', Validators.required],
      Pin: ['', Validators.required]
    });

    this.getTimePeriod();
    this.getOrganisation();
    (async () => {
      this.getInitialData();
    })();
  }

  async getInitialData() {
    await this.getCountry();
    await this.getState();
    await this.getCity();
    this.getFields();
  }

  get clinicControls() {
    return this.clinicForm.controls;
  }

  getTimePeriod() {
    this.orgService.getTimePeriod().subscribe(data => {
      this.TimingPeriod = data['result'];
    });
  }

  getOrganisation() {
    this.orgService.getOrganisation().subscribe(data => {
      this.orgData = data['result'];
    });
  }

  getCountry() {
    this.orgService.getCountry().subscribe(data => {
      this.countryData = data['result'];
    });
  }

  getState() {
    this.orgService.getState().subscribe(data => {
      this.stateData = data['result'];
    });
  }

  getCity() {
    this.orgService.getCity().subscribe(data => {
      this.cityData = data['result'];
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

  selectedOrg(e){
    let orgName = e.target.value;
    let orgId = this.orgData.filter(x => x.MO_Name == orgName)[0]['MOID'];
    this.orgId = orgId;
  }

  selectedCountry(e){
    let countryName = e.target.value;
    let countryId = this.countryData.filter(x => x.Name == countryName)[0]['ID'];
    this.countryId = countryId;
  }

  selectedState(e){
    let stateName = e.target.value;
    let stateId = this.stateData.filter(x => x.Name == stateName)[0]['ID'];
    this.stateId = stateId;
  }

  selectedCity(e){
    let cityName = e.target.value;
    let cityId = this.cityData.filter(x => x.Name == cityName)[0]['ID'];
    this.cityId = cityId;
  }

  selectedOpenTimePeriod(e){
    let Name = e.target.value;
    let openTimePeriodId = this.TimingPeriod.filter(x => x['Name'] == Name)[0]['ID'];
    this.openTimePeriodId = openTimePeriodId;
  }

  selectedCloseTimePeriod(e){
    let Name = e.target.value;
    let closeTimePeriodId = this.TimingPeriod.filter(x => x['Name'] == Name)[0]['ID'];
    this.closeTimePeriodId = closeTimePeriodId;
  }

  SubmitData(data) {
    console.log(data);

    if(data.valid){
    }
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

  checkNull(data)
  {
    let isEmpty = true;
    data.forEach(element => {
      if(element)
      {
        isEmpty = false;
      }
      else{
        isEmpty = true;
      }
    });
    return isEmpty;
  }
}
