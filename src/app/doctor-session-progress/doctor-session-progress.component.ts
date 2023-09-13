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
  PID: any;
  Mode: any;
  constructor(private patientService: PatientService,
    private route: ActivatedRoute) {}

  ngOnInit(): void {
    
    // this.PID = JSON.parse(localStorage.getItem('patientPid'));
      this.route.queryParams.subscribe(params=>{
        this.PID=params['PID']
      })
    // this.getDetails();
    this.getAllSession();
  }
getAllSession(){

 let obj={}
 obj['PID']=this.PID
  this.patientService.patientSessionNotes(obj).subscribe(response => {
        this.form = response['result'];
      });
}
  // getDetails() {
  //   this.patientService.getSessionProgress(this.PID).subscribe(response => {
  //     this.form = response['result'];
  //   });
  // }

  addModelHeader(patientId) {}
}
