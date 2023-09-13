import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-pre-treatment',
  templateUrl: './pre-treatment.component.html',
  styleUrls: ['./pre-treatment.component.scss']
})
export class PreTreatmentComponent implements OnInit {

  public forms: any[] = [];
  public form: FormGroup;
  Id: string;
  PID: string;
  data:string;
  submitButtonTitle: string;
  title: string;
  constructor(     private histservice: historyService,
       private fb: FormBuilder,
       private route: ActivatedRoute,    private router: Router
       ) {
    this.form = this.fb.group({
    name: [],
    PreTreatment: this.fb.array([
    this.fb.control(null)
    ])
  })
 }

  ngOnInit(): void {
  // this.getFormFields();
  // ApiService.preTreatmentEdit.subscribe((data: string) => {
  //   this.Id = data;
  //   this.router.navigate(
  //     ['.'],
  //     {
  //       relativeTo: this.route,
  //       queryParams: { Id: data },
  //       queryParamsHandling: 'merge'
  //     });
  // });

 if(!this.Id){
   this.getFormFields();
   this.title='Add Service';
   this.submitButtonTitle = 'Submit';
 } else {
  this.title = 'Edit Service';
  this.submitButtonTitle = 'Update';
  this.EditData(this.Id);
 }

 ApiService.submitAllForm.subscribe( (data)=>{
  // this.histservice.submitServicesForm(this.formData).subscribe(response => {})
//  this.EditData(this.Id)
// this.onFileChange(event)

//  if(data) {

  // this.send(this.data);
})

// ApiService.submitAllForm.subscribe( (data)=>{

//   this.histservice.submitservicePreTreatment(data).subscribe(response => {
//     alert(response.msg);
//   });
// })


  }

  EditData(Id){
    this.histservice.EditservicePreTreatmentForm(Id).subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
      }

      // alert(JSON.stringify(data['result']));
    });
  }

  getFormFields() {
    this.histservice.AddservicePreTreatmentForm().subscribe(data => {
      if (data.hasOwnProperty('result')) {
        this.forms = [];
        this.forms.push(data['result']);
      } else if (data.hasOwnProperty('err')) {

      }
      // alert(JSON.stringify(data['result']));
    });
  }
  addForm(): void {
    (this.form.get('PreTreatment') as FormArray).push(
      this.fb.control(null)
    );
  }

  removeForm(index) {
    (this.form.get('PreTreatment') as FormArray).removeAt(index);
  }

  getPreTreatmentFormControls(): AbstractControl[] {
    return (<FormArray> this.form.get('PreTreatment')).controls
  }
  send(data) {
    // alert(this.form.value);

    if (this.Id != null && this.Id != undefined && this.Id != "") {
      data["ID"] =this.Id;
      this.histservice.submitservicePreTreatment(data).subscribe(response => {
        alert(response.msg);
      });
    }
    else{
      // data["PID"] =this.PID;
      ApiService.submitAllForm.subscribe( (data)=>{

      this.histservice.submitservicePreTreatment(data).subscribe(response => {
        alert(response.msg);
      });
    })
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


