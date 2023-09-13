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
    private router: Router,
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
  // send(){
  //   // 
  //   let input = {"idToken": "eyJhbGciOiJSUzI1NiIsImtpZCI6ImFmYzRmYmE2NTk5ZmY1ZjYzYjcyZGM1MjI0MjgyNzg2ODJmM2E3ZjEiLCJ0eXAiOiJKV1QifQ.eyJpc3MiOiJodHRwczovL2FjY291bnRzLmdvb2dsZS5jb20iLCJhenAiOiI2MTMwNDgzMzg4OS11aW1qODA4MDZsMjIxOWFrNHU5NTdtMnB2bm5lYmQ5bi5hcHBzLmdvb2dsZXVzZXJjb250ZW50LmNvbSIsImF1ZCI6IjYxMzA0ODMzODg5LTJmZWViYjQ1OTY2czdsYTdxODFkMHNxbnAzdGtsazRvLmFwcHMuZ29vZ2xldXNlcmNvbnRlbnQuY29tIiwic3ViIjoiMTE4MjgzMjIwMDk4NjY5Mjg5NDMyIiwiZW1haWwiOiJpc2hhbnRkcmVhbXMxQGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJhdF9oYXNoIjoiVlZyWmFsNS1DSk53eW9lSVg4eWIyUSIsIm5vbmNlIjoiU3REVzVkSEh1Q1pib29vQWE0M1hrTTdZdTJ6MmNnWHlWVGxBUmcyZEUtWSIsIm5hbWUiOiJEZW1vIEFjY291bnQiLCJwaWN0dXJlIjoiaHR0cHM6Ly9saDMuZ29vZ2xldXNlcmNvbnRlbnQuY29tL2EvQUVkRlRwNm9uSnlZQkMzMmlLRmdfT251WFY3c0xSeXJ2X2IwNG5FeFdQb1o9czk2LWMiLCJnaXZlbl9uYW1lIjoiRGVtbyIsImZhbWlseV9uYW1lIjoiQWNjb3VudCIsImxvY2FsZSI6ImVuIiwiaWF0IjoxNjc1MDc1NjM0LCJleHAiOjE2NzUwNzkyMzR9.jDwa99XaYUu711YQ478ZU-L7Wcd8dcOq7z0pOWNM5nyP1fvWfcNt8GWOJ0kTXiVi_yXmc0280RQRGam94gFFu7ONgqj4ghLjEPDXzmZOesPJu4wRlbmMPqcUVAgqw6cWZ7PShNgfR-r21QbPYrF1f-t_R-5RC45aHHjVFqGR4ke3tiSdS_G5t_P2vEf9F_7oqRan9hSYaAEDGE1xJtrKOPZKdys0OMEEqbXxljPNwha-elQcahfX-NWHO2S0-pD9z3nIpQq02nRC4JTtGO1k2GmAJMwgIxgwlrD6touUzJ7XdIGwcbf2-y7iKygyMQPZf1YynMmMJWZk2YEAUfb74g", "scopes": ["openid", "https://www.googleapis.com/auth/userinfo.profile", "https://www.googleapis.com/auth/userinfo.email"], "serverAuthCode": "4/0AWtgzh5h3rvXB9cJ030d_dIVldaji7fgMmuj5xJPolYEtkY-_pdk2VHSD-yoePHmNsmt2Q", "user": {"email": "ishantdreams1@gmail.com", "familyName": "Account", "givenName": "Demo", "id": "118283220098669289432", "name": "Demo Account", "photo": "https://lh3.googleusercontent.com/a/AEdFTp6onJyYBC32iKFg_OnuXV7sLRyrv_b04nExWPoZ=s120"}}
  //   this.orgService.googleRegister(input).subscribe(data => {
  //     this.forms.push(data['result']);
  //   });
  // }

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
        this.router.navigate (['/admin/admin-details/organisation'])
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
