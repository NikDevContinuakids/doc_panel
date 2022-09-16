import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-post-treatment',
  templateUrl: './post-treatment.component.html',
  styleUrls: ['./post-treatment.component.scss']
})
export class PostTreatmentComponent implements OnInit {
  public forms: any[] = [];
  public form: FormGroup;
  constructor( private fb: FormBuilder) {
    this.form = this.fb.group({
      name: [],
      phones: this.fb.array([
      this.fb.control(null)
      ])
    })
   }

  ngOnInit(): void {
    this.forms.push([
      {
        "type": "row", 
        "name": "", 
        "formControlName": "phone", 
        "label": " ", 
        "align": "1h", 
        "value": "", 
        "className": "", 
        "childControl": [
          {
            "type": "text", 
            "name": "phone", 
            "formControlName": "phone", 
            "label": " ", 
            "align": null, 
            "value": "", 
            "className": "col-sm-12"
          }
        ]
      }
    ])
  }

  addPhone(): void {
    debugger;
    (this.form.get('phones') as FormArray).push(
      this.fb.control(null)
    );
  }

  removePhone(index) {
    (this.form.get('phones') as FormArray).removeAt(index);
  }
  getPhonesFormControls(): AbstractControl[] {
    debugger;
    return (<FormArray> this.form.get('phones')).controls
  }

  send(values) {
    debugger;
    alert(this.form.value);
  }

}
