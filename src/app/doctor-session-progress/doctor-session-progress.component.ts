import { Component, OnInit } from '@angular/core';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-doctor-session-progress',
  templateUrl: './doctor-session-progress.component.html',
  styleUrls: ['./doctor-session-progress.component.scss']
})
export class DoctorSessionProgressComponent implements OnInit {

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
