import { Component, OnInit } from '@angular/core';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-medical-past-consults',
  templateUrl: './medical-past-consults.component.html',
  styleUrls: ['./medical-past-consults.component.scss']
})
export class MedicalPastConsultsComponent implements OnInit {
  form: any[] = [];
  constructor(private patientService: PatientService) {}

  ngOnInit(): void {
    this.getDetails();
  }

  getDetails() {
    this.patientService.getMedPastConsult().subscribe(response => {
      this.form = response['result'];
    });
  }

  addModelHeader(headerName, consultId, patientId) {}
}
