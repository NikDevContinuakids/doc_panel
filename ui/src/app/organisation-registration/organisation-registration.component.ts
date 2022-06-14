import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { OrganisationService } from '../common/services/organisation.service';

@Component({
  selector: 'app-organisation-registration',
  templateUrl: './organisation-registration.component.html',
  styleUrls: ['./organisation-registration.component.scss']
})

export class OrganisationRegistrationComponent implements OnInit {
  submitted = true;
  OrgForm: FormGroup;
  OrgFormOldValue: any;
  OrgFormChangeValue = [];
  forms: any[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private orgService: OrganisationService
  ){}

  ngOnInit() {
    this.getField();
  }

  getField() {
    this.orgService.getAddOrgForm().subscribe(data => {
      this.forms.push(data['result']);
    });

    // this.forms.push(
    //   [
    //     {
    //       "type": 'text',
    //       "name": 'Name',
    //       "label": 'Name',
    //       "value": '',
    //       "validations": [
    //         {
    //           "name": 'required',
    //           "pattern": "",
    //           "message": 'Name Required',
    //         },
    //       ],
    //       "className": 'col-sm-3',
    //       "formControlName":'Name',
    //       "regex": "",
    //       "align": null,
    //       "controltype":'text',
    //       "multiline": false
    //     },
    //     {
    //       "type": 'text',
    //       "name": 'Email',
    //       "label": 'Email',
    //       "align": null,
    //       "value": '',
    //       "validations": [
    //         {
    //           "name": 'required',
    //           "pattern": "",
    //           "message": 'email Required',
    //         },
    //         {
    //           "name": 'required',
    //           "pattern": "",
    //           "message": 'invalid email',
    //         },
    //       ],
    //       "className": 'col-sm-3',
    //       "formControlName":'Email',
    //       "controltype":'email',
    //       "multiline": false
    //     },
    //     {
    //       "type": 'text',
    //       "name": 'Mobile',
    //       "label": 'Mobile',
    //       "align": null,
    //       "value": '',
    //       "validations": [
    //         {
    //           "name": 'required',
    //           "pattern": "",
    //           "message": 'Mobile Required',
    //         },
    //       ],
    //       "className": 'col-sm-3',
    //       "formControlName":'Mobile',
    //       "controltype":'mobile',
    //       "multiline": false
    //     },
    //     {
    //       "type": 'textarea',
    //       "name": 'About',
    //       "label": 'About',
    //       "align": null,
    //       "value": '',
    //       "validations": [
    //         {
    //           "name": 'required',
    //           "pattern": "",
    //           "message": 'About Required',
    //         }
    //       ],
    //       "className": 'col-sm-3',
    //       "formControlName":'About',
    //       "controltype":'textarea',
    //       "multiline": true,
    //       "rows": 7
    //     },
    //     // {
    //     //   "type": 'datalist',
    //     //   name: 'Country',
    //     //   label: 'Country',
    //     //   value: '',
    //     //   required: true,
    //     //   className: 'col-sm-3',
    //     //   formControlName:'Country',
    //     //   control"type":'datalist',
    //     //   options: [{Name: 'India'}]
    //     // },
    //     // {
    //     //   "type": 'checkbox',
    //     //   name: 'Hobby',
    //     //   label: 'Hobby',
    //     //   value: '',
    //     //   required: true,
    //     //   className: 'col-sm-3',
    //     //   formControlName:'Hobby',
    //     //   control"type":'checkbox',
    //     //   options: [
    //     //     {name: 'Cricket', value: '1', key: 'Cricket', label: 'Cricket'},
    //     //     {name: 'Badminton', value: '2', key: 'Badminton', label: 'Badminton',}
    //     //   ]
    //     // },
    //     // {
    //     //   "type": 'radiobutton',
    //     //   name: 'Gender',
    //     //   label: 'Gender',
    //     //   value: '',
    //     //   required: true,
    //     //   className: 'col-sm-3',
    //     //   formControlName:'Gender',
    //     //   control"type":'radiobutton',
    //     //   options: [
    //     //     {name: 'Female', value: '1', key: 'Female', label: 'Female'},
    //     //     {name: 'Male', value: '2', key: 'Male', label: 'Male',}
    //     //   ]
    //     // },
    //     // {
    //     //   "type": 'dropdown',
    //     //   name: 'City',
    //     //   label: 'City',
    //     //   value: '',
    //     //   required: true,
    //     //   className: 'col-sm-3',
    //     //   formControlName:'City',
    //     //   control"type":'dropdown',
    //     //   options: [
    //     //     {name: 'Meerut', value: '1', key: 'Meerut', label: 'Meerut'},
    //     //     {name: 'Ghaziabad', value: '2', key: 'Ghaziabad', label: 'Ghaziabad',}
    //     //   ]
    //     // },
    //   ]
    // );
  }

  get orgControls() {
    return this.OrgForm.controls;
  }

  SubmitData(data) {
    console.log(data);
    this.orgService.submitData(data).subscribe(response => {
      alert(response.data.OrgId + ' : ' + response.msg);
    });
  }
}
