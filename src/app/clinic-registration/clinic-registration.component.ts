import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from 'src/app/common/services/api.service';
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
    private clinicService: ClinicService,
    private route: ActivatedRoute,
    private router: Router,
    private toast: NgToastService,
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
  }

  SubmitData(data) {
    if(this.submitButtonTitle == 'Update')
      data['ID'] = this.id;

    this.clinicService.submitData(data).subscribe(response => {
      if(response.hasOwnProperty('msg')){
        this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
        this.router.navigate(['/admin/admin-details/clinic']);
      } else if(response.hasOwnProperty('err')){
        this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
      }
    });
  }

  editClinicDetails(clinicId: any) {
    try {
      this.clinicService.editClinic(clinicId).subscribe(data => {
        this.forms.push(data['result']);
      });
    } catch(e){}
  }
}
