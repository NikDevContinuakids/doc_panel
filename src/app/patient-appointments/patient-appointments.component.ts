import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { PatientAppointmentService } from '../common/services/PatientAppointments.service';
@Component({
  selector: 'app-patient-appointments',
  templateUrl: './patient-appointments.component.html',
  styleUrls: ['./patient-appointments.component.scss']
}) 
export class PatientAppointmentsComponent implements OnInit {  
  public searchflds: any[] = []; 
  public form: FormGroup;  
  columnData = [];  
  rowData = [];  
  floorData = [];  
               
  constructor(
    private appointmentService: PatientAppointmentService
  ) { }
           
  ngOnInit() {  
    this.getSearchField();  
    this.getPatientDetails();    
  }   
          
  getPatientDetails() {  
    this.appointmentService.getAppointment().subscribe(data => { 
      this.columnData = Object.keys(data['result'][0]); 
      this.columnData.splice(0, 1); 
      this.rowData = data['result'];   
    }); 
  } 
   
  getSearchField() {  
    this.appointmentService.getSearchPatientAppointmentForm().subscribe(data => {  
      this.searchflds.push(data['result']);  
      //alert(JSON.stringify(data['result']));  
    });  
  }  

  searchData(data) {
    /// alert(JSON.stringify(data));  
    this.appointmentService.getpatientAppointmentSearchDtls(data).subscribe(response => {
      this.columnData = Object.keys(response['result'][0]);
      this.columnData.splice(0, 1);
      this.rowData = response['result'];
    });
  }

  DeleteRow(ID) {
    if(confirm("Are you sure to delete this?")) {
    this.appointmentService.DeletePatientAppointment(ID).subscribe(response => {
      alert(response.msg);
      this.getPatientDetails();   
    });
  }
  }

}
