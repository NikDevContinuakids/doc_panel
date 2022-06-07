import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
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
    private orgService: OrganisationService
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
    // this.orgService.submitData(data).subscribe(response => {
    //   debugger;
    // });
    this.orgService.route(data).subscribe(response => {
      alert(response.data.OrgId + ' : ' + response.msg);
    });
  }
}
