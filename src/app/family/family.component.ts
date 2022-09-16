import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { OrganisationService } from '../common/services/organisation.service';

@Component({
  selector: 'app-family',
  templateUrl: './family.component.html',
  styleUrls: ['./family.component.scss']
})

export class FamilyComponent implements OnInit {
  submitted = true;
  familyForm: FormGroup;
  familyFormOldValue: any;
  familyFormChangeValue = [];

  constructor(
    private formBuilder: FormBuilder,
    private orgService: OrganisationService,
    private toast: NgToastService,
  ){}

  ngOnInit() {
    this.familyForm = this.formBuilder.group({
      Name: ['', Validators.required],
      Email: ['', [Validators.required, Validators.email]],
      Mobile: ['', [Validators.required, Validators.pattern('[0-9]{10}'), Validators.min(1000000000)]],
      About: ['', Validators.required]
    });
  }

  get familyControls() {
    return this.familyForm.controls;
  }

  SubmitData(data) {
    this.orgService.route(data).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response.data.OrgId + ' : ' + response.msg,duration:ApiService.PopupTimeout});
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
    });
  }
}
