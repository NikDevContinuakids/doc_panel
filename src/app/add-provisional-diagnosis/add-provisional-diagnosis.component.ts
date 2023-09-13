import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { ProvisionalDiagnosisService } from '../common/services/provisional-diagnosis.service';

@Component({
  selector: 'app-add-provisional-diagnosis',
  templateUrl: './add-provisional-diagnosis.component.html',
  styleUrls: ['./add-provisional-diagnosis.component.scss']
})
export class AddProvisionalDiagnosisComponent implements OnInit {

  public forms: any[] = [];
  submitButtonTitle: string;
  title: string;
  ID: string;
  PID: string;
  AID;
form:FormGroup;
  constructor(
     private ProvisionalDiagnosisServies:ProvisionalDiagnosisService,
     private toast: NgToastService,
     private route: ActivatedRoute,
     private fb:FormBuilder

     ) {
      this.form=this.fb.group({
        Diagnosis:this.fb.array([this.showItem()])
      })
      }
      
      Diagnosis;
  ngOnInit(): void {
    
    this.AID=localStorage.getItem('appointmentId')
    this.PID=localStorage.getItem('patientPid')

    this.route.queryParams.subscribe(params => {
      this.ID = params['ID'];
      // this.PID = params['PID'];
      this.Diagnosis=this.form.get('Diagnosis') as FormArray
      this.setData()

      if (this.ID != null && this.ID != undefined && this.ID != "") {
        this.EditData(this.ID);
        this.title = 'Edit Add Provisional Diagnosis';
        this.submitButtonTitle = 'Update';
      }
      else {
        this.getFormFields();
        this.title = 'Add Provisional Diagnosis';
        this.submitButtonTitle = 'Submit';
      }
    })
  }
   private showItem(): FormGroup {
    return new FormGroup({
      ProvisionalDiagnosis: new FormControl(''),
      Others: new FormControl(''),
      ICDCode: new FormControl(''),
      ICDDescription: new FormControl('')
    })
  }
  addForm() {
    
    this.Diagnosis.push(this.showItem());
  }
  removeForm(i: number) {
    const x = this.Diagnosis;
  
    if (x.length > 1) {
      this.Diagnosis.removeAt(i);
  
    }
    // this.medicineDetails().removeAt(i);
  }
  EditData(ID){

  }
  getFormFields(){
    
    this.ProvisionalDiagnosisServies.getAddProvisionalDiagnosis().subscribe(data =>{
      this.forms.push(data['result']);
    })
  }
  icdCode;
  showOthers={};
  changeData(e,i){
let pDiagnosis=e.target.value
if(pDiagnosis=="Others"){
  this.showOthers[i]=true
}else{
  this.showOthers[i]=false
}
if(pDiagnosis=="Autism spectrum disorder"){
this.icdCode="F84.0"
}else if(pDiagnosis=="Aspergers syndrome"){
  this.icdCode="F84.5"
}else if(pDiagnosis=="Specific reading disorder"){
  this.icdCode="F81.0"
}else if(pDiagnosis=="Developmental disorder of speech and language"){
  this.icdCode="F 80.9"
}else if(pDiagnosis=="Attention deficit hyperactivity disorde"){
  this.icdCode="F90.9"
}else if(pDiagnosis=="Convulsions unspecified"){
  this.icdCode="R56.9"
}else if(pDiagnosis=="Down syndrome"){
  this.icdCode="Q90.9"
}else if(pDiagnosis=="Other developmental disorders of scholastic skills"){
  this.icdCode="F81.9"
}

this.form.patchValue({
ICDCode:this.icdCode
})
this.Diagnosis.at(i).patchValue({
  ICDCode:this.icdCode
})
  }
  setData(){
    
  let obj={}
  obj['appointmentId']=this.AID
    this.ProvisionalDiagnosisServies.editProvisionalDi(obj).subscribe(response=>{
  let x=response['result']
  
  let j=x.length
  for(let i=1;i<j;i++){
    // if(!x[i].MP_Prescription){
      this.Diagnosis.push(this.showItem());
    // }
  
  }
 
  for(let i=0;i<j;i++){
  // if(!x[i].MP_Prescription){
    this.Diagnosis.at(i).patchValue({
      ICDCode: x[i].MPD_ICDCode,
      ProvisionalDiagnosis: x[i].MPD_ProvisionalDiagnosis,
      ICDDescription:x[i].MPD_ICDDescription,
    
    })
  // }
   
    if(x[i].MP_Prescription){
      this.Diagnosis.patchValue({
        commentText:x[i].MP_Prescription
      })
    }
   
  }
  
    })
  }
  submitData(data,id) {
    
    data['showData']=id
    if (this.AID != null && this.AID != undefined && this.AID != "") {
      data["AID"] = this.AID;
      data["PID"] = this.PID;
      this.ProvisionalDiagnosisServies.submitProvisionalDiagnosis(data).subscribe(response => {
        if (response.msg) {
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
        }
      });
    }
    else {
      if (this.PID != null && this.PID != undefined && this.PID != "") {
        data["PID"] = this.PID;
      }
      else {
        data["PID"] = "1";
      }
      this.ProvisionalDiagnosisServies.submitProvisionalDiagnosis(data).subscribe(response => {
        if (response.msg) {
          this.toast.success({ detail: "Success", summary: response.msg, duration: ApiService.PopupTimeout });
        } else {
          this.toast.error({ detail: "Error Message", summary: response.err, duration: ApiService.PopupTimeout });
        }
      });

    }
  }
}
