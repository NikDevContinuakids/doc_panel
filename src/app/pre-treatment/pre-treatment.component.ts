import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-pre-treatment',
  templateUrl: './pre-treatment.component.html',
  styleUrls: ['./pre-treatment.component.scss']
})
export class PreTreatmentComponent implements OnInit {

  public forms: any[] = [];
  public form: FormGroup;
  ID: string; 
  PID: string; 
  constructor(     private histservice: historyService,
       private fb: FormBuilder) {  
    this.form = this.fb.group({
    name: [],
    PreTreatment: this.fb.array([
    this.fb.control(null)
    ])
  })
 }

  ngOnInit(): void {
  this.getFormFields();
  }

  getFormFields() {
    this.histservice.AddservicePreTreatmentForm().subscribe(data => {
      this.forms.push(data['result']);
      // alert(JSON.stringify(data['result'])); 
    });
  }
  addForm(): void {
    debugger;
    (this.form.get('PreTreatment') as FormArray).push(
      this.fb.control(null)
    );
  }

  removeForm(index) {
    (this.form.get('PreTreatment') as FormArray).removeAt(index);
  }

  getPreTreatmentFormControls(): AbstractControl[] {
    debugger;
    return (<FormArray> this.form.get('PreTreatment')).controls
  }

  send(data) {
    debugger;
    // alert(this.form.value);

    if (this.ID != null && this.ID != undefined && this.ID != "") {  
      data["ID"] =this.ID;
      this.histservice.submitservicePreTreatment(data).subscribe(response => {  
        alert(response.msg);       
      });     
    }  
    else{  
      data["PID"] =this.PID;
      this.histservice.submitservicePreTreatment(data).subscribe(response => {  
        alert(response.msg);       
      });  
    }      
  }

  //  SubmitData(data) {   
  //   if (this.ID != null && this.ID != undefined && this.ID != "") {  
  //     data["ID"] =this.ID;
  //     this.histservice.submitservicePreTreatment(data).subscribe(response => {  
  //       alert(response.msg);       
  //     });     
  //   }  
  //   else{  
  //     data["PID"] =this.PID;
  //     this.histservice.submitservicePreTreatment(data).subscribe(response => {  
  //       alert(response.msg);       
  //     });  
  //   }      
  // } 

}


