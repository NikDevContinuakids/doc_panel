import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-doctor-session-progress',
  templateUrl: './doctor-session-progress.component.html',
  styleUrls: ['./doctor-session-progress.component.scss']
})
export class DoctorSessionProgressComponent implements OnInit {

  form: any[] = [];
  id: any;
  PID: any;
  Mode: any;
  constructor(private patientService: PatientService,
    private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      if (params['queryParams']) {
        let obj = JSON.parse(params['queryParams']);
        this.id = obj['ID'];
        this.PID = obj['PID'];
        this.Mode = obj['Mode'];
      }
    });

    this.getDetails();
  }

  getDetails() {
    this.patientService.getSessionProgress().subscribe(response => {
      this.form = response['result'];
    });
  }

  addModelHeader(patientId) {}
}
