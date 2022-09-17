import { Component, OnInit, ViewChild } from '@angular/core';
import { PatientregistrationService } from '../common/services/patient-registration.service';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { DynamicFormBuilderComponent } from '../common/dynamic-form-builder.component';
import { FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-room-registration',
  templateUrl: './patient-registration.component.html',
  styleUrls: ['./patient-registration.component.scss'],
})
export class PatientRegistrationComponent implements OnInit {
  public forms: any[] = [];
  public formsFields: any[] = [];
  title: string;
  submitButtonTitle: string;
  ID: string;
  @ViewChild(DynamicFormBuilderComponent)
  DynamicFormBuilderCom: DynamicFormBuilderComponent;

  constructor(
    private patientService: PatientregistrationService,
    private route: ActivatedRoute,
    private toast: NgToastService
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.ID = params['ID'];
      if (this.ID != null && this.ID != undefined && this.ID != '') {
        this.title = 'Edit Patient';
        this.submitButtonTitle = 'Update';
        this.EditData(this.ID);
      } else {
        this.getFormFields();
        this.title = 'Add Patient';
        this.submitButtonTitle = 'Submit';
      }
    });
  }

  EditData(ID) {
    this.patientService.getpatientEditForm(ID).subscribe((response) => {
      this.forms.push(response['result']);
    });
  }

  getFormFields() {
    this.patientService.AddPatientForm().subscribe((response) => {
      this.formsFields = response['result'];
      let result = response['result'].filter((x) => x.hide == false);
      this.forms.push(result);
    });
  }

  OnChkChange(event: any, target: any) {
    if(target['target']['id'] == '1') {
      let addFields = this.formsFields.filter((x) => x.hide == true);
      addFields.forEach((x) => {
        if (this.DynamicFormBuilderCom.form.get('check').value == 'true') {
          this.forms[0].push(x);
          this.DynamicFormBuilderCom.form.addControl(
            x.formControlName,
            new FormControl('', Validators.required)
          );
        } else //if (!this.DynamicFormBuilderCom.form.get('check').value)
        {
          this.forms[0].forEach((element, index) => {
            if (element.formControlName == x.formControlName) {
              this.forms[0].splice(index, 1);
            }
          });
          this.DynamicFormBuilderCom.form.removeControl(x.formControlName);
        }
      });
    }


    // if (this.ID == null || this.ID == undefined || this.ID == '') {
    //   if (event == 1) {
    //     this.forms = [];
    //     this.patientService.AddPatientFormAfterCheck().subscribe((data) => {
    //       this.forms.push(data['result']);
    //     });
    //   } else {
    //     this.forms = [];
    //     this.patientService.AddPatientForm().subscribe((data) => {
    //       this.forms.push(data['result']);
    //     });
    //   }
    // }
  }

  SubmitData(data: any) {
    if (this.ID != null && this.ID != undefined && this.ID != '') {
      data['ID'] = this.ID;

      this.patientService.AddPatient(data).subscribe((response) => {
        if (response.hasOwnProperty('msg')) {
          this.toast.success({
            detail: 'Success',
            summary: response['msg'],
            duration: ApiService.PopupTimeout,
          });
        } else if (response.hasOwnProperty('err')) {
          this.toast.error({
            detail: 'Error Message',
            summary: response['err'],
            duration: ApiService.PopupTimeout,
          });
        }
      });
    } else {
      this.patientService.AddPatient(data).subscribe((response) => {
        if (response.hasOwnProperty('msg')) {
          this.toast.success({
            detail: 'Success',
            summary: response['msg'],
            duration: ApiService.PopupTimeout,
          });
        } else if (response.hasOwnProperty('err')) {
          this.toast.error({
            detail: 'Error Message',
            summary: response['err'],
            duration: ApiService.PopupTimeout,
          });
        }
      });
    }
  }
}
