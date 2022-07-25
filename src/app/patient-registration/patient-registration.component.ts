import { Component, OnInit } from '@angular/core';
import { PatientregistrationService } from '../common/services/patient-registration.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-room-registration',
  templateUrl: './patient-registration.component.html',
  styleUrls: ['./patient-registration.component.scss']
})

export class PatientRegistrationComponent implements OnInit {  
  public forms: any[] = [];
  title: string;
  submitButtonTitle: string;
  ID: string;
  constructor(
    private patientService: PatientregistrationService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.ID = params['ID'];
      if (this.ID != null && this.ID != undefined && this.ID != "") {
        this.title = 'Edit Patient';
        this.submitButtonTitle = 'Update';
        this.EditData(this.ID);
      } 
      else {
        this.getFormFields();
        this.title = 'Add Patient';
        this.submitButtonTitle = 'Submit';
      }
    })
  }

  EditData(ID) {
      this.patientService.getpatientEditForm(ID).subscribe(response => { 
      this.forms.push(response['result']);  
    });
  }

  getFormFields() {
    this.patientService.AddPatientForm().subscribe(data => {
      this.forms.push(data['result']);
      //alert(JSON.stringify(data['result']));   
    });
  }

  OnChkChange(event: any) {
    //alert(JSON.stringify(event));    
    debugger;
    if (this.ID == null || this.ID == undefined || this.ID == "") {
    if(event==1)
    {
      this.forms = []; 
      this.patientService.AddPatientFormAfterCheck().subscribe(data => {
        this.forms.push(data['result']);
        alert(JSON.stringify(data['result'])); 
      });  
    }  
    else{  
      this.forms = [];
      this.patientService.AddPatientForm().subscribe(data => {
        this.forms.push(data['result']);
        //alert(JSON.stringify(data['result']));   
      });
    }
  }
 }
     
  SubmitData(data:any) {    
    if (this.ID != null && this.ID != undefined && this.ID != "") {  
      data["ID"] =this.ID;
      this.patientService.AddPatient(data).subscribe(response => {  
        alert(response.msg);       
      });   
    }  
    else{  
      this.patientService.AddPatient(data).subscribe(response => {  
        alert(response.msg);       
      });  
    }  
  } 
}      