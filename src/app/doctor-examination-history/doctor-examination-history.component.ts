import { Component, OnInit } from '@angular/core';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-doctor-examination-history',
  templateUrl: './doctor-examination-history.component.html',
  styleUrls: ['./doctor-examination-history.component.scss']
})
export class DoctorExaminationHistoryComponent implements OnInit {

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
