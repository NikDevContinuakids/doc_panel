import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PatientAssessmentsService } from '../common/services/patient-assessments.service';

@Component({
  selector: 'app-patient-assessments',
  templateUrl: './patient-assessments.component.html',
  styleUrls: ['./patient-assessments.component.scss']
})
export class PatientAssessmentsComponent implements OnInit {

  public forms: any[] = [];
  title: string;

  constructor(
    private _patientAssessmentservice: PatientAssessmentsService,
    private route: ActivatedRoute,
    ) { }

  ngOnInit(): void {
    this.getFormFields();

  }

  getFormFields(){
    this._patientAssessmentservice.getAssessmentForm().subscribe(data =>{
      this.forms.push(data['result']);
    })
  }
}
