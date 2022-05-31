import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ClinicService } from '../common/services/clinic.service';
import { OrganisationService } from '../common/services/organisation.service';

export class TimePeriod {
  ID: number;
  Name: string;
}

@Component({
  selector: 'app-clinic-registration',
  templateUrl: './clinic-registration.component.html',
  styleUrls: ['./clinic-registration.component.scss']
})

export class ClinicRegistrationComponent implements OnInit {
  ID: string;
  clinicForm: FormGroup;
  public forms: any[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private orgService: OrganisationService,
    private clinicService: ClinicService
  ){}
           
  ngDistroy() {
    // this.events.unsubscribe();  
  }

  ngOnInit() {
    (async () => {
      this.getInitialData();
    })();
  }

  async getInitialData() {
    this.getFields();
  }

  get clinicControls() {
    return this.clinicForm.controls;
  }
           
  getFields() {  
    this.clinicService.getAddClinicForm().subscribe(data => {
      this.forms.push(data['result']);   
      console.log(data['result']);
      this.forms.push(data['result']);   
      //alert(JSON.stringify(data['result']));  
    });  
  }  
          
  SubmitData(data) {   
    if (this.ID != null && this.ID != undefined && this.ID != "") {  
      data["ID"] =this.ID;
      this.clinicService.submitData(data).subscribe(response => {  
        alert(response.msg);       
      });   
    }  
    else{  
      this.clinicService.submitData(data).subscribe(response => {  
        alert(response.data.RoomId + ' : ' + response.msg);       
      });  
    }  
  } 

  checkNull(data)
  {
    let isEmpty = true;
    data.forEach(element => {
      if(element)
      {
        isEmpty = false;
      }
      else{
        isEmpty = true;
      }
    });
    return isEmpty;
  }

}
