import { Component, OnInit } from '@angular/core';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-medical-patient-profile',
  templateUrl: './medical-patient-profile.component.html',
  styleUrls: ['./medical-patient-profile.component.scss'],
})

export class MedicalPatientProfileComponent implements OnInit {
  forms: any[] = [];
  title: string = "Profile";
  submitButtonTitle = "Submit";
  constructor(private patientService: PatientService) {}

  ngOnInit(): void {
    this.getField();
  }

  getField() {
    // this.forms.push([
    //   {
    //     type: 'row',
    //     name: '',
    //     formControlName: '',
    //     label: '',
    //     align: '1h',
    //     value: '',
    //     className: '',
    //     controlType: '',
    //     multiline: true,
    //     childControl: [
    //       {
    //         type: 'text',
    //         name: 'name',
    //         formControlName: 'name',
    //         label: 'Name',
    //         align: null,
    //         value: '',
    //         className: 'col-sm-3',
    //         controlType: '',
    //         multiline: true,
    //         validations: [
    //           {
    //             name: 'required',
    //             pattern: '',
    //             message: '',
    //           },
    //         ],
    //       },
    //       {
    //         type: 'dropdown',
    //         name: 'gender',
    //         formControlName: 'gender',
    //         label: 'Gender',
    //         align: null,
    //         value: '',
    //         className: 'col-sm-3',
    //         controlType: '',
    //         multiline: true,
    //         validations: [
    //           {
    //             name: 'required',
    //             pattern: '',
    //             message: '',
    //           },
    //         ],
    //         options: [
    //           {
    //             key: 1,
    //             label: 'Male',
    //           },
    //           {
    //             key: 2,
    //             label: 'Female',
    //           },
    //         ],
    //       },
    //       {
    //         type: 'dropdown',
    //         name: 'bloodGroup',
    //         formControlName: 'bloodGroup',
    //         label: 'Blood Group',
    //         align: null,
    //         value: '',
    //         className: 'col-sm-3',
    //         controlType: '',
    //         multiline: true,
    //         validations: [
    //           {
    //             name: 'required',
    //             pattern: '',
    //             message: '',
    //           },
    //         ],
    //         options: [
    //           {
    //             key: 1,
    //             label: 'A+',
    //           },
    //           {
    //             key: 2,
    //             label: 'A-',
    //           },
    //           {
    //             key: 3,
    //             label: 'B+',
    //           },
    //           {
    //             key: 4,
    //             label: 'B-',
    //           },
    //         ],
    //       },
    //       {
    //         type: 'datetime-local',
    //         name: 'dob',
    //         formControlName: 'dob',
    //         label: 'Date Of Birth',
    //         align: null,
    //         value: '',
    //         className: 'col-sm-3',
    //         controlType: '',
    //         multiline: true,
    //         validations: [
    //           {
    //             name: 'required',
    //             pattern: '',
    //             message: '',
    //           },
    //         ]
    //       },
    //     ],
    //   },
    //   {
    //     type: 'textarea',
    //     name: 'knownAllergies',
    //     formControlName: 'knownAllergies',
    //     label: 'Known Allergies',
    //     align: null,
    //     value: '',
    //     className: '',
    //     controlType: '',
    //     multiline: true,
    //     validations: [
    //       {
    //         name: 'required',
    //         pattern: '',
    //         message: '',
    //       },
    //     ],
    //   },
    //   {
    //     type: 'textarea',
    //     name: 'PreExsMed',
    //     formControlName: 'PreExsMed',
    //     label: 'Pre-existing Conditions/Medications',
    //     align: null,
    //     value: '',
    //     className: '',
    //     controlType: '',
    //     multiline: true,
    //     validations: [
    //       {
    //         name: 'required',
    //         pattern: '',
    //         message: '',
    //       },
    //     ],
    //   },
    // ]);

    this.patientService.getMedProfileField().subscribe(response => {
      this.forms.push(response['result']);
    });
  }

  SubmitData(data) {
  }
}
