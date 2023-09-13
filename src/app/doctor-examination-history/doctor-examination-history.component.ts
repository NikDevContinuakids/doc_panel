import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-doctor-examination-history',
  templateUrl: './doctor-examination-history.component.html',
  styleUrls: ['./doctor-examination-history.component.scss']
})
export class DoctorExaminationHistoryComponent implements OnInit {
  PID;
  form: any[] = [];
  constructor(private patientService: PatientService, private router: Router, private route:ActivatedRoute) {}

  ngOnInit(): void {
        // this.PID = JSON.parse(localStorage.getItem('patientPid'));
          this.route.queryParams.subscribe(params=>{
            this.PID=params['PID']
          })
    this.getDetails();
  }

  

  getDetails() {
    
    let X={}
    X['PID']=this.PID
    this.patientService.patientExamHistory(X).subscribe(response => {
      this.form = response['result'];
    });
  }
  routeToReport(id){
this.router.navigate(['/doctor/doctor-appointments-details/patient-profile/patient-report'],{queryParams:{AID:id,PID:this.PID}})
  }

  addModelHeader(headerName, consultId, patientId) {}

}
