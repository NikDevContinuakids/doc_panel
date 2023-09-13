import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { NgToastService } from 'ng-angular-popup';
import { ApiService } from '../common/services/api.service';
import { historyService } from '../common/services/history.service';

@Component({
  selector: 'app-diagnostic-formulations',
  templateUrl: './diagnostic-formulations.component.html',
  styleUrls: ['./diagnostic-formulations.component.scss']
})
export class DiagnosticFormulationsComponent implements OnInit {
form:FormGroup
public columnData:any[]=[]
public rowData:any[]=[]
constructor(private fb:FormBuilder,private histservice:historyService, private toast:NgToastService, private historyservice:historyService) {   
    this.form=this.fb.group({
      type:new FormControl(''),
      comment:new FormControl(''),
    })
   }
   PID;
   AID;
   showData;
   showDiagnostic;
  ngOnInit(): void {
    ApiService.historyCardData.subscribe((data:string)=>{
      this.showData=data
    })
    this.PID=localStorage.getItem('patientPid')
    this.AID=localStorage.getItem('appointmentId')
    if(this.showData){
this.showDiagnostic=false
      this.viewData()    
    }else{
      this.editData()
      this.showDiagnostic=true
    }
  }
  viewData(){
    let obj={}
    obj['PID']=this.PID
    this.histservice.getDiagnosticFormulations(obj).subscribe((data)=>{
      this.columnData=Object.keys(data['result'][0])
      this.columnData.splice(0,1)
      this.rowData=data['result']
    })
  }
  ID;
  editData(){
    let obj={}
    obj['AID']=this.AID
    this.histservice.DiagnosticFormulationsReport(obj).subscribe((response)=>{
      let result=response['result']
      if(result.length>0){
        this.ID=response['result'][0].ID
     this.form.patchValue({
      type:result[0]['Type'],
      comment:result[0]['Comment']
     })
    }
    })
  }
  submit(data){
    debugger;
  data['PID']=this.PID
  data['AID']=this.AID
  if(this.ID){
    data['Id']=this.ID
  }
  this.historyservice.submitDiagnosticFormulations(data).subscribe(response=>{
     if(response.hasOwnProperty('msg')){
      this.toast.success({detail:"Success",summary:response['msg'],duration:ApiService.PopupTimeout});
          } else if(response.hasOwnProperty('err')){
      this.toast.error({detail:"Error Message",summary:response['err'],duration:ApiService.PopupTimeout});
    }
  })
}
}
