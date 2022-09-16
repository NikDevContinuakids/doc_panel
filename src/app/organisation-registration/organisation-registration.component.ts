import { Component, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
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
  submitButtonTitle = 'Submit';
  title: string;
  id: any;

  constructor(
    private orgService: OrganisationService,
    private route: ActivatedRoute,
    private toast: NgToastService,
  ){}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['ID'] != null && params['ID'] != undefined && params['ID'] != "") {
        this.title = 'Edit Organisation';
        this.submitButtonTitle = 'Update';
        this.id = params['ID'];
        this.editOrganiationDetails(params['ID']);
      }
      else {
        this.getField();
        this.title = 'Add Organisation';
        this.submitButtonTitle = 'Submit';
      }
    });
  }

  getField() {
    this.orgService.getAddOrgForm().subscribe(data => {
      this.forms.push(data['result']);
    });
    // this.forms.push([
    //   {
    //     type: 'text',
    //     name: 'Name',
    //     label: 'Name',
    //     value: '',
    //     // required: true,
    //     validations: [
    //       {
    //         name: 'required',
    //         validator: Validators.required,
    //         message: 'Name Required',
    //       },
    //     ],
    //     className: 'col-sm-3',
    //     formControlName:'Name',
    //     regex: "",
    //     controlType:'text',
    //     multiline: false
    //   },
    //   {
    //     type: 'text',
    //     name: 'Email',
    //     label: 'Email',
    //     value: '',
    //     // required: true,
    //     validations: [
    //       {
    //         name: 'required',
    //         validator: Validators.required,
    //         message: 'email Required',
    //       },
    //       {
    //         name: 'required',
    //         validator: Validators.email,
    //         message: 'invalid email',
    //       },
    //     ],
    //     className: 'col-sm-3',
    //     formControlName:'Email',
    //     controlType:'email',
    //     multiline: false
    //   },
    //   {
    //     type: 'text',
    //     name: 'Mobile',
    //     label: 'Mobile',
    //     value: '',
    //     // required: true,
    //     validations: [
    //       {
    //         name: 'required',
    //         validator: Validators.required,
    //         message: 'Mobile Required',
    //       },
    //     ],
    //     className: 'col-sm-3',
    //     formControlName:'Mobile',
    //     controlType:'mobile',
    //     multiline: false
    //   },
    //   {
    //     type: 'textarea',
    //     name: 'About',
    //     label: 'About',
    //     value: '',
    //     // required: true,
    //     validations: [
    //       {
    //         name: 'required',
    //         validator: Validators.required,
    //         message: 'About Required',
    //       }
    //     ],
    //     className: 'col-sm-3',
    //     formControlName:'About',
    //     controlType:'textarea',
    //     multiline: true,
    //     rows: 7
    //   },
    //   // {
    //   //   type: 'datalist',
    //   //   name: 'Country',
    //   //   label: 'Country',
    //   //   value: '',
    //   //   required: true,
    //   //   className: 'col-sm-3',
    //   //   formControlName:'Country',
    //   //   controlType:'datalist',
    //   //   options: [{Name: 'India'}]
    //   // },
    //   // {
    //   //   type: 'checkbox',
    //   //   name: 'Hobby',
    //   //   label: 'Hobby',
    //   //   value: '',
    //   //   required: true,
    //   //   className: 'col-sm-3',
    //   //   formControlName:'Hobby',
    //   //   controlType:'checkbox',
    //   //   options: [
    //   //     {name: 'Cricket', value: '1', key: 'Cricket', label: 'Cricket'},
    //   //     {name: 'Badminton', value: '2', key: 'Badminton', label: 'Badminton',}
    //   //   ]
    //   // },
    //   // {
    //   //   type: 'radiobutton',
    //   //   name: 'Gender',
    //   //   label: 'Gender',
    //   //   value: '',
    //   //   required: true,
    //   //   className: 'col-sm-3',
    //   //   formControlName:'Gender',
    //   //   controlType:'radiobutton',
    //   //   options: [
    //   //     {name: 'Female', value: '1', key: 'Female', label: 'Female'},
    //   //     {name: 'Male', value: '2', key: 'Male', label: 'Male',}
    //   //   ]
    //   // },
    //   // {
    //   //   type: 'dropdown',
    //   //   name: 'City',
    //   //   label: 'City',
    //   //   value: '',
    //   //   required: true,
    //   //   className: 'col-sm-3',
    //   //   formControlName:'City',
    //   //   controlType:'dropdown',
    //   //   options: [
    //   //     {name: 'Meerut', value: '1', key: 'Meerut', label: 'Meerut'},
    //   //     {name: 'Ghaziabad', value: '2', key: 'Ghaziabad', label: 'Ghaziabad',}
    //   //   ]
    //   // },
    // ]);
  }
  get orgControls() {
    return this.OrgForm.controls;
  }

  SubmitData(data) {
    if(this.submitButtonTitle == 'Update')
      data['ID'] = this.id;

    this.orgService.submitData(data).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
      // this.router.navigateByUrl('/organisation');
    });
  }

  editOrganiationDetails(orgId: any) {
    try {
      this.orgService.editOrg(orgId).subscribe(data => {
        this.forms.push(data['result']);
      });
    } catch(e){}
  }
}
