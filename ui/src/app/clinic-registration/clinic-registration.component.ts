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

  getTimePeriod()
  {
    this.orgService.getTimePeriod().subscribe(data => {
      this.TimingPeriod = data['result'];
    });
  }

  getOrganisation()
  {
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
    this.forms.push(
      [
        {
          type: 'text',
          name: 'OrganisationName',
          label: 'Organisation Name',
          value: '',
          required: true,
          align: null,
          formControlName:'OrganisationName',
          multiline: false
        },
        {
          type: 'text',
          name: 'Name',
          label: 'Name',
          value: '',
          required: true,
          align: null,
          formControlName:'Name',
          multiline: false
        },
        {
          type: 'text',
          name: 'Email',
          label: 'Email',
          value: '',
          required: true,
          align: null,
          formControlName:'Email',
          multiline: false
        },
        {
          type: 'text',
          name: 'Mobile',
          label: 'Mobile',
          value: '',
          required: true,
          align: null,
          formControlName:'Mobile',
          multiline: false
        },
        {
          type: 'text',
          name: 'Address',
          label: 'Address',
          value: '',
          required: true,
          align: null,
          formControlName:'Address',
          multiline: false
        },
        {
          type: 'row',
          name: '',
          label: '',
          value: '',
          required: true,
          align: '1h',
          formControlName:'',
          multiline: false,
          childControl: [
            {
              type: 'text',
              name: 'Pin Code',
              label: 'Pincode',
              value: '',
              required: true,
              align: null,
              formControlName:'Pincode',
              multiline: false,
              className: 'col-sm-3',
            },
            {
              type: 'datalist',
              name: 'country',
              label: 'Country',
              value: '',
              required: true,
              formControlName:'Country',
              className: 'col-sm-3',
              options: [
                {
                  "ID": 1,
                  "Name": "India"
                },
                {
                  "ID": 2,
                  "Name": "Russia"
                },
                {
                  "ID": 3,
                  "Name": "Australia"
                },
                {
                  "ID": 4,
                  "Name": "USA"
                }
              ],
              multiline: false
            },
            {
              type: 'datalist',
              name: 'state',
              label: 'State',
              value: '',
              required: true,
              className: 'col-sm-3',
              options: [
                {
                  "ID": 1,
                  "Name": "India"
                },
                {
                  "ID": 2,
                  "Name": "Russia"
                },
                {
                  "ID": 3,
                  "Name": "Australia"
                },
                {
                  "ID": 4,
                  "Name": "USA"
                }
              ],
              formControlName:'state',
              multiline: false
            },
            {
              type: 'datalist',
              name: 'city',
              label: 'City',
              value: '',
              required: true,
              formControlName:'City',
              className: 'col-sm-3',
              options: [
                {
                  "ID": 1,
                  "Name": "India"
                },
                {
                  "ID": 2,
                  "Name": "Russia"
                },
                {
                  "ID": 3,
                  "Name": "Australia"
                },
                {
                  "ID": 4,
                  "Name": "USA"
                }
              ],
              multiline: false
            }
          ]
        },
        {
          type: 'row',
          name: '',
          label: 'Clinic Timing',
          value: '',
          required: true,
          align: '1h',
          formControlName:'',
          multiline: false,
          childControl: [
            {
              type: 'datalist',
              name: 'country',
              label: '',
              value: '',
              required: true,
              formControlName:'Country',
              className: 'col mb-1',
              options: [
                {
                  "ID": 1,
                  "Name": "India"
                },
                {
                  "ID": 2,
                  "Name": "Russia"
                },
                {
                  "ID": 3,
                  "Name": "Australia"
                },
                {
                  "ID": 4,
                  "Name": "USA"
                }
              ],
              multiline: false
            },
            {
              type: 'datalist',
              name: 'country',
              label: '',
              value: '',
              required: true,
              formControlName:'Country',
              className: 'col mb-1',
              options: [
                {
                  "ID": 1,
                  "Name": "India"
                },
                {
                  "ID": 2,
                  "Name": "Russia"
                },
                {
                  "ID": 3,
                  "Name": "Australia"
                },
                {
                  "ID": 4,
                  "Name": "USA"
                }
              ],
              multiline: false
            },
            {
              type: 'datalist',
              name: 'state',
              label: '',
              value: '',
              required: true,
              className: 'col-sm-3',
              options: [
                {
                  "ID": 1,
                  "Name": "India"
                },
                {
                  "ID": 2,
                  "Name": "Russia"
                },
                {
                  "ID": 3,
                  "Name": "Australia"
                },
                {
                  "ID": 4,
                  "Name": "USA"
                }
              ],
              formControlName:'state',
              multiline: false
            },
            {
              type: 'datalist',
              name: 'country',
              label: '',
              value: '',
              required: true,
              formControlName:'Country',
              className: 'col mb-1',
              options: [
                {
                  "ID": 1,
                  "Name": "India"
                },
                {
                  "ID": 2,
                  "Name": "Russia"
                },
                {
                  "ID": 3,
                  "Name": "Australia"
                },
                {
                  "ID": 4,
                  "Name": "USA"
                }
              ],
              multiline: false
            },
            {
              type: 'datalist',
              name: 'country',
              label: '',
              value: '',
              required: true,
              formControlName:'Country',
              className: 'col mb-1',
              options: [
                {
                  "ID": 1,
                  "Name": "India"
                },
                {
                  "ID": 2,
                  "Name": "Russia"
                },
                {
                  "ID": 3,
                  "Name": "Australia"
                },
                {
                  "ID": 4,
                  "Name": "USA"
                }
              ],
              multiline: false
            },
          ]
        },
      ]
    );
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
