import { Component, OnInit } from '@angular/core';
import { PatientAppointmentService } from '../common/services/PatientAppointments.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-patient-appointments',
  templateUrl: './add-patient-appointments.component.html',
  styleUrls: ['./add-patient-appointments.component.scss']
})
    
export class AddPatientAppointmentsComponent implements OnInit {
  public forms: any[] = []; 
  ID: string; 
  PID: string;  
  title: string; 
  submitButtonTitle: string;
  constructor(
    private patientAppointmentService: PatientAppointmentService,
    private route: ActivatedRoute
  ) { }
           
  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.ID = params['ID'];
      this.PID = params['PID'];
      if (this.ID != null && this.ID != undefined && this.ID != "") {
        this.EditData(this.ID);
        this.title = 'Edit Patient Appointment';
        this.submitButtonTitle = 'Update';  
      }  
      else { 
        if (this.PID != null && this.PID != undefined && this.PID != "") {
          this.getFormFields(this.PID);
        }
        else {
          this.patientAppointmentService.getAppointmentFormGet().subscribe(data => { 
            this.forms.push(data['result']);    
          });  
        } 
        this.title = 'Add Patient Appointment';
        this.submitButtonTitle = 'Submit';
      }  
    })   
  }   
          
  EditData(ID) {
      this.patientAppointmentService.getPatientAppointmentEditForm(ID).subscribe(response => { 
      this.forms.push(response['result']);  
    });
  }
      
  getFormFields(PID) {  
    this.patientAppointmentService.getAppointmentForm(PID).subscribe(data => { 
      this.forms.push(data['result']);  
      //alert(JSON.stringify(data['result']));  
    });  
  }
       
  SubmitData(data) {   
    //alert(JSON.stringify(data)); 
    if (this.ID != null && this.ID != undefined && this.ID != "") {  
      data["ID"] =this.ID;
      this.patientAppointmentService.submitData(data).subscribe(response => {  
        alert(response.msg);       
      });   
    }  
    else{  
      if (this.PID != null && this.PID != undefined && this.PID != "") { 
         data["pname"] =this.PID; 
      } 
      this.patientAppointmentService.submitData(data).subscribe(response => { 
        alert(response.msg); 
      }); 
    }
  }     
}   