import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { CommonFuntion } from '../common/commonFunction';
import { ClinicService } from '../common/services/clinic.service';
import { OrganisationService } from '../common/services/organisation.service';

export class TimePeriod {
  TDID: number;
  TD_Name: string;
}

@Component({
  selector: 'app-clinic-registration',
  templateUrl: './clinic-registration.component.html',
  styleUrls: ['./clinic-registration.component.scss']
})

export class ClinicRegistrationComponent implements OnInit {
  submitted = true;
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
    this.getCountry();
    this.getState();
    this.getCity();
    this.getFields();
  }

  getFields() {
    this.forms.push(
      [{
        type: 'text',
        name: 'firstName',
        label: 'First Name',
        value: '',
        required: true,
        align: null,
        options: [],
        formControlName:'firstName'
      },
      {
        type: 'text',
        name: 'LastName',
        label: 'Last Name',
        value: '',
        required: true,
        align: '1h',
        options: [],
        formControlName:'LastName',
        childControl: [
          {
            type: 'text',
            name: 'country',
            label: 'Country',
            value: '',
            required: true,
            className: 'col-sm-3',
            options: []
          },
          {
            type: 'text',
            name: 'city',
            label: 'City',
            value: '',
            required: true,
            className: 'col-sm-3',
            options: []
          }
        ]
      },
      {
        type: 'text',
        name: 'Country',
        label: 'country',
        value: '',
        required: true,
        align: '1h',
        options: [],
        formControlName:'Country',
        childControl: [
          {
            type: 'text',
            name: 'country',
            label: 'Country',
            value: '',
            required: true,
            className: 'col-sm-3',
            options: []
          },
          {
            type: 'text',
            name: 'city',
            label: 'City',
            value: '',
            required: true,
            className: 'col-sm-3',
            options: []
          },
          {
            type: 'text',
            name: 'state',
            label: 'State',
            value: '',
            required: true,
            className: 'col-sm-3',
            options: []
          }
        ]
      },
      {
        type: 'text',
        name: 'state',
        label: 'State',
        value: '',
        required: true,
        align: null,
        options: [],
        formControlName:'state',
      }]
    );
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

  getCountry()
  {
    this.orgService.getCountry().subscribe(data => {
      this.countryData = data['result'];
    });
  }

  getState()
  {
    this.orgService.getState().subscribe(data => {
      this.stateData = data['result'];
    });
  }

  getCity()
  {
    this.orgService.getCity().subscribe(data => {
      this.cityData = data['result'];
    });
  }

  selectedOrg(e){
    let orgName = e.target.value;
    let orgId = this.orgData.filter(x => x.MO_Name == orgName)[0]['MOID'];
    this.orgId = orgId;
  }

  selectedCountry(e){
    let countryName = e.target.value;
    let countryId = this.countryData.filter(x => x.TD_Name == countryName)[0]['TDID'];
    this.countryId = countryId;
  }

  selectedState(e){
    let stateName = e.target.value;
    let stateId = this.stateData.filter(x => x.TD_Name == stateName)[0]['TDID'];
    this.stateId = stateId;
  }

  selectedCity(e){
    let cityName = e.target.value;
    let cityId = this.cityData.filter(x => x.TD_Name == cityName)[0]['TDID'];
    this.cityId = cityId;
  }

  selectedOpenTimePeriod(e){
    let Name = e.target.value;
    let openTimePeriodId = this.TimingPeriod.filter(x => x['TD_Name'] == Name)[0]['TDID'];
    this.openTimePeriodId = openTimePeriodId;
  }

  selectedCloseTimePeriod(e){
    let Name = e.target.value;
    let closeTimePeriodId = this.TimingPeriod.filter(x => x['TD_Name'] == Name)[0]['TDID'];
    this.closeTimePeriodId = closeTimePeriodId;
  }

  SubmitData(data) {
    debugger;

    if(data.valid){
      alert();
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
