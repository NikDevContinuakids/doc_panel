import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-medical-past-consults',
  templateUrl: './medical-past-consults.component.html',
  styleUrls: ['./medical-past-consults.component.scss']
})
export class MedicalPastConsultsComponent implements OnInit {
  form: any[] = [];
  date2: any;
  PID;
  AID;
  constructor(private patientService: PatientService, private router:Router, private route:ActivatedRoute) {}

  ngOnInit(): void {
    
//     this.PID = JSON.parse(localStorage.getItem('patientPid'));
  this.route.queryParams.subscribe(params=>{
    this.PID=params['PID']
  })
    this.getDetails();
  }
  showEditData(id){
    this.router.navigate(['/doctor/doctor-appointments-details/patient-profile'],{queryParams:{AID:id,PID:this.PID}})
  }

  getDetails() {
    
    let obj={}
    obj['PID']=this.PID
    this.patientService.getMedPastConsult(obj).subscribe(response => {
      this.form = response['result'];
    });
  }

  pConsult(date){
    this.date2 = date;
}

  addModelHeader(headerName, consultId, patientId) {}
}
