import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-post-treatment',
  templateUrl: './post-treatment.component.html',
  styleUrls: ['./post-treatment.component.scss']
})
export class PostTreatmentComponent implements OnInit {
  public forms: any[] = [];
  public form: FormGroup;
  ID: string; 
  PID: string; 
  constructor(private histservice: historyService,
  private fb: FormBuilder) {
    this.form = this.fb.group({
      name: [],
      PostTreatment: this.fb.array([
      this.fb.control(null)
      ])
    })
   }

  ngOnInit(): void {
    this.getFormFields();
  }

  getFormFields() {
    this.histservice.AddservicePostTreatmentForm().subscribe(data => {
      this.forms.push(data['result']);
      // alert(JSON.stringify(data['result'])); 
    });
  }

  addForm(): void {
    debugger;
    (this.form.get('PostTreatment') as FormArray).push(
      this.fb.control(null)
    );
  }

  removeForm(index) {
    (this.form.get('PostTreatment') as FormArray).removeAt(index);
  }
  getPostTreatmentFormControls(): AbstractControl[] {
    debugger;
    return (<FormArray> this.form.get('PostTreatment')).controls
  }

  send(data) {
    debugger;
    // alert(this.form.value);
    if (this.ID != null && this.ID != undefined && this.ID != "") {  
      data["ID"] =this.ID;
      this.histservice.submitservicePostTreatment(data).subscribe(response => {  
        alert(response.msg);       
      });     
    }  
    else{  
      data["PID"] =this.PID;
      this.histservice.submitservicePostTreatment(data).subscribe(response => {  
        alert(response.msg);       
      });  
    }      
  }

}
