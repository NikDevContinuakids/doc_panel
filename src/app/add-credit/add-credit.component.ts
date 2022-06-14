import { Component, OnInit } from '@angular/core';
import { PatientregistrationService } from '../common/services/patient-registration.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-credit',
  templateUrl: './add-credit.component.html',
  styleUrls: ['./add-credit.component.scss']
})

export class AddCreditComponent implements OnInit {
  public forms: any[] = [];
  title: string;
  submitButtonTitle: string;
  ID: string; 
  PID: string; 
  constructor(
    private patientService: PatientregistrationService,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      this.ID = params['ID'];
      this.PID = params['PID'];
      if (this.ID != null && this.ID != undefined && this.ID != "") {
        this.title = 'Edit Credit';
        this.submitButtonTitle = 'Update';
        this.EditData(this.ID);
      }
      else {
        this.getFormFields();
        this.title = 'Add Credit';
        this.submitButtonTitle = 'Submit';
      }
    })
  }

  EditData(ID) {
      this.patientService.getCreditEditForm(ID).subscribe(response => { 
      this.forms.push(response['result']);  
    });
  }
     
  getFormFields() {
    this.patientService.AddCreditForm().subscribe(data => {
      this.forms.push(data['result']);
      //alert(JSON.stringify(data['result']));       
    });
  }
     
  SubmitData(data) {   
    if (this.ID != null && this.ID != undefined && this.ID != "") {  
      data["ID"] =this.ID;
      this.patientService.AddPatientCredit(data).subscribe(response => {  
        alert(response.msg);       
      });     
    }  
    else{  
      data["PID"] =this.PID;
      this.patientService.AddPatientCredit(data).subscribe(response => {  
        alert(response.msg);       
      });  
    }      
  } 
}   
  