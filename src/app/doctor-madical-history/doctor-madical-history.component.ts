import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-doctor-madical-history',
  templateUrl: './doctor-madical-history.component.html',
  styleUrls: ['./doctor-madical-history.component.scss']
})
export class DoctorMadicalHistoryComponent implements OnInit {
  PID;
  form: any[] = [];
  date2: any;

  constructor(private patientService: PatientService,private route:ActivatedRoute) {}

  ngOnInit(): void {
    // this.PID = JSON.parse(localStorage.getItem('patientPid'));
      this.route.queryParams.subscribe(params=>{
        this.PID=params['PID']
      })
    this.getDetails();
  }

  getDetails() {
    let x={}
    x['PID']=this.PID
    this.patientService.patientMedicalHistory(x).subscribe(response => {
      this.form = response['result'];
    });
  }
  pConsult(date){
    this.date2 = date;
}

  addModelHeader(headerName, consultId, patientId) {}
}
