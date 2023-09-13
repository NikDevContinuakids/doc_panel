import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-all-patient-profile',
  templateUrl: './all-patient-profile.component.html',
  styleUrls: ['./all-patient-profile.component.scss']
})
export class AllPatientProfileComponent implements OnInit {
  PID;
  patientProfileKey2;
  constructor(private router:Router, private route:ActivatedRoute) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params=>{
      this.PID=params['PID']
    })
    let patientProfileId2=localStorage.getItem('patientProfileId2')
if(localStorage.getItem('patientProfileKey2')){
  this.patientProfileKey2=localStorage.getItem('patientProfileKey2')
}else{
  this.patientProfileKey2=1
}
// if(!this.patientProfileKey2){
// this.patientProfileKey2==1
// }

if(!patientProfileId2){
  this.router.navigate(['/doctor/patient-profile/medical-patient-profile'],{queryParams:{PID:this.PID}})
}else{
  this.router.navigate([patientProfileId2],{queryParams:{PID:this.PID}})

}
  }
  profileRouting(){
    localStorage.setItem('patientProfileId2','/doctor/patient-profile/medical-patient-profile')
    localStorage.setItem('patientProfileKey2','1')
    this.router.navigate(['/doctor/patient-profile/medical-patient-profile'],{queryParams:{PID:this.PID}})
  }
  pastConsult(){
    localStorage.setItem('patientProfileId2','/doctor/patient-profile/medical-past-consult')
    localStorage.setItem('patientProfileKey2','2')


    this.router.navigate(['/doctor/patient-profile/medical-past-consult'],{queryParams:{PID:this.PID}})
  }
  medicalHistory(){
    localStorage.setItem('patientProfileId2','/doctor/patient-profile/medical-history')
    localStorage.setItem('patientProfileKey2','3')


    this.router.navigate(['/doctor/patient-profile/medical-history'],{queryParams:{PID:this.PID}})
  }
  examinationHistory(){
    localStorage.setItem('patientProfileId2','/doctor/patient-profile/examination-history')
    localStorage.setItem('patientProfileKey2','4')

    this.router.navigate(['/doctor/patient-profile/examination-history'],{queryParams:{PID:this.PID}})
  }
  sessionProgress(){
    localStorage.setItem('patientProfileId2','/doctor/patient-profile/session-progress')
    localStorage.setItem('patientProfileKey2','5')

    this.router.navigate(['/doctor/patient-profile/session-progress'],{queryParams:{PID:this.PID}})
  }
  provisionalDiagnosis(){
    localStorage.setItem('patientProfileId2','/doctor/patient-profile/provisional-diagnosis')
    localStorage.setItem('patientProfileKey2','6')
    this.router.navigate(['/doctor/patient-profile/provisional-diagnosis'],{queryParams:{PID:this.PID}})
  }

}
