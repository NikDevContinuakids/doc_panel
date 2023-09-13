import { Component, OnInit } from '@angular/core';
import { PatientService } from '../common/services/patient.service';

@Component({
  selector: 'app-doctor-patient',
  templateUrl: './doctor-patient.component.html',
  styleUrls: ['./doctor-patient.component.scss']
})
export class DoctorPatientComponent implements OnInit {
  patientData: any[]=[];
  ID: any;
  PID: any;
  MODE: string;
  filterString= "";

  constructor(private patientService:PatientService) { }

  ngOnInit(): void {
    this.getAllPatient();
    localStorage.removeItem('patientProfileId2')
    localStorage.removeItem('patientProfileKey2')
  }


  getAllPatient(){
    this.patientService.getAllPatient().subscribe(response => {

      this.patientData = response['result'];
      this.patientData.forEach(x=>{
        if(x.DOB){
          const dateOfBirth = new Date(x.DOB); // Convert the date of birth string to a Date object
          const today = new Date(); // Get the current date
          let year = today.getFullYear() - dateOfBirth.getFullYear(); 
          let monthDiff = today.getMonth() - dateOfBirth.getMonth();
          let dayDiff = today.getDate() - dateOfBirth.getDate();
          if (dayDiff < 0) {
            monthDiff--; // Decrement the month difference
            const daysInLastMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
            dayDiff += daysInLastMonth; // Add the days of the last month
        }
        
        if (monthDiff < 0) {
            year--; // Decrement the year
            monthDiff += 12; // Add 12 months to the negative month difference
        }
          x.DOB=year+'Y '+monthDiff +'M '+dayDiff+'D'
        }
      })
    });
  }
  // api name-- getAllPatient




  // getAllPatient(){
  //   // 
  //   this.patientService.getAllPatient().subscribe(response => {
  //     this.patientData = response['result'];
  //   });
  // }
  getStringifyObject(PID) {
  this.PID=PID
    return JSON.stringify({'PID': PID});
  }

}
