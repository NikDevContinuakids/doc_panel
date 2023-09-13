import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-patient-profile',
  templateUrl: './patient-profile.component.html',
  styleUrls: ['./patient-profile.component.scss']
})
export class PatientProfileComponent implements OnInit {

  constructor(private router:Router,private route:ActivatedRoute) { }
AID;
PID;
patientProfileKey;
  ngOnInit(): void {
    debugger;
this.route.queryParams.subscribe(params=>{
  this.AID=params['AID'];
  this.PID=params['PID']
})
let patientProfileId=localStorage.getItem('patientProfileId')
if(localStorage.getItem('patientProfileKey')){
  this.patientProfileKey=localStorage.getItem('patientProfileKey')
}else{
  this.patientProfileKey=1
}
// if(!this.patientProfileKey){
// this.patientProfileKey==1
// }

if(!patientProfileId){
  this.router.navigate(['/doctor/doctor-appointments-details/patient-profile/medical-patient-profile'],{queryParams:{AID:this.AID,PID:this.PID}})
}else{
  this.router.navigate([patientProfileId],{queryParams:{AID:this.AID,PID:this.PID}})

}

  }
  profileRouting(){
    localStorage.setItem('patientProfileId','/doctor/doctor-appointments-details/patient-profile/medical-patient-profile')
    localStorage.setItem('patientProfileKey','1')
    this.router.navigate(['/doctor/doctor-appointments-details/patient-profile/medical-patient-profile'],{queryParams:{AID:this.AID,PID:this.PID}})
  }
  pastConsult(){
    localStorage.setItem('patientProfileId','/doctor/doctor-appointments-details/patient-profile/medical-past-consult')
    localStorage.setItem('patientProfileKey','2')


    this.router.navigate(['/doctor/doctor-appointments-details/patient-profile/medical-past-consult'],{queryParams:{AID:this.AID,PID:this.PID}})
  }
  medicalHistory(){
    localStorage.setItem('patientProfileId','/doctor/doctor-appointments-details/patient-profile/medical-history')
    localStorage.setItem('patientProfileKey','3')


    this.router.navigate(['/doctor/doctor-appointments-details/patient-profile/medical-history'],{queryParams:{AID:this.AID,PID:this.PID}})
  }
  examinationHistory(){
    localStorage.setItem('patientProfileId','/doctor/doctor-appointments-details/patient-profile/examination-history')
    localStorage.setItem('patientProfileKey','4')

    this.router.navigate(['/doctor/doctor-appointments-details/patient-profile/examination-history'],{queryParams:{AID:this.AID,PID:this.PID}})
  }
  sessionProgress(){
    localStorage.setItem('patientProfileId','/doctor/doctor-appointments-details/patient-profile/session-progress')
    localStorage.setItem('patientProfileKey','5')

    this.router.navigate(['/doctor/doctor-appointments-details/patient-profile/session-progress'],{queryParams:{AID:this.AID,PID:this.PID}})
  }
  provisionalDiagnosis(){
    localStorage.setItem('patientProfileId','/doctor/doctor-appointments-details/patient-profile/provisional-diagnosis')
    localStorage.setItem('patientProfileKey','6')
    this.router.navigate(['/doctor/doctor-appointments-details/patient-profile/provisional-diagnosis'],{queryParams:{AID:this.AID,PID:this.PID}})
  }
  // ngOnDestroy(): void {
  //   localStorage.removeItem('patientProfileId')
  //   localStorage.removeItem('patientProfileKey')
  // }
  

}
