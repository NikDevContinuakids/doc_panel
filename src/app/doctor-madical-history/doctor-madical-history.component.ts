import { Component, OnInit } from '@angular/core';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-doctor-madical-history',
  templateUrl: './doctor-madical-history.component.html',
  styleUrls: ['./doctor-madical-history.component.scss']
})
export class DoctorMadicalHistoryComponent implements OnInit {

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
